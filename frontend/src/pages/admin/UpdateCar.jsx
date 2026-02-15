import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { getCarById, updateCar } from "@/services/api";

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

      Object.keys(form).forEach((key) => {
        formData.append(key, form[key]);
      });

      if (imageFile) {
        formData.append("image", imageFile);
      }

      await updateCar(id, formData);
      toast.success("Car updated successfully");
      navigate("/admin/cars");
    } catch {
      toast.error("Update failed");
    }
  };

  if (loading) return <p className="text-gray-400">Loading...</p>;

  return (
    <div className="max-w-6xl mx-auto mt-10 px-4">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-[#FFD580]">Update Car</h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid lg:grid-cols-5 gap-8 bg-[#3f3e3b] border border-[#D6C4A9] rounded-3xl p-8 shadow-xl"
      >
        {/* Image panel */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-[#A28F81] p-4 h-full flex flex-col">
            <p className="text-[#FFD580] font-semibold mb-3">Car image</p>

            <div className="flex-1 flex items-center justify-center rounded-xl border border-dashed border-[#A28F81] overflow-hidden bg-[#A28F81]/20">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Car preview"
                  className="w-full h-full object-contain"
                />
              ) : (
                <span className="text-[#F5E9D4] text-sm">
                  No image selected
                </span>
              )}
            </div>

            <label className="mt-4">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />

              <div className="w-full py-2 text-center rounded-lg bg-[#623719] text-[#F5E9D4] hover:bg-[#bb967a] transition font-medium cursor-pointer">
                {imagePreview ? "Change image" : "Upload image"}
              </div>
            </label>
          </div>
        </div>

        {/* Form content */}
        <div className="lg:col-span-3 space-y-8">
          {/* General */}
          <div>
            <p className="text-[#FFD580] font-semibold mb-4">
              General information
            </p>

            <div className="grid md:grid-cols-2 gap-5">
              <ModernInput
                label="Brand"
                name="brand"
                value={form.brand}
                onChange={handleChange}
              />
              <ModernInput
                label="Model"
                name="model"
                value={form.model}
                onChange={handleChange}
              />
              <ModernInput
                label="Year"
                name="year"
                type="number"
                value={form.year}
                onChange={handleChange}
              />
              <ModernInput
                label="Category"
                name="category"
                value={form.category}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Specs */}
          <div>
            <p className="text-[#FFD580] font-semibold mb-4">Specifications</p>

            <div className="grid md:grid-cols-2 gap-5">
              <ModernInput
                label="Fuel type"
                name="fuelType"
                value={form.fuelType}
                onChange={handleChange}
              />
              <ModernInput
                label="Transmission"
                name="transmission"
                value={form.transmission}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Pricing */}
          <div>
            <p className="text-[#FFD580] font-semibold mb-4">Pricing</p>

            <div className="max-w-xs">
              <ModernInput
                label="Price per day"
                name="pricePerDay"
                type="number"
                value={form.pricePerDay}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-6 border-t border-[#A28F81]">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-5 py-2 rounded-lg border border-[#D6C4A9] text-[#D6C4A9] hover:bg-[#D6C4A9]/10 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2 rounded-lg bg-[#C8A78E] text-[#3C2F2F] hover:bg-[#BFA77C] transition font-semibold"
            >
              Save changes
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

function ModernInput({ label, name, value, onChange, type = "text" }) {
  return (
    <div className="flex items-center gap-3 rounded-full bg-[#D6C4A9] px-2 py-1.5 shadow-sm">
      {/* label chip */}
      <span className="shrink-0 rounded-full bg-[#623719] px-3 py-1 text-xs font-semibold text-[#F5E9D4]">
        {label}
      </span>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="
          w-full
          bg-transparent
          text-[#3C2F2F]
          outline-none
          placeholder-[#A28F81]
          text-sm
          py-1
          [&::-webkit-inner-spin-button]:appearance-none
          [&::-webkit-outer-spin-button]:appearance-none
          [&::-moz-appearance]:textfield
        "
      />
    </div>
  );
}
