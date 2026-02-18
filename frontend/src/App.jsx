import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Admin Pages
import Dashboard from "@/pages/admin/Dashboard";
import Cars from "@/pages/admin/Cars";
import AddCar from "@/pages/admin/AddCar";
import AdminBookings from "@/pages/admin/AllBookings";
import UpdateCar from "@/pages/admin/UpdateCar";
import Maintenance from "@/pages/admin/Maintenance";
// Customer Pages
import Home from "@/pages/home/home";
import CustomerDashboard from "@/pages/customer/BrowseCars";
import Bookings from "@/pages/customer/Bookings";
import Favourite from "@/pages/customer/Favorites";
//component
import Auth from "@/component/home/auth";
// Layouts
import CustomerLayout from "./layouts/CustomerLayout";
import AdminLayout from "@/layouts/AdminLayout";
function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#F6EFE7", 
            color: "#5C4430", 
            border: "1px solid #D7BFAE", 
            borderRadius: "12px",
            padding: "12px 16px",
            fontSize: "14px",
            fontWeight: 500,
            boxShadow: "0 4px 12px rgba(92, 68, 48, 0.2)",
            transition: "transform 0.2s ease, opacity 0.2s ease",
          },
          success: {
            iconTheme: {
              primary: "#5C4430", 
              secondary: "#F6EFE7", 
            },
          },
          error: {
            iconTheme: {
              primary: "#C85D5D", 
              secondary: "#F6EFE7",
            },
          },
          warning: {
            iconTheme: {
              primary: "#D7BFAE", 
              secondary: "#F6EFE7",
            },
          },
          info: {
            iconTheme: {
              primary: "#A98A5C", 
              secondary: "#F6EFE7",
            },
          },
        }}
      />

      <Routes>
        {/* Admin routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="cars" element={<Cars />} />
          <Route path="cars/new" element={<AddCar />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="cars/update/:id" element={<UpdateCar />} />
          <Route path="maintenance" element={<Maintenance />} />
        </Route>

        {/* Auth routes */}
        <Route>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
        </Route>

        {/* Customer routes */}
        <Route path="/customer" element={<CustomerLayout />}>
          <Route index element={<CustomerDashboard />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="favourite" element={<Favourite />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
