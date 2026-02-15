import { useEffect, useState } from "react";
import { Calendar, CarFront } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getMyBookings } from "@/services/api";

export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const data = await getMyBookings();
        setBookings(data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch bookings");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  if (loading)
    return (
      <p className="text-[#5C4430] text-center mt-16 text-lg">
        Loading bookings...
      </p>
    );

  if (error)
    return <p className="text-red-500 text-center mt-16 text-lg">{error}</p>;

  if (!loading && bookings.length === 0)
    return (
      <div className="mt-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-xl font-semibold text-[#5C4430] mb-6">
          Your bookings
        </h2>

        <div className="space-y-4">
          {/* fake booking rows */}
          {[1, 2, 3].map((_, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-5 rounded-xl border border-dashed border-[#E6DDD2] bg-[#FBF8F4]"
            >
              <div className="space-y-2">
                <div className="h-3 w-40 bg-[#EDE5DC] rounded" />
                <div className="h-3 w-24 bg-[#F0E8DF] rounded" />
              </div>

              <div className="h-8 w-24 rounded-full bg-[#EFE6DC]" />
            </div>
          ))}
        </div>

        {/* helper text */}
        <div className="mt-8 text-sm text-[#7A6B5F]">
          You don’t have any bookings yet. Once you reserve a car, they’ll
          appear here.
        </div>

        <button
          onClick={() => navigate("/customer")}
          className="mt-4 inline-block text-sm font-medium text-[#5C4430] underline underline-offset-4 hover:opacity-80 transition"
        >
          Browse available cars
        </button>
      </div>
    );

  return (
    <div className="mt-20 px-6 max-w-5xl mx-auto space-y-8">
      <h2 className="text-3xl font-bold text-[#4B3B2C]">Your Bookings</h2>

      <div className="grid gap-6">
        {bookings.map((booking) => (
          <div
            key={booking.id}
            className="flex flex-col md:flex-row items-center md:items-start justify-between p-6 rounded-2xl shadow-md bg-white hover:shadow-lg transition"
          >
            {/* Car Image */}
            <div className="flex-shrink-0 w-full md:w-32 h-20 md:h-24 bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center">
              {booking.car?.imageUrl ? (
                <img
                  src={booking.car.imageUrl}
                  alt={`${booking.car.brand} ${booking.car.model}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-gray-400 font-semibold text-sm">
                  No Image
                </span>
              )}
            </div>

            {/* Car & Dates */}
            <div className="flex-1 mt-4 md:mt-0 md:ml-6">
              <h3 className="text-lg font-semibold text-[#4B3B2C]">
                {booking.car.brand} {booking.car.model}
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                {booking.car.category} • {booking.car.year}
              </p>
              <p className="text-gray-600 text-sm mt-1">
                {new Date(booking.startDate).toLocaleDateString()} –{" "}
                {new Date(booking.endDate).toLocaleDateString()}
              </p>
            </div>

            {/* Status & Price */}
            <div className="flex flex-col items-start md:items-end mt-4 md:mt-0 md:ml-6 gap-2">
              {/* Modern Status */}
              <span
                className={`flex items-center px-4 py-1 rounded-full font-semibold text-sm 
                ${
                  booking.status === "PENDING"
                    ? "bg-yellow-100 text-yellow-800"
                    : booking.status === "CONFIRMED"
                      ? "bg-green-100 text-green-800"
                      : booking.status === "CANCELLED"
                        ? "bg-red-100 text-red-800"
                        : "bg-gray-100 text-gray-700"
                }`}
              >
                {booking.status}
              </span>

              <span className="text-gray-700 font-semibold text-sm">
                Total: {booking.totalPrice} dh
              </span>

              <button
                onClick={() =>
                  alert(`Details for ${booking.car.brand} ${booking.car.model}`)
                }
                className="mt-1 px-4 py-1 rounded-lg bg-[#C8A78E] text-white font-medium hover:bg-[#B8966A] transition"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Helper text */}
      <div className="mt-8 text-gray-500 text-sm">
        Manage your bookings here. View details or browse more cars anytime.
      </div>

      <button
        onClick={() => navigate("/customer")}
        className="mt-2 inline-block text-sm font-medium text-[#4B3B2C] underline hover:opacity-80 transition"
      >
        Browse available cars
      </button>
    </div>
  );
}
