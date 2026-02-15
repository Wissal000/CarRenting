import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {
  FaCalendarAlt,
  FaTrash,
  FaCar,
  FaGasPump,
  FaCogs,
  FaEdit,
} from "react-icons/fa";
import { getAllCars, deleteCar, toggleCarAvailability } from "@/services/api";

export default function Cars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const data = await getAllCars();
        setCars(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCars();
  }, []);

  const handleDelete = (id) => {
    toast((t) => (
      <div className="flex flex-col gap-2 text-black rounded-md">
        <p className="text-sm bg-white">
          Are you sure you want to delete this car?
        </p>
        <div className="flex justify-end gap-2">
          <button
            className="px-3 py-1 rounded bg-red-600 hover:bg-red-500 transition"
            onClick={async () => {
              try {
                await deleteCar(id); // use the service here
                setCars((prev) => prev.filter((car) => car.id !== id));
                toast.success("Car deleted successfully!");
                toast.dismiss(t.id);
              } catch (err) {
                toast.error("Failed to delete car");
              }
            }}
          >
            Yes
          </button>
          <button
            className="px-3 py-1 rounded bg-zinc-700 hover:bg-zinc-600 transition"
            onClick={() => toast.dismiss(t.id)}
          >
            Cancel
          </button>
        </div>
      </div>
    ));
  };

  const handleToggleAvailability = async (carId, currentStatus) => {
    try {
      await toggleCarAvailability(carId, currentStatus); // use service

      setCars((prev) =>
        prev.map((car) =>
          car.id === carId ? { ...car, isAvailable: !currentStatus } : car,
        ),
      );

      toast.success(
        `Car is now ${!currentStatus ? "available" : "unavailable"}`,
      );
    } catch (err) {
      toast.error("Failed to update availability");
    }
  };

  return (
    <div className="p-6">
      {loading && <p className="text-sm text-zinc-400">Loading...</p>}
      {!loading && cars.length === 0 && (
        <p className="text-sm text-zinc-400">No cars found</p>
      )}

      {!loading && cars.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <div
              key={car.id}
              className="relative rounded-3xl overflow-hidden bg-gradient-to-t from-black/60 via-black/30 to-black/10 border border-white/10 backdrop-blur-xl shadow-2xl transition-transform duration-300"
            >
              {/* Image header */}
              <div className="relative h-56 overflow-hidden rounded-t-3xl">
                {car.imageUrl ? (
                  <img
                    src={car.imageUrl}
                    alt={`${car.brand} ${car.model}`}
                    className="w-full h-full transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-zinc-800 text-zinc-400 font-bold text-sm">
                    No Image
                  </div>
                )}

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                {/* Delete Button */}
                <button
                  onClick={() => handleDelete(car.id)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-red-500/70 hover:bg-red-600 transition shadow-lg"
                  title="Delete Car"
                >
                  <FaTrash className="w-4 h-4 text-white" />
                </button>

                {/* Update Button */}
                <button
                  onClick={() => navigate(`/admin/cars/update/${car.id}`)}
                  className="absolute top-3 right-75 p-2 rounded-full bg-[#C8A78E]/80 hover:bg-[#C8A78E]/100 transition shadow-md shadow-[#A28F81]/50"
                  title="Update Car"
                >
                  <FaEdit className="w-4 h-4 text-[#2a1d12]" />
                </button>
              </div>

              {/* Content */}
              <div className="p-5 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-white font-bold text-lg">
                      {car.brand}
                    </h3>
                    <p className="text-zinc-300 text-sm">{car.model}</p>
                  </div>
                  <span className="text-xs font-semibold px-2 py-1 rounded-full bg-emerald-400/20 text-[#C8A78E]">
                    {car.category}
                  </span>
                </div>

                {/* Specs grid */}
                <div className="grid grid-cols-2 gap-3 text-xs text-zinc-300">
                  <div className="flex items-center gap-1.5">
                    <FaCalendarAlt className="w-4 h-4 text-[#C8A78E]" />
                    <span>{car.year}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FaGasPump className="w-4 h-4 text-[#C8A78E]" />
                    <span>{car.fuelType}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FaCogs className="w-4 h-4 text-[#C8A78E]" />
                    <span>{car.transmission}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FaCar className="w-4 h-4 text-[#C8A78E]" />
                    <span className="capitalize">{car.category}</span>
                  </div>
                </div>

                {/* Price & availability */}
                <div className="flex justify-between items-center pt-4 border-t border-white/10">
                  <div>
                    <div className="text-xs text-zinc-400">Price / day</div>
                    <div className="text-white font-semibold text-sm">
                      {car.pricePerDay} dh
                    </div>
                  </div>

                  {/* Compact modern toggle */}
                  <label
                    className="relative inline-flex items-center cursor-pointer w-10 h-5"
                    title="Availability"
                  >
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={car.isAvailable}
                      onChange={() =>
                        handleToggleAvailability(car.id, car.isAvailable)
                      }
                    />
                    <div className="w-full h-full bg-zinc-700/50 rounded-full peer-checked:bg-emerald-500 transition-colors duration-300" />
                    <div
                      className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform duration-300 
                      ${car.isAvailable ? "translate-x-5" : "translate-x-0"}`}
                    />
                  </label>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
