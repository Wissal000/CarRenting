// CustomerDashboard.jsx
import { useEffect, useState } from "react";
import {
  FaCalendarAlt,
  FaGasPump,
  FaCogs,
  FaHeart,
  FaRegHeart,
  FaUserFriends,
  FaTachometerAlt,
} from "react-icons/fa";
import { TbAirConditioning } from "react-icons/tb";
import { MdOutlineColorLens } from "react-icons/md";

import { toast } from "react-hot-toast";

import BookingModal from "@/component/customer/bookingModel";
import {
  getAvailableCars,
  getUserFavorites,
  bookCar,
  toggleFavouriteCar,
} from "@/services/api";
import DebouncedInput from "@/component/DebouncedInput";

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

          <div className="flex-wrap items-center gap-3 mb-6 p-4 rounded-xl shadow-inner">
            {/* Title */}
            <h2 className="text-lg font-semibold text-[#95551d] mb-4">
              Filter Cars
            </h2>

            {/* Grid inputs */}
            <div className="flex items-center gap-5">
              {/* Brand */}
              <div className="relative">
                <DebouncedInput
                  type="text"
                  value={brandFilter}
                  onChange={setBrandFilter}
                  placeholder="Brand (e.g. Toyota)"
                  delay={300}
                  className="px-4 py-2 rounded-full text-sm bg-[#FBF8F4] text-[#5C4430] border border-[#D6C4A9] placeholder:text-[#825128] hover:border-[#C8A78E] transition"
                />
              </div>

              {/* Min Price */}
              <div className="relative">
                <DebouncedInput
                  type="number"
                  value={minPrice}
                  onChange={setMinPrice}
                  placeholder="Min Price"
                  delay={300}
                  className="px-4 py-2 rounded-full text-sm bg-[#FBF8F4] text-[#5C4430] border border-[#D6C4A9] placeholder:text-[#825128] hover:border-[#C8A78E] transition [&::-webkit-inner-spin-button]:appearance-none
                     [&::-webkit-outer-spin-button]:appearance-none
                     [&::-moz-appearance]:textfield"
                />
              </div>

              {/* Max Price */}
              <div className="relative">
                <DebouncedInput
                  type="number"
                  value={maxPrice}
                  onChange={setMaxPrice}
                  placeholder="Max Price"
                  delay={300}
                  className="px-4 py-2 rounded-full text-sm bg-[#FBF8F4] text-[#5C4430] border border-[#D6C4A9] placeholder:text-[#825128] hover:border-[#C8A78E] transition [&::-webkit-inner-spin-button]:appearance-none
                     [&::-webkit-outer-spin-button]:appearance-none
                     [&::-moz-appearance]:textfield"
                />
              </div>
            </div>

            {/* Clear Button */}
            {(brandFilter || minPrice || maxPrice) && (
              <div className="flex justify-end mt-5">
                <button
                  onClick={() => {
                    setBrandFilter("");
                    setMinPrice("");
                    setMaxPrice("");
                  }}
                  className="px-6 py-2 rounded-xl bg-[#c8a78e] text-white text-sm font-semibold
                     hover:bg-[#b7936c] transition-transform transform hover:scale-105"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {loading && <p className="text-gray-500">Loading cars...</p>}

      {!loading && cars.length === 0 && (
        <div className="relative flex flex-col items-center justify-center min-h-[45vh] text-center">
          {/* soft background word */}
          <div className="pointer-events-none absolute text-[90px] font-bold tracking-widest text-[#51402e] select-none">
            FLEET
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <div className="mb-4 text-sm uppercase tracking-[0.35em] text-[#aa6724]">
              Car rental
            </div>

            <h2 className="text-3xl font-semibold text-[#996236]">
              Nothing to drive right now
            </h2>

            <p className="mt-2 max-w-sm text-sm text-[#d8833e]">
              All cars are currently reserved. As soon as one becomes available,
              it will appear here.
            </p>

            <div className="mt-6 flex gap-4">
              <button
                onClick={() => window.location.reload()}
                className="px-5 py-2 rounded-full border border-[#af6d3e] text-sm text-[#be6c29] hover:bg-[#F3E9DF] transition"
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
                className="group relative overflow-hidden rounded-3xl
                     border border-[#eee5da] bg-[#cfccc9]
                     transition-all duration-300
                     hover:shadow-2xl hover:-translate-y-1"
              >
                {/* image */}
                <div className="relative h-52 overflow-hidden bg-[#faf6f1]">
                  {car.imageUrl ? (
                    <img
                      src={car.imageUrl}
                      alt={`${car.brand} ${car.model}`}
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-gray-400">
                      No image
                    </div>
                  )}

                  {/* gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />

                  {/* fav */}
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
                    className="absolute right-3 top-3 rounded-full bg-white/90 p-2
                         shadow backdrop-blur hover:scale-110 transition"
                  >
                    {isFav ? (
                      <FaHeart
                        className="text-[#c85d5d]"
                        title="favorite car"
                      />
                    ) : (
                      <FaRegHeart
                        className="text-[#9c8f82]"
                        title="favorite car"
                      />
                    )}
                  </button>
                </div>

                {/* body */}
                <div className="relative p-5">
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-[#32251a] leading-tight">
                      {car.brand} {car.model}
                    </h3>
                    <p className="text-sm text-[#73512c] capitalize">
                      {car.category}
                    </p>
                  </div>

                  {/* feature pills */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    <span
                      className="flex items-center gap-1 rounded-full border border-[#473117]
                               px-3 py-1 text-xs text-[#2b2621]"
                    >
                      <FaCalendarAlt className="text-[#7d451a]" />
                      {car.year}
                    </span>

                    <span
                      className="flex items-center gap-1 rounded-full border border-[#473117]
                               px-3 py-1 text-xs text-[#2b2621]"
                    >
                      <FaGasPump className="text-[#7d451a]" />
                      {car.fuelType}
                    </span>

                    <span
                      className="flex items-center gap-1 rounded-full border border-[#473117]
                               px-3 py-1 text-xs text-[#2b2621]"
                    >
                      <FaCogs className="text-[#7d451a]" />
                      {car.transmission}
                    </span>
                    {car.seats && (
                      <span
                        className="flex items-center gap-1 rounded-full border border-[#473117]
                     px-3 py-1 text-xs text-[#2b2621]"
                      >
                        <FaUserFriends className="text-[#7d451a]" />
                        {car.seats} seats
                      </span>
                    )}
                    {car.mileage && (
                      <span
                        className="flex items-center gap-1 rounded-full border border-[#473117]
                     px-3 py-1 text-xs text-[#2b2621]"
                      >
                        <FaTachometerAlt className="text-[#7d451a]" />
                        {car.mileage} km
                      </span>
                    )}
                    {car.airConditioning !== null &&
                      car.airConditioning !== undefined && (
                        <span
                          className={`flex items-center gap-1 rounded-full border px-3 py-1 text-xs ${car.airConditioning ? "border-[#473117] text-[#2b2621]" : "border-[#473117] text-[#2b2621]"}`}
                        >
                          <TbAirConditioning className="text-[#7d451a]" />
                          {car.airConditioning ? "AC" : "No AC"}
                        </span>
                      )}
                    {car.color && (
                      <span
                        className="flex items-center gap-1 rounded-full border border-[#473117]
                     px-3 py-1 text-xs text-[#2b2621]"
                      >
                        <MdOutlineColorLens className="text-[#7d451a]" />
                        {car.color}
                      </span>
                    )}
                  </div>

                  {/* divider */}
                  <div className="h-px w-full bg-[#eee5da] mb-4" />

                  {/* action area */}
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#884d0e]">Daily price</p>
                      <p className="text-base font-semibold text-[#462b04]">
                        {car.pricePerDay} dh
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedCar(car);
                        setShowModal(true);
                      }}
                      className="relative overflow-hidden rounded-full
                           bg-[#93740f] px-6 py-2 text-sm font-medium text-white
                           transition hover:brightness-95"
                    >
                      Book now
                    </button>
                  </div>
                </div>

                {/* hover accent bar */}
                <div
                  className="absolute inset-x-0 bottom-0 h-1 bg-[#c8a78e]
                       scale-x-0 group-hover:scale-x-100 origin-left
                       transition-transform"
                />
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
