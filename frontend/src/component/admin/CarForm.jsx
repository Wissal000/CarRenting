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

export default function CarForm() {
  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    year: "",
    pricePerDay: "",
    category: "SEDAN",
    fuelType: "ESSENCE",
    transmission: "MANUAL",
    image: null,
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        if (formData[key]) data.append(key, formData[key]);
      });

      await createCar(data);
      toast.success("Car added successfully!");

      setFormData({
        brand: "",
        model: "",
        year: "",
        pricePerDay: "",
        category: "SEDAN",
        fuelType: "ESSENCE",
        transmission: "MANUAL",
        image: null,
      });
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to add car");
    }
  };

  return (
  <div className="max-w-5xl mx-auto p-6 bg-beige-50 min-h-screen">
    {/* Header */}
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-[#C8A78E]">New Car</h1>
      <p className="text-sm text-white">Add a vehicle to your rental fleet</p>
    </div>

    <form onSubmit={handleSubmit} className="grid lg:grid-cols-5 gap-8">

      {/* LEFT – form */}
      <div className="lg:col-span-3 space-y-6">

        {/* Basic info */}
        <div className="rounded-2xl border border-zinc-200 bg-beige-100 p-5 shadow-sm">
          <p className="text-sm font-semibold text-[#C8A78E] mb-4">
            Basic information
          </p>

          <div className="grid md:grid-cols-2 gap-4">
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
        </div>

        {/* Details */}
        <div className="rounded-2xl border border-zinc-200 bg-beige-100 p-5 shadow-sm">
          <p className="text-sm font-semibold text-[#C8A78E] mb-4">
            Details
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-[#C8A78E]">Year</Label>
              <Input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleChange}
                className="bg-beige-50 border-zinc-300 text-white [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-[#C8A78E]">Price per day (dh)</Label>
              <Input
                type="number"
                name="pricePerDay"
                value={formData.pricePerDay}
                onChange={handleChange}
                className="bg-beige-50 border-zinc-300 text-white [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mt-4">
            {/* Category */}
            <div className="space-y-1.5">
              <Label className="text-[#C8A78E]">Category</Label>
              <Select
                value={formData.category}
                onValueChange={(v) =>
                  setFormData({ ...formData, category: v })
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

            {/* Fuel */}
            <div className="space-y-1.5">
              <Label className="text-[#C8A78E]">Fuel</Label>
              <Select
                value={formData.fuelType}
                onValueChange={(v) =>
                  setFormData({ ...formData, fuelType: v })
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

            {/* Transmission */}
            <div className="space-y-1.5">
              <Label className="text-[#C8A78E]">Transmission</Label>
              <Select
                value={formData.transmission}
                onValueChange={(v) =>
                  setFormData({ ...formData, transmission: v })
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
        </div>
      </div>

      {/* RIGHT – image + actions */}
      <div className="lg:col-span-2 space-y-6">

        <div className="rounded-2xl border border-zinc-200 bg-beige-100 p-5 shadow-sm">
          <p className="text-sm font-semibold text-[#C8A78E] mb-3">
            Car photo
          </p>

          <label
            htmlFor="car-image"
            className="relative flex h-56 cursor-pointer items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-beige-50 overflow-hidden hover:border-[#C8A78E] transition"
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
                setFormData({ ...formData, image: e.target.files[0] })
              }
            />
          </label>
        </div>

        <div className="flex gap-3">
          <Button
            type="button"
            className="flex-1 bg-zinc-200 text-zinc-900 hover:bg-zinc-300"
            onClick={() =>
              setFormData({
                brand: "",
                model: "",
                year: "",
                pricePerDay: "",
                category: "SEDAN",
                fuelType: "ESSENCE",
                transmission: "MANUAL",
                image: null,
              })
            }
          >
            Reset
          </Button>

          <Button
            type="submit"
            className="flex-1 bg-[#C8A78E] text-zinc-900 hover:bg-[#D1BFAF]"
          >
            Create car
          </Button>
        </div>
      </div>
    </form>
  </div>
);

}
