import { useEffect, useState } from "react";
import {
  getCarsCount,
  getBookingsCount,
  getUsersCount,
} from "@/services/api";

export default function Dashboard() {
  const [totalCars, setTotalCars] = useState(0);
  const [totalBookings, setTotalBookings] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);

useEffect(() => {
    const loadCounts = async () => {
      try {
        const [carsRes, bookingsRes, usersRes] = await Promise.all([
          getCarsCount(),
          getBookingsCount(),
          getUsersCount(),
        ]);

        setTotalCars(carsRes.data.count);
        setTotalBookings(bookingsRes.data.count);
        setTotalUsers(usersRes.data.count);
      } catch (err) {
        console.error(err);
      }
    };

    loadCounts();
  }, []);

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
      <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-5 flex flex-col">
        <span className="text-zinc-400 text-sm">Total Cars</span>
        <span className="text-white text-2xl font-semibold">{totalCars}</span>
      </div>

      <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-5 flex flex-col">
        <span className="text-zinc-400 text-sm">Total Bookings</span>
        <span className="text-white text-2xl font-semibold">
          {totalBookings}
        </span>
      </div>

      <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-5 flex flex-col">
        <span className="text-zinc-400 text-sm">Revenue This Month</span>
        <span className="text-white text-2xl font-semibold">8,420 dh</span>
      </div>

      <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-5 flex flex-col">
        <span className="text-zinc-400 text-sm">Active Users</span>
        <span className="text-white text-2xl font-semibold">{totalUsers}</span>
      </div>
    </div>
  );
}
