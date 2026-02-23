import { useEffect, useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

import {
  getAllCars,
  getAllMaintenance,
  createMaintenance,
  deleteMaintenance,
  updateMaintenance,
} from "@/services/api";

export default function Maintenance() {
  const [cars, setCars] = useState([]);
  const [list, setList] = useState([]);

  const [carId, setCarId] = useState("");
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [cost, setCost] = useState("");
  const [date, setDate] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const loadData = async () => {
    const [carsRes, maintenanceRes] = await Promise.all([
      getAllCars(),
      getAllMaintenance(),
    ]);

    setCars(carsRes);
    setList(maintenanceRes);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      carId,
      title,
      note,
      cost: cost ? Number(cost) : null,
      date,
    };

    if (editingId) {
      await updateMaintenance(editingId, payload);
    } else {
      await createMaintenance(payload);
    }

    setCarId("");
    setTitle("");
    setNote("");
    setCost("");
    setDate("");
    setEditingId(null);

    loadData();
  };

  const handleDelete = async (id) => {
    await deleteMaintenance(id);
    loadData();
  };

  return (
    <div className="p-6 space-y-8 min-h-screen text-white">
      {/* Page header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-[#FFD580]">
          Maintenance Management
        </h1>
        <p className="text-white/70">
          Track and manage vehicle maintenance easily
        </p>
      </div>

      {/* Form card */}
      <div className="bg-[#2f220b]/60 rounded-2xl p-6 ring-1 ring-[#FFD580]/20 shadow-xl">
        <h2 className="text-lg font-semibold text-[#FFD580] mb-4">
          {editingId ? "Update maintenance" : "Add new maintenance"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {/* Car */}
          <div className="flex flex-col gap-1">
            <label className="text-xs text-white/60">Car</label>
            <div className="relative">
              <select
                value={carId}
                onChange={(e) => setCarId(e.target.value)}
                className="
        appearance-none w-full h-11 rounded-xl bg-[#3a2b0d] px-4 pr-10 text-sm text-white
        focus:outline-none focus:ring-2 focus:ring-[#FFD580] focus:ring-offset-1
        hover:bg-[#4a3615] transition
      "
              >
                <option value="">Select a car</option>
                {cars.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.brand} {c.model} ({c.plateNumber})
                  </option>
                ))}
              </select>

              {/* Custom arrow */}
              <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                <svg
                  className="h-4 w-4 text-[#FFD580]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="flex flex-col gap-1">
            <label className="text-xs text-white/60">Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Oil change, brakes, ..."
              className="h-11 rounded-xl bg-[#3a2b0d] px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFD580]"
            />
          </div>

          {/* Date */}
          <div className="flex flex-col gap-1">
            <label className="text-xs text-white/60">Date</label>

            <Popover>
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  className="h-11 justify-start rounded-xl bg-[#715318] px-3 text-sm text-white hover:bg-[#3a2b0d]"
                >
                  <CalendarIcon className="mr-2 h-4 w-4 text-[#FFD580]" />
                  {date ? format(new Date(date), "PPP") : "Choose date"}
                </Button>
              </PopoverTrigger>

              <PopoverContent
                align="start"
                className="p-0 rounded-xl border border-[#FFD580]/40 bg-[#4b3305]"
              >
                <Calendar
                  mode="single"
                  selected={date ? new Date(date) : undefined}
                  onSelect={(d) => {
                    if (!d) return;
                    setDate(d.toISOString().split("T")[0]);
                  }}
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Cost */}
          <div className="flex flex-col gap-1">
            <label className="text-xs text-white/60">Cost (dh)</label>
            <input
              type="number"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              placeholder="0"
              className="h-11 rounded-xl bg-[#3a2b0d] px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFD580] "
            />
          </div>

          {/* Note */}
          <div className="md:col-span-2 lg:col-span-3 flex flex-col gap-1">
            <label className="text-xs text-white/60">Note</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              placeholder="Optional note"
              className="rounded-xl bg-[#3a2b0d] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFD580]"
            />
          </div>

          {/* Submit */}
          <div className="flex items-end">
            <button
              type="submit"
              className="h-10 w-50 rounded-xl bg-[#dfb259] text-[#2c1f0d] font-medium shadow-sm hover:bg-[#FFC85C] transition-colors"
            >
              {editingId ? "Save Changes" : "Add Maintenance"}
            </button>
          </div>
        </form>
      </div>

      {/* Table */}
      <div className="bg-[#2f220b]/80 rounded-2xl ring-1 ring-[#FFD580]/20 shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#FFD580]/10">
          <h2 className="font-semibold text-[#FFD580]">Maintenance history</h2>
          <span className="text-sm text-white/60">{list.length} records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#3a2b0d]/70 text-white/60 text-xs uppercase">
              <tr>
                <th className="px-5 py-3 text-left">Car</th>
                <th className="px-5 py-3 text-left">Title</th>
                <th className="px-5 py-3 text-left">Date</th>
                <th className="px-5 py-3 text-left">Cost</th>
                <th className="px-5 py-3 text-left">Note</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#FFD580]/10">
              {list.map((m) => (
                <tr key={m.id} className="hover:bg-[#FFD580]/5 transition">
                  <td className="px-5 py-4 text-[#FFD580] font-medium">
                    {m.car?.brand} {m.car?.model}
                  </td>

                  <td className="px-5 py-4">{m.title}</td>

                  <td className="px-5 py-4">
                    {new Date(m.date).toLocaleDateString()}
                  </td>

                  <td className="px-5 py-4">{m.cost ? `${m.cost} dh` : "—"}</td>

                  <td className="px-5 py-4 max-w-xs">
                    <span className="block truncate text-white/70">
                      {m.note || "No note"}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <div className="inline-flex gap-2">
                      <button
                        onClick={() => {
                          setEditingId(m.id);
                          setCarId(m.carId);
                          setTitle(m.title);
                          setNote(m.note || "");
                          setCost(m.cost ?? "");
                          setDate(m.date?.split("T")[0]);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="h-8 w-8 rounded-full flex items-center justify-center text-[#FFD580] hover:bg-[#FFD580]/20"
                      >
                        <FiEdit2 size={14} />
                      </button>

                      <button
                        onClick={() => handleDelete(m.id)}
                        className="h-8 w-8 rounded-full flex items-center justify-center text-red-400 hover:bg-red-400/20"
                      >
                        <FiTrash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {list.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-14 text-center text-white/60">
                    No maintenance records yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
