import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaClipboardCheck, FaCar, FaShieldAlt } from "react-icons/fa";

export default function Home() {
  const featureVariants = {
    hover: { scale: 1.05, y: -5 },
    initial: { scale: 1, y: 0 },
  };

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center bg-[#F7F3EE] text-zinc-900 overflow-hidden">
      {/* Floating Car Backgrounds */}
      <motion.img
        src="car_silhouette.png"
        alt="Car background"
        className="absolute w-[250px] opacity-10 pointer-events-none top-[5%] left-[10%] sepia-[0.3]"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity, repeatType: "loop" }}
      />

      <motion.img
        src="car_silhouette.png"
        alt="Car background"
        className="absolute w-[300px] opacity-10 pointer-events-none bottom-[5%] right-[5%] rotate-[-10deg] sepia-[0.3]"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity, repeatType: "loop" }}
      />

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center px-6"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#D7BFAE] via-[#C8A78E] to-[#BFA089]">
          WissoRenting
        </h1>

        <p className="text-zinc-700 mb-10 text-lg md:text-xl">
          Rent cars quickly, manage bookings easily, and drive your dreams.
        </p>

        {/* Get Started Button */}
        <div className="flex justify-center">
          <Link
            to="/auth"
            className="px-8 py-3 rounded-full font-semibold bg-[#D7BFAE] text-zinc-900 shadow-sm hover:bg-[#C8A78E] transition"
          >
            Get Started
          </Link>
        </div>
      </motion.div>

      {/* Features Section */}
      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-10 px-6 max-w-6xl">
        <motion.div
          variants={featureVariants}
          initial="initial"
          whileHover="hover"
          className="flex flex-col items-center p-8 rounded-3xl bg-[#F5EEE3] border border-[#E6DDD2] shadow-sm hover:shadow-md transition-all"
        >
          <FaClipboardCheck className="w-12 h-12 text-[#C8A78E] mb-4" />
          <h3 className="text-2xl font-semibold mb-2 text-zinc-900">
            Easy Booking
          </h3>
          <p className="text-zinc-700 text-center">
            Reserve your car in seconds with a smooth, intuitive process.
          </p>
        </motion.div>

        <motion.div
          variants={featureVariants}
          initial="initial"
          whileHover="hover"
          className="flex flex-col items-center p-8 rounded-3xl bg-[#F5EEE3] border border-[#E6DDD2] shadow-sm hover:shadow-md transition-all"
        >
          <FaCar className="w-12 h-12 text-[#BFA089] mb-4" />
          <h3 className="text-2xl font-semibold mb-2 text-zinc-900">
            Variety of Cars
          </h3>
          <p className="text-zinc-700 text-center">
            Pick from a wide range of cars to fit your style and needs.
          </p>
        </motion.div>

        <motion.div
          variants={featureVariants}
          initial="initial"
          whileHover="hover"
          className="flex flex-col items-center p-8 rounded-3xl bg-[#F5EEE3] border border-[#E6DDD2] shadow-sm hover:shadow-md transition-all"
        >
          <FaShieldAlt className="w-12 h-12 text-[#D7BFAE] mb-4" />
          <h3 className="text-2xl font-semibold mb-2 text-zinc-900">
            Secure Payments
          </h3>
          <p className="text-zinc-700 text-center">
            Fast, reliable, and fully secure payment options.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
