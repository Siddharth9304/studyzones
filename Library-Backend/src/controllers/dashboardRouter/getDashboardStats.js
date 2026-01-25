const mongoose = require("mongoose");
const Booking = require("../../models/bookings");
const User = require("../../models/users");
const Attendance = require("../../models/attendance");
const Library = require("../../models/libraries"); // Import Library Model

const getDashboardStats = async (req, res) => {
    try {
        const { libId } = req.payload;

        // 1. Validation
        if (!libId || !mongoose.Types.ObjectId.isValid(libId)) {
            return res.status(400).json({ status: "failed", message: "Invalid Library ID" });
        }

        const libraryId = new mongoose.Types.ObjectId(libId); 

        // 2. Fetch Library Details (For Capacity & Display)
        // We exclude the password and admin reference for security
        const libraryDetails = await Library.findById(libraryId)
            .select("-libraryPassword -admin -createdAt -updatedAt");

        if (!libraryDetails) {
            return res.status(404).json({ status: "failed", message: "Library not found" });
        }

        // 3. Date Setup (Start of Day & End of Day)
        const now = new Date();
        const startOfDay = new Date(now.setHours(0, 0, 0, 0));
        const endOfDay = new Date(now.setHours(23, 59, 59, 999));

        const fiveDaysFromNow = new Date(now);
        fiveDaysFromNow.setDate(now.getDate() + 5);

        // --- 4. Main Aggregation Pipeline ---
        const statsPipeline = [
            { 
                $match: { library: libraryId } 
            },
            {
                $facet: {
                    // A. Lifetime Revenue (All paid bookings ever - No date filter)
                    lifetimeRevenue: [
                        { $match: { "payment.status": "paid" } },
                        { $group: { _id: null, total: { $sum: "$payment.amount" } } }
                    ],
                    // B. Active Bookings (Currently Occupying Seats Today)
                    activeBookings: [
                        { 
                            $match: { 
                                startDate: { $lte: endOfDay },  // Started before/on today
                                endDate: { $gte: startOfDay },  // Ends after/on today
                                "payment.status": { $ne: "failed" } // Exclude failed
                            } 
                        },
                        {
                            $group: {
                                _id: null,
                                count: { $sum: 1 },
                                occupiedSeats: { $addToSet: "$seatNo" } // Get unique occupied seat numbers
                            }
                        }
                    ],
                    // C. Pending Payments (Verification Queue)
                    pendingPayments: [
                        { $match: { "payment.status": "pending" } },
                        { $count: "count" }
                    ],
                    // D. Overdue Payments (Active user but unpaid)
                    overduePayments: [
                        { 
                            $match: { 
                                "payment.status": "unpaid",
                                endDate: { $gte: startOfDay } // Still active
                            } 
                        },
                        { $count: "count" }
                    ]
                }
            }
        ];

        const [statsResult] = await Booking.aggregate(statsPipeline);

        // Extract Aggregation Data
        const revenue = statsResult.lifetimeRevenue[0]?.total || 0;
        const activeMembersCount = statsResult.activeBookings[0]?.count || 0;
        const occupiedSeats = statsResult.activeBookings[0]?.occupiedSeats || [];
        const pendingCount = statsResult.pendingPayments[0]?.count || 0;
        const overdueCount = statsResult.overduePayments[0]?.count || 0;

        // --- 5. Attendance Queries ---
        
        // Present Now: Punched IN today, but NOT Punched OUT yet
        const activeAttendance = await Attendance.countDocuments({
            library: libraryId,
            timeIn: { $gte: startOfDay, $lte: endOfDay }, 
            $or: [
                { timeOut: { $exists: false } },
                { timeOut: null }
            ]
        });

        // Checked Out Today: Punched IN today AND Punched OUT today
        const checkedOutToday = await Attendance.countDocuments({
            library: libraryId,
            timeIn: { $gte: startOfDay, $lte: endOfDay },
            timeOut: { $ne: null }
        });

        // --- 6. User Count ---
        const totalUsers = await User.countDocuments({ library: libraryId });

        // --- 7. List Queries ---
        
        // Expiring Soon (Ends between now and 5 days)
        const expiringSoon = await Booking.find({
            library: libraryId,
            endDate: { $gte: startOfDay, $lte: fiveDaysFromNow },
            "payment.status": { $ne: "failed" }
        })
        .populate("user", "username contactNo profilePhotoUrl")
        .sort("endDate")
        .limit(5);

        // Verification Queue
        const verificationQueue = await Booking.find({
            library: libraryId,
            "payment.status": "pending"
        })
        .populate("user", "username contactNo")
        .sort("-updatedAt")
        .limit(5);

        // Recent Users
        const recentUsers = await User.find({ library: libraryId })
            .sort({ createdAt: -1 })
            .limit(5)
            .select("username contactNo createdAt profilePhotoUrl");

        // Recent Bookings
        const recentBookings = await Booking.find({ library: libraryId })
            .sort({ createdAt: -1 })
            .limit(5)
            .populate("user", "username")
            .select("seatNo shift createdAt user payment isTrial");

        // --- 8. Seat Map (Visual Data) ---
        // Fetch details of currently occupied seats for the map
        const activeSeatsData = await Booking.find({
            library: libraryId,
            startDate: { $lte: endOfDay },
            endDate: { $gte: startOfDay },
            "payment.status": { $ne: "failed" }
        })
        .select("seatNo shift user endDate")
        .populate("user", "username contactNo");

        // --- 9. Dynamic Occupancy Calculation ---
        // We use the capacity from the fetched library document
        const totalCapacity = libraryDetails.noSeats || 1; // Prevent division by zero
        const occupancyPercentage = Math.round((occupiedSeats.length / totalCapacity) * 100);

        return res.status(200).json({
            status: "ok",
            data: {
                libraryInfo: libraryDetails, // <--- Added Library Details Here
                stats: {
                    totalUsers,
                    activeMembers: activeMembersCount,
                    occupancyPercentage,
                    occupiedSeatsCount: occupiedSeats.length,
                    totalCapacity: totalCapacity, 
                    revenue,
                    pendingVerifications: pendingCount,
                    overduePayments: overdueCount,
                    activeAttendance: activeAttendance, // Currently inside
                    checkedOutToday: checkedOutToday
                },
                lists: {
                    expiringSoon,
                    verificationQueue,
                    recentUsers,
                    recentBookings
                },
                seatMap: activeSeatsData
            }
        });

    } catch (error) {
        console.error("Dashboard Error:", error);
        return res.status(500).json({
            status: "failed",
            error: error.message || "Internal Server Error"
        });
    }
};

module.exports = getDashboardStats;