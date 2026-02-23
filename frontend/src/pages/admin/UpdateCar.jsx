import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { getCarById, updateCar } from "@/services/api";
import { Switch } from "@/components/ui/switch";

export default function UpdateCar() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    brand: "",
    model: "",
    year: "",
    pricePerDay: "",
    category: "",
    fuelType: "",
    transmission: "",
    plateNumber: "",
    color: "",
    seats: "",
    mileage: "",
    airConditioning: true,
  });

  const [imagePreview, setImagePreview] = useState("");
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const car = await getCarById(id);
        setForm({
          brand: car.brand || "",
          model: car.model || "",
          year: car.year || "",
          pricePerDay: car.pricePerDay || "",
          category: car.category || "",
          fuelType: car.fuelType || "",
          transmission: car.transmission || "",
          plateNumber: car.plateNumber || "",
          color: car.color || "",
          seats: car.seats || "",
          mileage: car.mileage || "",
          airConditioning: car.airConditioning || false,
        });
        setImagePreview(car.imageUrl || "");
      } catch {
        toast.error("Failed to load car");
      } finally {
        setLoading(false);
      }
    };
    fetchCar();
  }, [id]);

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.keys(form).forEach((key) => formData.append(key, form[key]));
      if (imageFile) formData.append("image", imageFile);

      await updateCar(id, formData);
      toast.success("Car updated successfully");
      navigate("/admin/cars");
    } catch {
      toast.error("Update failed");
    }
  };

  if (loading)
    return (
      <p className="text-zinc-400 text-center mt-20 text-lg animate-pulse">
        Loading...
      </p>
    );

  return (
    <div className="max-w-5xl mx-auto px-4 mt-12">
      <h1 className="text-4xl font-extrabold text-[#FFD580] mb-10 text-center drop-shadow-lg">
        Update Car
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-8">
        {/* Image Panel */}
        <div className="lg:w-2/5 flex flex-col gap-5">
          <p className="text-[#C8A78E] font-semibold text-lg">Car Image</p>
          <div className="h-64 rounded-2xl overflow-hidden border border-zinc-700 bg-zinc-800 flex items-center justify-center shadow-lg">
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Car preview"
                className="w-full h-full object-contain transition-transform hover:scale-105"
              />
            ) : (
              <span className="text-zinc-500">No image selected</span>
            )}
          </div>
          <label className="w-full">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
            <div className="w-full py-3 text-center rounded-xl bg-[#C8A78E]/25 text-[#FFD580] hover:bg-[#C8A78E]/50 cursor-pointer font-semibold transition-all shadow-inner">
              {imagePreview ? "Change Image" : "Upload Image"}
            </div>
          </label>
        </div>

        {/* Form Panel */}
        <div className="lg:w-3/5 flex flex-col gap-6">
          {/* General Info */}
          <SectionCard title="General Information">
            <div className="grid md:grid-cols-2 gap-4">
              <FloatingInput
                label="Brand"
                name="brand"
                value={form.brand}
                onChange={handleChange}
              />
              <FloatingInput
                label="Model"
                name="model"
                value={form.model}
                onChange={handleChange}
              />
              <FloatingInput
                label="Year"
                name="year"
                value={form.year}
                type="number"
                onChange={handleChange}
              />
              <FloatingSelect
                label="Category"
                name="category"
                value={form.category}
                onChange={handleChange}
                options={[
                  "SEDAN",
                  "SUV",
                  "COMPACT",
                  "HATCHBACK",
                  "COUPE",
                  "VAN",
                  "LUXURY",
                ]}
              />
            </div>
          </SectionCard>

          {/* Specifications */}
          <SectionCard title="Specifications">
            <div className="grid md:grid-cols-2 gap-4">
              <FloatingSelect
                label="Fuel Type"
                name="fuelType"
                value={form.fuelType}
                onChange={handleChange}
                options={["DIESEL", "ESSENCE"]}
              />
              <FloatingSelect
                label="Transmission"
                name="transmission"
                value={form.transmission}
                onChange={handleChange}
                options={["MANUAL", "AUTOMATIC"]}
              />
              <FloatingInput
                label="Color"
                name="color"
                value={form.color}
                onChange={handleChange}
              />
              <FloatingInput
                label="Plate Number"
                name="plateNumber"
                value={form.plateNumber}
                onChange={handleChange}
              />
              <FloatingInput
                label="Seats"
                name="seats"
                value={form.seats}
                type="number"
                onChange={handleChange}
              />
              <FloatingInput
                label="Mileage (km)"
                name="mileage"
                value={form.mileage}
                type="number"
                onChange={handleChange}
              />

              <div className="flex items-center justify-between p-4 bg-zinc-800 rounded-2xl shadow-md col-span-2 hover:shadow-lg transition">
                <div>
                  <p className="text-[#FFD580] font-medium">Air Conditioning</p>
                  <p className="text-zinc-400 text-sm">
                    Climate control inside the car
                  </p>
                </div>
                <Switch
                  checked={form.airConditioning}
                  onCheckedChange={(v) =>
                    setForm({ ...form, airConditioning: v })
                  }
                  className="bg-[#C8A78E] data-[state=unchecked]:bg-zinc-600"
                />
              </div>
            </div>
          </SectionCard>

          {/* Pricing */}
          <SectionCard title="Pricing" className="max-w-xs">
            <FloatingInput
              label="Price per Day"
              name="pricePerDay"
              value={form.pricePerDay}
              onChange={handleChange}
              type="number"
            />
          </SectionCard>

          {/* Actions */}
          <div className="flex justify-end gap-4 mt-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-6 py-2 rounded-xl border border-zinc-600 text-zinc-400 hover:bg-zinc-700/30 transition font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-[#C8A78E] hover:bg-[#BFA77C] transition font-semibold text-zinc-900 shadow-lg hover:shadow-2xl"
            >
              Save Changes
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

// Reusable card wrapper for sections
function SectionCard({ title, children, className }) {
  return (
    <div
      className={`backdrop-blur-sm border border-zinc-200 rounded-2xl p-5 shadow-md hover:shadow-lg transition ${className}`}
    >
      <p className="text-[#C8A78E] font-semibold mb-4">{title}</p>
      {children}
    </div>
  );
}

function FloatingInput({ label, name, value, onChange, type = "text" }) {
  return (
    <div className="relative w-full">
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder=" "
        className="peer w-full bg-zinc-800/70 text-white rounded-xl px-4 pt-5 pb-2 outline-none focus:ring-1 focus:ring-[#C8A78E] transition shadow-inner"
      />
      <label className="absolute left-4 top-2 text-yellow-200 text-xs transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-zinc-500 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[#C8A78E] peer-focus:text-xs">
        {label}
      </label>
    </div>
  );
}

function FloatingSelect({ label, name, value, onChange, options }) {
  return (
    <div className="relative w-full">
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="
          peer w-full bg-zinc-800/70 text-white rounded-xl px-4 pt-5 pb-2 outline-none
          focus:ring-1 focus:ring-[#C8A78E] focus:border-[#FFD580] shadow-inner
          appearance-none cursor-pointer hover:bg-zinc-700/80 transition
        "
      >
        <option value="" disabled hidden>
          {label}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt.charAt(0) + opt.slice(1).toLowerCase()}
          </option>
        ))}
      </select>

      {/* Floating label */}
      <label className="
        absolute left-4 top-2 text-zinc-400 text-xs transition-all
        peer-focus:top-2 peer-focus:text-[#C8A78E] peer-focus:text-xs
        peer-valid:top-2 peer-valid:text-[#C8A78E] peer-valid:text-xs
      ">
        {label}
      </label>

      {/* Arrow icon */}
      <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-zinc-400">
        ▼
      </div>
    </div>
  );
}
