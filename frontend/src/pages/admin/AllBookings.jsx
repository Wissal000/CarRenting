import { useEffect, useState } from "react";
import { Loader } from "lucide-react";
import { getAllBookings, updateBookingStatusById } from "@/services/api";
import DebouncedInput from "@/component/DebouncedInput";

export default function AllBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // Filters
  const [statusFilter, setStatusFilter] = useState("");
  const [brandFilter, setBrandFilter] = useState("");
  const [startDateFilter, setStartDateFilter] = useState("");
  const [endDateFilter, setEndDateFilter] = useState("");

  // Fetch bookings with optional filters
  const fetchBookings = async () => {
    setLoading(true);
    try {
      const params = {};
      if (statusFilter) params.status = statusFilter;
      if (brandFilter) params.carBrand = brandFilter; // filter by car brand
      if (startDateFilter) params.startDate = startDateFilter;
      if (endDateFilter) params.endDate = endDateFilter;

      const data = await getAllBookings(params);
      setBookings(data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [statusFilter, brandFilter, startDateFilter, endDateFilter]);

  const getStatusClass = (status) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-600 text-yellow-100";
      case "CONFIRMED":
        return "bg-green-600 text-green-100";
      case "CANCELLED":
        return "bg-red-600 text-red-100";
      case "COMPLETED":
        return "bg-gray-700 text-gray-100";
      default:
        return "bg-gray-600 text-gray-100";
    }
  };

  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      setUpdatingId(bookingId);
      const updated = await updateBookingStatusById(bookingId, newStatus);
      setBookings((prev) =>
        prev.map((b) =>
          b.id === bookingId ? { ...b, status: updated.status } : b,
        ),
      );
    } catch (err) {
      console.error(err);
      setError("Failed to update status");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="px-6 sm:px-10 lg:px-16 py-12 min-h-screen space-y-8">
      <h1 className="text-4xl font-bold text-[#FFD580]">All Bookings</h1>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-6 p-4 rounded-xl shadow-inner">
        {/* Status Filter */}
        <div className="flex items-center gap-2">
          <label className="text-sm text-[#FFD580] font-medium">Status:</label>
          <select
            className="px-3 py-1 rounded-full text-sm bg-[#dfd5c9] text-[#5C4430] border border-[#D6C4A9] hover:border-[#C8A78E] transition"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All</option>
            <option value="PENDING">PENDING</option>
            <option value="CONFIRMED">CONFIRMED</option>
            <option value="CANCELLED">CANCELLED</option>
            <option value="COMPLETED">COMPLETED</option>
          </select>
        </div>

        {/* Brand Filter */}
        <div className="flex items-center gap-2">
          <label className="text-sm text-[#FFD580] font-medium">Brand:</label>
          <DebouncedInput
            placeholder="e.g. Toyota"
            className="px-3 py-1 rounded-full text-sm bg-[#FBF8F4] text-[#5C4430] border border-[#D6C4A9] placeholder:text-[#A08D7D] hover:border-[#C8A78E] transition"
            value={brandFilter}
            onChange={setBrandFilter} // called only after user stops typing
            delay={400} // 400ms debounce
          />
        </div>

        {/* Apply Button */}
        <button
          className="ml-auto px-4 py-1 rounded-full bg-[#C8A78E] text-[#5C4430] font-medium hover:bg-[#D7BFAE] transition shadow-sm"
          onClick={fetchBookings}
        >
          Apply
        </button>

        {/* Reset Button */}
        <button
          className="px-4 py-1 rounded-full bg-[#B7713C] text-white font-medium hover:bg-[#D65B3A] transition shadow-sm"
          onClick={() => {
            setStatusFilter("");
            setBrandFilter("");
            setStartDateFilter("");
            setEndDateFilter("");
          }}
        >
          Reset
        </button>
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-gray-300">
          <Loader className="animate-spin h-5 w-5" />
          <span>Loading bookings...</span>
        </div>
      )}

      {error && <p className="text-red-500">{error}</p>}

      {!loading && bookings.length === 0 && (
        <p className="text-gray-400 text-lg">No bookings found</p>
      )}

      {!loading && bookings.length > 0 && (
        <div className="overflow-x-auto rounded-xl shadow-md bg-[#2a1d12]/40 p-4">
          <table className="min-w-full divide-y divide-[#D6C4A9]/30">
            <thead className="bg-[#C8A78E]/20 text-[#ede8e4]">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-medium">Car</th>
                <th className="px-4 py-2 text-left text-sm font-medium">
                  Customer
                </th>
                <th className="px-4 py-2 text-left text-sm font-medium">
                  Dates
                </th>
                <th className="px-4 py-2 text-left text-sm font-medium">
                  Price
                </th>
                <th className="px-4 py-2 text-left text-sm font-medium">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D6C4A9]/20">
              {bookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="hover:bg-[#C8A78E]/10 transition"
                >
                  <td className="px-4 py-2 flex items-center gap-3">
                    {booking.car?.imageUrl ? (
                      <img
                        src={booking.car.imageUrl}
                        alt={`${booking.car.brand} ${booking.car.model}`}
                        className="w-14 h-10 object-cover rounded-md"
                      />
                    ) : (
                      <div className="w-14 h-10 bg-[#987154] flex items-center justify-center text-[#2a1d12] text-xs rounded-md">
                        No Img
                      </div>
                    )}
                    <div className="flex flex-col">
                      <span className="text-white font-semibold text-sm">
                        {booking.car.brand} {booking.car.model}
                      </span>
                      <span className="text-[#D6C4A9] text-xs">
                        {booking.car.category}
                      </span>
                    </div>
                  </td>

                  <td className="px-4 py-2">
                    <p className="text-white text-sm font-medium">
                      {booking.fullName}
                    </p>
                    <p className="text-[#D6C4A9] text-xs">{booking.email}</p>
                    <p className="text-[#D6C4A9] text-xs">{booking.phone}</p>
                  </td>

                  <td className="px-4 py-2 text-[#D6C4A9] text-sm">
                    {new Date(booking.startDate).toLocaleDateString()} –{" "}
                    {new Date(booking.endDate).toLocaleDateString()}
                  </td>

                  <td className="px-4 py-2 text-[#FFD580] font-semibold">
                    {booking.totalPrice} dh
                  </td>

                  <td className="px-4 py-2">
                    <select
                      className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer ${getStatusClass(
                        booking.status,
                      )}`}
                      value={booking.status}
                      onChange={(e) =>
                        handleStatusChange(booking.id, e.target.value)
                      }
                      disabled={updatingId === booking.id}
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="CONFIRMED">CONFIRMED</option>
                      <option value="CANCELLED">CANCELLED</option>
                      <option value="COMPLETED">COMPLETED</option>
                    </select>
                    {updatingId === booking.id && (
                      <span className="ml-2 text-gray-300 animate-pulse text-xs">
                        Updating...
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
