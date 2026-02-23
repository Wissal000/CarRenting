import { useState } from "react";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Label } from "../../components/ui/label";
import toast from "react-hot-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Switch } from "@/components/ui/switch";
import { createCar } from "@/services/api";

const CarCategoryValues = [
  "SEDAN",
  "SUV",
  "COMPACT",
  "HATCHBACK",
  "COUPE",
  "VAN",
  "LUXURY",
];

const FuelTypes = ["ESSENCE", "DIESEL"];
const Transmissions = ["MANUAL", "AUTOMATIC"];

const initialState = {
  brand: "",
  model: "",
  year: "",
  pricePerDay: "",
  category: "SEDAN",
  fuelType: "ESSENCE",
  transmission: "MANUAL",
  image: null,

  plateNumber: "",
  color: "",
  seats: "",
  mileage: "",
  airConditioning: true,
};

export default function CarForm() {
  const [formData, setFormData] = useState(initialState);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        if (value === null || value === "") return;

        // IMPORTANT FIXES
        if (typeof value === "boolean") {
          data.append(key, String(value));
        } else {
          data.append(key, value);
        }
      });

      await createCar(data);
      toast.success("Car added successfully");

      setFormData(initialState);
    } catch (err) {
      toast.error(err?.response?.data?.error || "Failed to add car");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 bg-beige-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#C8A78E]">Add new car</h1>
        <p className="text-sm text-white/70">
          Fill in the vehicle information for your fleet
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
        {/* LEFT SIDE */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-zinc-200 bg-beige-100 p-6 shadow-sm space-y-6">
            <p className="text-sm font-semibold text-[#C8A78E]">
              Car Information
            </p>

            {/* Brand & Model */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-[#C8A78E]">Brand</Label>
                <Input
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  placeholder="Toyota"
                  className="bg-beige-50 border-zinc-300 text-white"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-[#C8A78E]">Model</Label>
                <Input
                  name="model"
                  value={formData.model}
                  onChange={handleChange}
                  placeholder="Corolla"
                  className="bg-beige-50 border-zinc-300 text-white"
                />
              </div>
            </div>

            {/* Year & Price */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-[#C8A78E]">Year</Label>
                <Input
                  type="number"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  className="bg-beige-50 border-zinc-300 text-white"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-[#C8A78E]">Price per day (dh)</Label>
                <Input
                  type="number"
                  name="pricePerDay"
                  value={formData.pricePerDay}
                  onChange={handleChange}
                  className="bg-beige-50 border-zinc-300 text-white"
                />
              </div>
            </div>

            {/* Category, Fuel, Transmission */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <Label className="text-[#C8A78E]">Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(v) =>
                    setFormData((prev) => ({ ...prev, category: v }))
                  }
                >
                  <SelectTrigger className="bg-beige-50 border-[#D7BFAE] text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CarCategoryValues.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-[#C8A78E]">Fuel type</Label>
                <Select
                  value={formData.fuelType}
                  onValueChange={(v) =>
                    setFormData((prev) => ({ ...prev, fuelType: v }))
                  }
                >
                  <SelectTrigger className="bg-beige-50 border-[#D7BFAE] text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {FuelTypes.map((f) => (
                      <SelectItem key={f} value={f}>
                        {f}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-[#C8A78E]">Transmission</Label>
                <Select
                  value={formData.transmission}
                  onValueChange={(v) =>
                    setFormData((prev) => ({ ...prev, transmission: v }))
                  }
                >
                  <SelectTrigger className="bg-beige-50 border-[#D7BFAE] text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Transmissions.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Extra details */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-[#C8A78E]">Plate number</Label>
                <Input
                  name="plateNumber"
                  value={formData.plateNumber}
                  onChange={handleChange}
                  placeholder="12345-A-6"
                  className="bg-beige-50 border-zinc-300 text-white"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-[#C8A78E]">Color</Label>
                <Input
                  name="color"
                  value={formData.color}
                  onChange={handleChange}
                  placeholder="White"
                  className="bg-beige-50 border-zinc-300 text-white"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-[#C8A78E]">Seats</Label>
                <Input
                  type="number"
                  name="seats"
                  value={formData.seats}
                  onChange={handleChange}
                  className="bg-beige-50 border-zinc-300 text-white"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-[#C8A78E]">Mileage (km)</Label>
                <Input
                  type="number"
                  name="mileage"
                  value={formData.mileage}
                  onChange={handleChange}
                  className="bg-beige-50 border-zinc-300 text-white"
                />
              </div>
            </div>

            {/* Air conditioning switch */}
            <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-beige-50 px-4 py-3">
              <div className="leading-tight">
                <p className="text-sm font-medium text-[#4f453c]">
                  Air conditioning
                </p>
                <p className="text-[11px] text-[#9a8f83]">
                  Climate control inside the car
                </p>
              </div>
              <Switch
                checked={formData.airConditioning}
                onCheckedChange={(v) =>
                  setFormData((prev) => ({ ...prev, airConditioning: v }))
                }
                className="data-[state=checked]:bg-[#C8A78E] data-[state=unchecked]:bg-zinc-600"
              />
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-zinc-200 bg-beige-100 p-6 shadow-sm">
            <p className="mb-4 text-sm font-semibold text-[#C8A78E]">
              Car photo
            </p>

            <label
              htmlFor="car-image"
              className="relative flex h-60 cursor-pointer items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-beige-50 overflow-hidden hover:border-[#C8A78E] transition"
            >
              {formData.image ? (
                <img
                  src={URL.createObjectURL(formData.image)}
                  className="absolute inset-0 h-full w-full object-cover"
                  alt=""
                />
              ) : (
                <span className="text-sm text-zinc-500">
                  Click to upload image
                </span>
              )}

              <input
                id="car-image"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    image: e.target.files?.[0] || null,
                  }))
                }
              />
            </label>
          </div>

          <div className="flex flex-col gap-3">
            <Button
              type="button"
              className="bg-zinc-200 text-zinc-900 hover:bg-zinc-300"
              onClick={() => setFormData(initialState)}
            >
              Reset form
            </Button>

            <Button
              type="submit"
              className="bg-[#C8A78E] text-zinc-900 hover:bg-[#D1BFAF] h-11 rounded-xl font-semibold"
            >
              Create car
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
