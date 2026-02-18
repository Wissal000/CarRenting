import { useEffect, useState } from "react";
import { FaGasPump, FaCogs, FaCarSide, FaHeart } from "react-icons/fa";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { getFavouriteCars, removeFavouriteCar } from "@/services/api";

export default function Favorites() {
  const [favouriteCars, setFavouriteCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFavouriteCars = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return toast.error("Login to see your favourites");

        const data = await getFavouriteCars(token);
        setFavouriteCars(data);
      } catch (err) {
        console.error(err);
        toast.error(err.message || "Failed to load favourite cars");
      } finally {
        setLoading(false);
      }
    };

    fetchFavouriteCars();
  }, []);

  const handleRemoveFavourite = async (carId) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return toast.error("Login required");

      await removeFavouriteCar(carId, token);
      setFavouriteCars((prev) => prev.filter((c) => c.id !== carId));
      toast.success("Removed from favourites");
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Failed to remove favourite");
    }
  };

  if (loading)
    return (
      <p className="text-[#5C4430] text-center mt-16 text-lg">
        Loading favourite cars...
      </p>
    );

  if (favouriteCars.length === 0)
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="w-full max-w-3xl relative overflow-hidden rounded-3xl border border-[#E6DDD2] bg-gradient-to-br from-[#F6EFE7] via-[#F2E9DF] to-[#F6EFE7] shadow-xl">
          {/* soft background shapes */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#D7BFAE]/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#C8A78E]/20 rounded-full blur-3xl" />

          <div className="relative grid md:grid-cols-2 gap-8 p-10 items-center">
            {/* left side */}
            <div className="space-y-4">
              <h2 className="text-3xl font-extrabold text-[#5C4430] leading-tight">
                Your favourites list is still empty
              </h2>

              <p className="text-[#7A6B5F] text-sm leading-relaxed max-w-md">
                You haven’t saved any cars yet. Start exploring and build your
                own personal garage by adding the cars you love.
              </p>

              <button
                onClick={() => navigate("/customer")}
                className="mt-4 inline-flex items-center gap-2 px-6 py-2.5 rounded-full
                         bg-[#C8A78E] text-[#5C4430] font-semibold
                         shadow-md hover:shadow-lg hover:bg-[#D7BFAE]
                         transition"
              >
                Discover cars
                <span className="text-lg">→</span>
              </button>
            </div>

            {/* right side visual */}
            <div className="hidden md:flex items-center justify-center">
              <div className="relative w-56 h-56 rounded-full bg-[#E6DDD2] flex items-center justify-center shadow-inner">
                <div className="w-40 h-40 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center">
                  <span className="text-5xl">🤍</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );

  return (
    <div className="px-6 sm:px-10 lg:px-16 py-12">
      <h1 className="text-3xl font-bold text-[#a1590c] mb-6">Favorite Cars</h1>
      <p className="text-[#50390f] text-sm mb-8">
        Your selected favorites. Click a car to explore details or remove it
        from your list.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {favouriteCars.length === 0 && (
          <div className="col-span-full text-center text-[#C8C2B7]">
            You have no favorite cars yet. Start browsing and add some!
          </div>
        )}

        {favouriteCars.map((car) => (
          <div
            key={car.id}
            className="bg-[#1F1F1F] rounded-3xl shadow-lg overflow-hidden relative group hover:shadow-2xl transition-shadow duration-300"
          >
            {/* Car Image */}
            <div className="h-48 w-full overflow-hidden rounded-t-3xl">
              {car.imageUrl ? (
                <img
                  src={car.imageUrl}
                  alt={`${car.brand} ${car.model}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#2A2A2A] text-[#FFD700] text-sm">
                  No image
                </div>
              )}

              {/* Price badge on top-left */}
              <div className="absolute top-3 left-3 bg-[#D4AF37]/60 text-black text-sm font-semibold px-3 py-1 rounded-full shadow-md">
                {car.pricePerDay} dh/day
              </div>

              {/* Favorite icon */}
              <button
                onClick={() => handleRemoveFavourite(car.id)}
                className="absolute top-3 right-3 p-2 rounded-full bg-black/70 hover:bg-red-600 transition"
                title="Remove from favorites"
              >
                <FaHeart className="text-[#FFD700] hover:text-white transition" />
              </button>
            </div>

            {/* Content */}
            <div className="p-5 space-y-3">
              <h2 className="text-[#ba9f09] font-bold text-lg">
                {car.brand} {car.model}
              </h2>
              <p className="text-[#dfa841] text-sm">
                {car.category} • {car.year}
              </p>

              {/* Specs */}
              <div className="flex justify-between text-[#C8C2B7] text-sm">
                <span className="flex items-center gap-1">
                  <FaGasPump className="text-[#FFD700]" /> {car.fuelType}
                </span>
                <span className="flex items-center gap-1">
                  <FaCogs className="text-[#FFD700]" /> {car.transmission}
                </span>
                <span className="flex items-center gap-1">
                  <FaCarSide className="text-[#FFD700]" /> {car.category}
                </span>
              </div>
            </div>

            {/* Gradient overlay for subtle hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl pointer-events-none"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
