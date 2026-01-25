import React, { useState, useCallback, useEffect } from 'react';
import axiosClient from '../config/axios';
import ConfirmationModal from '../components/common/ConfirmationModal';
import PaginationControls from '../components/common/PaginationControls';
import BookingsListTable from '../components/BookingsPage/BookingsListTable';
import BookingFormModal from '../components/BookingsPage/BookingFormModal';
import BookingFilterControls from '../components/BookingsPage/BookingFilterControls';
import PaymentModal from '../components/BookingsPage/PaymentModal';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { Plus, AlertCircle } from 'lucide-react';

const ITEMS_PER_PAGE = 10;

const BookingsPage = () => {
  // --- State ---
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]); 
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0
  });
  
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modals
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  
  // Selection
  const [currentBooking, setCurrentBooking] = useState(undefined);
  const [bookingToDelete, setBookingToDelete] = useState(null);
  const [bookingToPay, setBookingToPay] = useState(null);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [filterShift, setFilterShift] = useState('All');
  const [filterPayment, setFilterPayment] = useState('All');
  const [filterBookingStatus, setFilterBookingStatus] = useState('All');

  // --- API Fetch ---

  const fetchBookings = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const params = {
        page: pagination.currentPage,
        limit: ITEMS_PER_PAGE,
        search: searchTerm,
        shift: filterShift,
        paymentStatus: filterPayment,
        status: filterBookingStatus
      };

      const response = await axiosClient.get('/bookings/list', { params });
      if (response.data.status === 'ok') {
        setBookings(response.data.bookings);
        setPagination(prev => ({
            ...prev,
            ...response.data.pagination
        }));
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "Failed to load bookings");
    } finally {
      setIsLoading(false);
    }
  }, [pagination.currentPage, searchTerm, filterShift, filterPayment, filterBookingStatus]);

  const fetchUsers = useCallback(async () => {
    try {
      const response = await axiosClient.get('/users/list');
      if (response.data.status === 'ok') {
        setUsers(response.data.users);
      }
    } catch (err) {
      console.error("Failed to load users for dropdown", err);
    }
  }, []);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  useEffect(() => {
    setPagination(prev => ({ ...prev, currentPage: 1 }));
  }, [searchTerm, filterShift, filterPayment, filterBookingStatus]);

  // --- Handlers ---

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, currentPage: newPage }));
  };

  const handleClearFilters = useCallback(() => {
    setSearchTerm('');
    setFilterShift('All');
    setFilterPayment('All');
    setFilterBookingStatus('All');
  }, []);

  const handleCreateNewBooking = useCallback(() => {
    setCurrentBooking(undefined);
    setIsBookingModalOpen(true);
  }, []);

  const handleEditBooking = useCallback((booking) => {
    setCurrentBooking(booking);
    setIsBookingModalOpen(true);
  }, []);

  const handleDeleteRequest = useCallback((booking) => {
    setBookingToDelete(booking);
    setIsDeleteModalOpen(true);
  }, []);

  const handleConfirmDelete = useCallback(async () => {
    if (bookingToDelete) {
      try {
        await axiosClient.delete(`/bookings/${bookingToDelete._id}`);
        // For delete, we usually prefer refetching to keep pagination sync, 
        // but you could filter the array locally here too if desired.
        fetchBookings(); 
        setIsDeleteModalOpen(false);
        setBookingToDelete(null);
      } catch (err) {
        alert("Failed to delete booking");
      }
    }
  }, [bookingToDelete, fetchBookings]);

  const handleBookingFormSubmit = useCallback(async (bookingData) => {
    try {
      if (bookingData._id) {
        await axiosClient.put(`/bookings/${bookingData._id}`, bookingData);
      } else {
        await axiosClient.post('/bookings', bookingData);
      }
      fetchBookings(); 
      setIsBookingModalOpen(false);
    } catch (err) {
      console.error("Save failed", err);
      alert(err.response?.data?.error || "Failed to save booking");
    }
  }, [fetchBookings]);

  // --- Payment Handlers (UPDATED) ---

  const handleOpenPayModal = useCallback((booking) => {
    setBookingToPay(booking);
    setIsPayModalOpen(true);
  }, []);

  const handleConfirmPayment = useCallback(async (paymentData) => {
    if (!bookingToPay) return;

    const { amount, method, notes } = paymentData;

    try {
      // 1. Prepare Payload
      const payload = {
        amount: Number(amount),
        method: method
      };

      // Only add notes if non-empty
      if (notes && notes.trim().length > 0) {
        payload.notes = notes.trim();
      }

      // 2. Call API
      await axiosClient.patch(`/bookings/${bookingToPay._id}/pay`, payload);

      // 3. Update Local State
      setBookings(prevBookings => prevBookings.map(booking => {
        if (booking._id === bookingToPay._id) {
          return {
            ...booking,
            notes: notes || booking.notes, // Update notes in UI
            payment: {
              ...booking.payment,
              status: 'paid',
              amount: Number(amount),
              method: method,
              lastUpdated: new Date().toISOString() // Update timestamp for UI
            }
          };
        }
        return booking;
      }));

      // 4. Close Modal
      setIsPayModalOpen(false);
      setBookingToPay(null);
      
    } catch (err) {
      console.error("Payment update failed", err);
      alert(err.response?.data?.error || "Failed to update payment status");
    }
  }, [bookingToPay]);

  return (
    <main className="flex-grow p-4 sm:p-6 lg:p-8 bg-skin-base min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-skin-text">Banking Page</h1>
            <p className="text-skin-muted mt-1">Track payments, active sessions, and history.</p>
          </div>
          <button
            onClick={handleCreateNewBooking}
            className="mt-4 sm:mt-0 inline-flex items-center px-5 py-2.5 bg-brand-teal text-white rounded-lg text-sm font-medium hover:bg-brand-teal-hover shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            <Plus className="w-4 h-4 mr-2" /> New Booking
          </button>
        </div>

        {error && (
            <div className="p-4 mb-6 flex items-center gap-3 text-red-700 bg-red-50 border border-red-100 dark:bg-red-900/20 dark:text-red-300 dark:border-red-500/30 rounded-xl">
                <AlertCircle className="w-5 h-5" />
                <span>{error}</span>
            </div>
        )}

        <BookingFilterControls
          searchTerm={searchTerm}
          onSearchTermChange={setSearchTerm}
          filterShift={filterShift}
          onFilterShiftChange={setFilterShift}
          filterPayment={filterPayment}
          onFilterPaymentChange={setFilterPayment}
          filterBookingStatus={filterBookingStatus}
          onFilterBookingStatusChange={setFilterBookingStatus}
          onClearFilters={handleClearFilters}
        />

        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <div className="bg-skin-surface rounded-2xl shadow-sm border border-skin-border overflow-hidden">
            <BookingsListTable
              bookings={bookings}
              onEditBooking={handleEditBooking}
              onDeleteBooking={handleDeleteRequest}
              onMarkPaid={handleOpenPayModal}
            />
            
            {pagination.totalPages > 1 && (
              <PaginationControls
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                onPageChange={handlePageChange}
                totalItems={pagination.totalItems}
                itemsPerPage={ITEMS_PER_PAGE}
              />
            )}
          </div>
        )}
      </div>

      <BookingFormModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        onSubmit={handleBookingFormSubmit}
        initialBooking={currentBooking}
        users={users}
      />

      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Booking"
        message={`Are you sure you want to delete this booking?`}
      />

      <PaymentModal
        isOpen={isPayModalOpen}
        onClose={() => setIsPayModalOpen(false)}
        onConfirm={handleConfirmPayment}
        booking={bookingToPay}
      />
    </main>
  );
};

export default BookingsPage;