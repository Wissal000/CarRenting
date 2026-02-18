import { useEffect, useState } from "react";
import {
  getCarsCount,
  getBookingsCount,
  getUsersCount,
  getCompletedRevenue,
} from "@/services/api";

export default function Dashboard() {
  const [totalCars, setTotalCars] = useState(0);
  const [totalBookings, setTotalBookings] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [revenue, setRevenue] = useState(0);

  useEffect(() => {
    const loadCounts = async () => {
      try {
        const [carsRes, bookingsRes, usersRes, revenueRes] = await Promise.all([
          getCarsCount(),
          getBookingsCount(),
          getUsersCount(),
          getCompletedRevenue(),
        ]);

        setTotalCars(carsRes.data.count);
        setTotalBookings(bookingsRes.data.count);
        setTotalUsers(usersRes.data.count);
        setRevenue(revenueRes.totalRevenue);
      } catch (err) {
        console.error(err);
      }
    };

    loadCounts();
  }, []);

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
      {/* Total Cars */}
      <div className="rounded-2xl bg-[#FFF8EE] border border-[#E6DDD2] p-5 flex flex-col shadow-md hover:shadow-lg transition">
        <div className="flex items-center justify-between">
          <span className="text-sm text-[#A68F7A] font-medium">Total Cars</span>
          <div className="bg-[#C8A78E]/20 text-[#6D3911] px-3 py-1 rounded-full text-xs font-semibold">
            Cars
          </div>
        </div>
        <span className="mt-4 text-2xl font-bold text-[#5C4430]">
          {totalCars}
        </span>
      </div>

      {/* Total Bookings */}
      <div className="rounded-2xl bg-[#FFF8EE] border border-[#E6DDD2] p-5 flex flex-col shadow-md hover:shadow-lg transition">
        <div className="flex items-center justify-between">
          <span className="text-sm text-[#A68F7A] font-medium">
            Total Bookings
          </span>
          <div className="bg-[#FFD580]/20 text-[#C87A00] px-3 py-1 rounded-full text-xs font-semibold">
            Bookings
          </div>
        </div>
        <span className="mt-4 text-2xl font-bold text-[#5C4430]">
          {totalBookings}
        </span>
      </div>

      {/* Revenue */}
      <div className="rounded-2xl bg-[#FFF8EE] border border-[#E6DDD2] p-5 flex flex-col shadow-md hover:shadow-lg transition">
        <div className="flex items-center justify-between">
          <span className="text-sm text-[#A68F7A] font-medium">Revenue</span>
          <div className="bg-[#FFD580]/20 text-[#C87A00] px-3 py-1 rounded-full text-xs font-semibold">
            dh
          </div>
        </div>
        <span className="mt-4 text-2xl font-bold text-[#5C4430]">
          {revenue}
        </span>
      </div>

      {/* Active Users */}
      <div className="rounded-2xl bg-[#FFF8EE] border border-[#E6DDD2] p-5 flex flex-col shadow-md hover:shadow-lg transition">
        <div className="flex items-center justify-between">
          <span className="text-sm text-[#A68F7A] font-medium">
            Active Users
          </span>
          <div className="bg-[#C8A78E]/20 text-[#6D3911] px-3 py-1 rounded-full text-xs font-semibold">
            Users
          </div>
        </div>
        <span className="mt-4 text-2xl font-bold text-[#5C4430]">
          {totalUsers}
        </span>
      </div>
    </div>
  );
}
