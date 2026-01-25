import React from 'react';
import { Search, Filter, X } from 'lucide-react';

const FilterButton = ({ onClick, isActive, children }) => (
  <button
    onClick={onClick}
    className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all border ${
      isActive
        ? 'bg-brand-teal text-white border-brand-teal shadow-md shadow-brand-teal/20'
        : 'bg-skin-surface text-skin-muted border-skin-border hover:bg-skin-base hover:border-brand-teal/50'
    }`}
  >
    {children}
  </button>
);

const BookingFilterControls = ({
  searchTerm,
  onSearchTermChange,
  filterShift,
  onFilterShiftChange,
  filterPayment,
  onFilterPaymentChange,
  filterBookingStatus,
  onFilterBookingStatusChange,
  onClearFilters,
}) => {
  // Using lowercase matches for Schema Enum
  const shiftOptions = ['first', 'second', 'fullday']; 
  const paymentOptions = ['paid', 'unpaid', 'pending', 'failed'];
  const bookingStatusOptions = ['All', 'active', 'completed'];

  return (
    <div className="bg-skin-surface rounded-2xl shadow-sm border border-skin-border p-5 mb-8 transition-colors duration-300">
      {/* Top Row */}
      <div className="relative mb-6 max-w-lg">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-skin-muted" />
        <input
          type="text"
          placeholder="Search by User Name, Phone, Seat..."
          value={searchTerm}
          onChange={(e) => onSearchTermChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-skin-base border border-skin-border rounded-xl text-sm text-skin-text placeholder-skin-muted/70 focus:ring-2 focus:ring-brand-teal/20 focus:border-brand-teal outline-none transition-all"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2 text-xs font-bold text-skin-muted uppercase tracking-wider mb-1">
            <Filter className="w-3 h-3" /> Filter By
        </div>

        <div className="flex flex-wrap gap-y-4 gap-x-8 items-center">
            {/* Shift */}
            <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-skin-text">Shift:</span>
                <div className="flex gap-2 flex-wrap">
                    <FilterButton onClick={() => onFilterShiftChange('All')} isActive={filterShift === 'All'}>All</FilterButton>
                    {shiftOptions.map((s) => (
                        <FilterButton key={s} onClick={() => onFilterShiftChange(s)} isActive={filterShift === s}><span className="capitalize">{s}</span></FilterButton>
                    ))}
                </div>
            </div>

            <div className="h-6 w-px bg-skin-border hidden xl:block"></div>

            {/* Payment */}
            <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-skin-text">Payment:</span>
                <div className="flex gap-2 flex-wrap">
                    <FilterButton onClick={() => onFilterPaymentChange('All')} isActive={filterPayment === 'All'}>All</FilterButton>
                    {paymentOptions.map((s) => (
                        <FilterButton key={s} onClick={() => onFilterPaymentChange(s)} isActive={filterPayment === s}><span className="capitalize">{s}</span></FilterButton>
                    ))}
                </div>
            </div>

            <div className="h-6 w-px bg-skin-border hidden xl:block"></div>

            {/* Status */}
            <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-skin-text">Status:</span>
                <div className="flex gap-2 flex-wrap">
                    {bookingStatusOptions.map((s) => (
                        <FilterButton key={s} onClick={() => onFilterBookingStatusChange(s)} isActive={filterBookingStatus === s}><span className="capitalize">{s}</span></FilterButton>
                    ))}
                </div>
            </div>
        </div>

        {/* Clear */}
        <div className="mt-2 pt-4 border-t border-skin-border flex justify-end">
          <button
            onClick={onClearFilters}
            className="text-xs font-bold text-red-500 hover:text-red-700 flex items-center gap-1 transition-colors uppercase tracking-wide"
          >
            <X className="w-3 h-3" /> Clear All Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingFilterControls;