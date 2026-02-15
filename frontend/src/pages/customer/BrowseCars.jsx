// CustomerDashboard.jsx
import { useEffect, useState } from "react";
import {
  FaCalendarAlt,
  FaGasPump,
  FaCogs,
  FaHeart,
  FaRegHeart,
} from "react-icons/fa";
import { toast } from "react-hot-toast";

import BookingModal from "@/component/customer/bookingModel";
import {
  getAvailableCars,
  getUserFavorites,
  bookCar,
  toggleFavouriteCar,
} from "@/services/api";

export default function CustomerDashboard() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedCar, setSelectedCar] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    licenseNo: "",
    startDate: "",
    endDate: "",
  });

  const [favouriteCars, setFavouriteCars] = useState([]);
  const [brandFilter, setBrandFilter] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    const fetchCars = async () => {
      try {
        setLoading(true);
        const data = await getAvailableCars(brandFilter, minPrice, maxPrice);
        setCars(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, [brandFilter, minPrice, maxPrice]);

  useEffect(() => {
    const fetchFavourites = async () => {
      try {
        const favs = await getUserFavorites();
        setFavouriteCars(favs);
      } catch (err) {
        console.error(err);
      }
    };
    fetchFavourites();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBooking = async () => {
    if (!selectedCar) return;

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("You must be logged in to book a car");
      return;
    }

    try {
      await bookCar(selectedCar.id, formData);
      toast.success("Booking created successfully");
      setShowModal(false);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        licenseNo: "",
        startDate: "",
        endDate: "",
      });
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Error creating booking");
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-xs tracking-widest text-[#683813] font-semibold uppercase">
              Fleet
            </span>
            <span className="flex-1 h-px bg-[#E6DDD2]" />
          </div>

          <h1 className="text-3xl font-semibold text-[#5C4430] leading-tight">
            Available cars
          </h1>

          <p className="text-sm text-[#8A7C6D] max-w-md">
            Browse our current selection and book your ride.
          </p>

          {/* Filters bar */}
          <div className="sticky top-4 z-20 mb-10">
            <div className="flex flex-col gap-7 rounded-full border border-[#eee5da] bg-white px-6 py-3 shadow-sm md:flex-row md:items-center md:justify-between">
              {/* Left side */}
              <div className="flex flex-1 flex-col gap-20 md:flex-row md:items-center">
                {/* Brand */}
                <div className="relative w-full md:w-60">
                  <input
                    type="text"
                    value={brandFilter}
                    onChange={(e) => setBrandFilter(e.target.value)}
                    placeholder="Brand"
                    className="h-10 w-full rounded-full border border-[#e6ddd2] bg-[#faf8f5] px-5 text-sm text-[#5C4430]
                    focus:outline-none focus:ring-2 focus:ring-[#c8a78e]"
                  />
                </div>

                {/* Min price */}
                <div className="relative w-full md:w-40">
                  <input
                    type="number"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder="Min"
                    className="h-10 w-full rounded-full border border-[#e6ddd2] bg-[#faf8f5] px-5 text-sm text-[#5C4430]
                    focus:outline-none focus:ring-2 focus:ring-[#c8a78e] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                  />
                </div>

                {/* Max price */}
                <div className="relative w-full md:w-40">
                  <input
                    type="number"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder="Max"
                    className="h-10 w-full rounded-full border border-[#e6ddd2] bg-[#faf8f5] px-5 text-sm text-[#5C4430]
                    focus:outline-none focus:ring-2 focus:ring-[#c8a78e] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                  />
                </div>
              </div>
              {(brandFilter !== "" || minPrice !== "" || maxPrice !== "") && (
                <button
                  onClick={() => {
                    setBrandFilter("");
                    setMinPrice("");
                    setMaxPrice("");
                  }}
                  className="shrink-0 rounded-full border border-[#e6ddd2] px-5 py-2 text-sm font-medium text-[#6d3911]
                 hover:bg-[#f3ede6] transition"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {loading && <p className="text-gray-500">Loading cars...</p>}

      {!loading && cars.length === 0 && (
        <div className="relative flex flex-col items-center justify-center min-h-[45vh] text-center">
          {/* soft background word */}
          <div className="pointer-events-none absolute text-[110px] font-bold tracking-widest text-[#EFE6DC] select-none">
            FLEET
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <div className="mb-4 text-sm uppercase tracking-[0.35em] text-[#9A8A7A]">
              Car rental
            </div>

            <h2 className="text-3xl font-semibold text-[#5C4430]">
              Nothing to drive right now
            </h2>

            <p className="mt-2 max-w-sm text-sm text-[#7A6B5F]">
              All cars are currently reserved. As soon as one becomes available,
              it will appear here.
            </p>

            <div className="mt-6 flex gap-4">
              <button
                onClick={() => window.location.reload()}
                className="px-5 py-2 rounded-full border border-[#D7BFAE] text-sm text-[#5C4430] hover:bg-[#F3E9DF] transition"
              >
                Refresh
              </button>
            </div>
          </div>
        </div>
      )}

      {!loading && cars.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => {
            const isFav = favouriteCars.includes(car.id);

            return (
              <div
                key={car.id}
                className="group bg-white rounded-2xl border border-[#eee5da] overflow-hidden transition hover:shadow-md"
              >
                {/* Image */}
                <div className="relative h-48 bg-[#faf6f1]">
                  {car.imageUrl ? (
                    <img
                      src={car.imageUrl}
                      alt={`${car.brand} ${car.model}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-gray-400">
                      No image
                    </div>
                  )}

                  {/* Price badge */}
                  <div className="absolute left-3 bottom-3 px-3 py-1 rounded-full bg-[#c8a78e] text-white text-xs font-semibold">
                    {car.pricePerDay} dh / day
                  </div>

                  {/* Favourite */}
                  <button
                    onClick={async () => {
                      try {
                        await toggleFavouriteCar(car.id, isFav);
                        setFavouriteCars((prev) =>
                          isFav
                            ? prev.filter((id) => id !== car.id)
                            : [...prev, car.id],
                        );
                      } catch (err) {
                        toast.error(
                          err?.response?.data?.message ||
                            "Failed to update favourite",
                        );
                      }
                    }}
                    className="absolute top-3 right-3 bg-white p-2 rounded-full border border-[#eee5da] hover:scale-105 transition"
                  >
                    {isFav ? (
                      <FaHeart className="text-[#c85d5d]" />
                    ) : (
                      <FaRegHeart className="text-[#9c8f82]" />
                    )}
                  </button>
                </div>

                {/* Content */}
                <div className="p-4 space-y-4">
                  <div>
                    <h3 className="text-base font-semibold text-[#4f453c]">
                      {car.brand} {car.model}
                    </h3>
                    <p className="text-sm text-[#8a7c6d] capitalize">
                      {car.category}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs text-[#7b6f63]">
                    <div className="flex items-center gap-1">
                      <FaCalendarAlt className="text-[#c8a78e]" />
                      {car.year}
                    </div>

                    <div className="flex items-center gap-1">
                      <FaGasPump className="text-[#c8a78e]" />
                      {car.fuelType}
                    </div>

                    <div className="flex items-center gap-1">
                      <FaCogs className="text-[#c8a78e]" />
                      {car.transmission}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedCar(car);
                      setShowModal(true);
                    }}
                    className="w-full py-2 rounded-lg border border-[#c8a78e] text-[#6b5c4d] font-medium text-sm hover:bg-[#c8a78e] hover:text-white transition"
                  >
                    Book now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <BookingModal
        showModal={showModal}
        setShowModal={setShowModal}
        selectedCar={selectedCar}
        formData={formData}
        handleChange={handleChange}
        handleBooking={handleBooking}
      />
    </div>
  );
}
