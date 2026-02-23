import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {
  FaCalendarAlt,
  FaTrash,
  FaGasPump,
  FaCogs,
  FaEdit,
  FaUserFriends,
  FaTachometerAlt,
  FaIdBadge,
} from "react-icons/fa";
import { TbAirConditioning } from "react-icons/tb";
import { MdOutlineColorLens } from "react-icons/md";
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
        <div className="flex flex-col gap-6">
          {cars.map((car) => (
            <div
              key={car.id}
              className="flex flex-col sm:flex-row bg-zinc-900 rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-transform duration-300 hover:scale-101"
            >
              {/* Car Image */}
              <div className="sm:w-1/3 relative h-56">
                {car.imageUrl ? (
                  <img
                    src={car.imageUrl}
                    alt={`${car.brand} ${car.model}`}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-zinc-800 text-zinc-500 font-bold text-sm">
                    No Image
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              {/* Car Info */}
              <div className="sm:w-2/3 p-5 flex flex-col justify-between gap-4 bg-gradient-to-t from-zinc-900/90 to-zinc-900/70">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-white font-bold text-xl">
                      {car.brand}
                    </h3>
                    <p className="text-zinc-400 text-sm">{car.model}</p>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#C8A78E]/30 text-[#C8A78E]">
                    {car.category}
                  </span>
                </div>

                {/* Specs */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <span className="flex items-center gap-1 bg-zinc-800/50 text-white text-xs px-2 py-1 rounded-full shadow-sm">
                    <FaIdBadge className="w-3 h-3 text-[#e6bb11]" />
                    {car.plateNumber}
                  </span>
                  <span className="flex items-center gap-1 bg-zinc-800/50 text-white text-xs px-2 py-1 rounded-full shadow-sm">
                    <FaCalendarAlt className="w-3 h-3 text-[#e6bb11]" />
                    {car.year}
                  </span>
                  <span className="flex items-center gap-1 bg-zinc-800/50 text-white text-xs px-2 py-1 rounded-full shadow-sm">
                    <FaGasPump className="w-3 h-3 text-[#e6bb11]" />
                    {car.fuelType}
                  </span>
                  <span className="flex items-center gap-1 bg-zinc-800/50 text-white text-xs px-2 py-1 rounded-full shadow-sm">
                    <FaCogs className="w-3 h-3 text-[#e6bb11]" />
                    {car.transmission}
                  </span>
                  <span className="flex items-center gap-1 bg-zinc-800/50 text-white text-xs px-2 py-1 rounded-full shadow-sm">
                    <FaUserFriends className="w-3 h-3 text-[#e6bb11]" />
                    {car.seats} seats
                  </span>
                  <span className="flex items-center gap-1 bg-zinc-800/50 text-white text-xs px-2 py-1 rounded-full shadow-sm">
                    <FaTachometerAlt className="w-3 h-3 text-[#e6bb11]" />
                    {car.mileage} km
                  </span>
                  <span className="flex items-center gap-1 bg-zinc-800/50 text-white text-xs px-2 py-1 rounded-full shadow-sm">
                    <TbAirConditioning className="w-3 h-3 text-[#e6bb11]" />
                    {car.airConditioning ? "AC" : "No AC"}
                  </span>
                  <span className="flex items-center gap-1 bg-zinc-800/50 text-white text-xs px-2 py-1 rounded-full shadow-sm">
                    <MdOutlineColorLens className="w-3 h-3 text-[#e6bb11]" />
                    {car.color}
                  </span>
                </div>

                {/* Price & Actions */}
                <div className="flex justify-between items-center mt-3">
                  <div>
                    <p className="text-zinc-400 text-xs">Price / day</p>
                    <p className="text-white font-semibold text-sm">
                      {car.pricePerDay} dh
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Availability Toggle */}
                    <label className="relative inline-flex items-center cursor-pointer w-12 h-6">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={car.isAvailable}
                        onChange={() =>
                          handleToggleAvailability(car.id, car.isAvailable)
                        }
                      />

                      {/* Track */}
                      <div className="w-full h-full bg-zinc-700 rounded-full peer-checked:bg-emerald-500 transition-colors duration-300 relative">
                        {/* Glow effect when ON */}
                        <div className="absolute inset-0 rounded-full shadow-inner opacity-0 peer-checked:opacity-30 transition-opacity duration-300 bg-emerald-400/50" />
                      </div>

                      {/* Knob */}
                      <div
                        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md transform transition-all duration-300 peer-checked:translate-x-6 peer-checked:bg-emerald-100`}
                      />
                    </label>

                    {/* Modern Icon Buttons */}
                    <button
                      onClick={() => navigate(`/admin/cars/update/${car.id}`)}
                      className="p-2 bg-zinc-800/60 hover:bg-[#C8A78E]/70 backdrop-blur-md rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center"
                      title="Update Car"
                    >
                      <FaEdit className="w-4 h-4 text-[#C8A78E]" />
                    </button>

                    <button
                      onClick={() => handleDelete(car.id)}
                      className="p-1.5 bg-red-500/60 hover:bg-red-600/80 backdrop-blur-md rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center"
                      title="Delete Car"
                    >
                      <FaTrash className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
