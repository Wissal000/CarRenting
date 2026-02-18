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

import {
  getAllCars,
  getAllMaintenance,
  createMaintenance,
  deleteMaintenance,
} from "@/services/api";

export default function Maintenance() {
  const [cars, setCars] = useState([]);
  const [list, setList] = useState([]);

  const [carId, setCarId] = useState("");
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [cost, setCost] = useState("");
  const [date, setDate] = useState("");

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const loadData = async () => {
    const [carsRes, maintenanceRes] = await Promise.all([
      getAllCars(),
      getAllMaintenance(),
    ]);

    setCars(carsRes);
    setList(maintenanceRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createMaintenance({
      carId,
      title,
      note,
      cost: cost ? Number(cost) : null,
      date,
    });

    setCarId("");
    setTitle("");
    setNote("");
    setCost("");
    setDate("");

    loadData();
  };

  const handleDelete = async (id) => {
    await deleteMaintenance(id);
    loadData();
  };

  return (
    <div className="p-6 space-y-10 min-h-screen text-white">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-wide text-[#FFD580]">
            Maintenance
          </h1>
          <p className="text-yellow-100 mt-1">
            Easily manage your vehicles' maintenance records
          </p>
        </div>
      </div>

      {/* Add Maintenance Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-[#3a2b0d]/80 backdrop-blur-xl rounded-2xl p-4 flex flex-col lg:flex-row gap-3 shadow-lg ring-1 ring-[#FFD580]/30"
      >
        {/* Car */}
        <div className="relative flex-1">
          <button
            type="button"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="w-full h-11 rounded-xl bg-[#795a1b]/60 px-4 text-sm text-white flex items-center justify-between hover:bg-[#a37a3c]/30 transition"
          >
            <span className="truncate">
              {carId
                ? cars.find((c) => c.id === carId)?.brand +
                  " " +
                  cars.find((c) => c.id === carId)?.model
                : "Choose car"}
            </span>
            <span className="text-xs">▼</span>
          </button>

          {dropdownOpen && (
            <div className="absolute z-30 mt-2 w-full rounded-xl bg-[#2f220b] shadow-xl max-h-56 overflow-y-auto">
              {cars.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setCarId(c.id);
                    setDropdownOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-white hover:bg-[#FFD580]/20 transition"
                >
                  {c.brand} {c.model}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Title */}
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Maintenance title"
          className="h-11 flex-1 rounded-xl bg-[#795a1b]/60 px-4 text-sm text-white placeholder-white
               focus:outline-none focus:ring-2 focus:ring-[#FFD580]"
        />

        {/* Date */}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              className="h-11 flex-1 justify-start rounded-xl bg-[#795a1b]/60 px-4 text-sm text-white
                   hover:bg-[#a37a3c]/30 focus-visible:ring-2 focus-visible:ring-[#FFD580]"
            >
              <CalendarIcon className="mr-2 h-4 w-4 text-[#FFD580]" />
              {date ? format(new Date(date), "PPP") : "Pick date"}
            </Button>
          </PopoverTrigger>

          <PopoverContent
            align="start"
            className="p-0 rounded-xl border border-[#FFD580]/30 bg-[#67512a]"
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

        {/* Cost */}
        <input
          type="number"
          value={cost}
          onChange={(e) => setCost(e.target.value)}
          placeholder="Cost"
          className="h-11 w-28 rounded-xl bg-[#795a1b]/60 px-3 text-sm text-white placeholder-white
               focus:outline-none focus:ring-2 focus:ring-[#FFD580] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield"
        />

        {/* Submit */}
        <button
          type="submit"
          className=" h-11 px-6 rounded-xl bg-gradient-to-r from-[#FFD580] to-[#FFC85C] text-[#2c1f0d] font-semibold shadow-sm transition-all duration-200 hover:-translate-y-[1px] hover:shadow-md active:translate-y-0 focus:outline-none
              focus-visible:ring-2
            focus-visible:ring-[#FFD580]
              focus-visible:ring-offset-2
            focus-visible:ring-offset-[#3a2b0d]"
        >
          Add maintenance
        </button>
      </form>

      {/* Notes field below bar */}
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Optional note…"
        rows={2}
        className="mt-3 w-full rounded-xl bg-[#795a1b]/60 px-4 py-3 text-sm text-white placeholder-white/60
             focus:outline-none focus:ring-2 focus:ring-[#FFD580]"
      />

      {/* Maintenance list – modern table */}
      <div className="rounded-2xl bg-[#2f220b]/80 ring-1 ring-[#FFD580]/20 shadow-lg overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#FFD580]/10">
          <h2 className="text-base font-semibold text-[#FFD580]">
            Maintenance history
          </h2>
          <span className="text-sm text-white/70">{list.length} records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-white/90">
            <thead className="bg-[#3a2b0d]/60 sticky top-0 z-10">
              <tr className="text-left text-xs uppercase tracking-wide text-white/60">
                <th className="px-5 py-3">Car</th>
                <th className="px-5 py-3">Title</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Cost</th>
                <th className="px-5 py-3">Note</th>
                <th className="px-5 py-3 text-right"></th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#FFD580]/10">
              {list.map((m) => (
                <tr
                  key={m.id}
                  className="group hover:bg-[#FFD580]/5 transition"
                >
                  {/* Car */}
                  <td className="px-5 py-4 font-medium text-[#FFD580]">
                    {m.car?.brand} {m.car?.model}
                  </td>

                  {/* Title */}
                  <td className="px-5 py-4">{m.title}</td>

                  {/* Date */}
                  <td className="px-5 py-4">
                    <span className="inline-flex rounded-full bg-[#FFD580]/20 px-3 py-1 text-xs text-[#2c1f0d] font-semibold">
                      {new Date(m.date).toLocaleDateString()}
                    </span>
                  </td>

                  {/* Cost */}
                  <td className="px-5 py-4">
                    {m.cost ? (
                      <span className="inline-flex rounded-full bg-[#FFC85C]/20 px-3 py-1 text-xs text-[#2c1f0d] font-semibold">
                        {m.cost} dh
                      </span>
                    ) : (
                      <span className="text-white/40">—</span>
                    )}
                  </td>

                  {/* Note */}
                  <td className="px-5 py-4 max-w-xs">
                    {m.note ? (
                      <p title={m.note} className="text-white/70 line-clamp-2">
                        {m.note}
                      </p>
                    ) : (
                      <span className="text-white/40">No note</span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => handleDelete(m.id)}
                      className="opacity-0 group-hover:opacity-100 transition
                           text-xs text-red-400 hover:text-red-300"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {list.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-16 text-center text-white/60"
                  >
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
