import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaCarSide,
  FaKey,
  FaUser,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { loginUser, registerUser } from "@/services/api";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (isLogin) {
        const res = await loginUser({
          identifier: formData.username || formData.email,
          password: formData.password,
        });

        localStorage.setItem("token", res.token);
        localStorage.setItem("username", res.username);
        navigate("/customer");
      } else {
        await registerUser(formData);
        setIsLogin(true);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[#F6EFE7]">
      {/* LEFT – branding side */}
      <div className="hidden lg:flex flex-col justify-between p-16 bg-[#EFE4D9] relative overflow-hidden">
        <div className="absolute -right-32 top-24 h-[420px] w-[420px] rounded-full bg-[#E1CCB8] opacity-60" />

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 max-w-md"
        >
          <div className="flex items-center gap-3 mb-10">
            <div className="h-12 w-12 rounded-md bg-[#D7BFAE] flex items-center justify-center">
              <FaCarSide className="text-zinc-800 text-lg" />
            </div>
            <span className="text-lg font-semibold text-zinc-800">
              WissoRenting
            </span>
          </div>

          <h1 className="text-4xl font-semibold leading-tight text-zinc-800 mb-6">
            Simple car rental
            <br />
            for everyday mobility
          </h1>

          <p className="text-zinc-600 text-base leading-relaxed">
            Manage your bookings, discover new cars, and handle your rentals in
            one modern platform.
          </p>
        </motion.div>

        <p className="text-sm text-zinc-500 relative z-10">
          © {new Date().getFullYear()} WissoRenting
        </p>
      </div>

      {/* RIGHT – form side */}
      <div className="flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <h2 className="text-2xl font-semibold text-zinc-800 mb-2">
            {isLogin ? "Sign in" : "Create account"}
          </h2>

          <p className="text-sm text-zinc-500 mb-8">
            {isLogin
              ? "Enter your credentials to continue"
              : "Create an account to start renting"}
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username field only for registration */}
            {!isLogin && (
              <div>
                <label className="block text-sm text-zinc-600 mb-1">
                  Username
                </label>
                <div className="relative">
                  <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#B89A83]" />
                  <input
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full h-11 pl-10 pr-3 bg-transparent border-b border-[#D7BFAE] focus:outline-none focus:border-zinc-800 text-sm"
                    placeholder="Choose a username"
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-sm text-zinc-600 mb-1">Email</label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-[#B89A83]" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full h-11 pl-10 pr-3 bg-transparent border-b border-[#D7BFAE] focus:outline-none focus:border-zinc-800 text-sm"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm text-zinc-600 mb-1">
                Password
              </label>
              <div className="relative">
                <FaKey className="absolute left-3 top-1/2 -translate-y-1/2 text-[#B89A83]" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full h-11 pl-10 pr-10 bg-transparent border-b border-[#D7BFAE] focus:outline-none focus:border-zinc-800 text-sm"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#B89A83]"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && <p className="text-sm text-red-500">{error}</p>}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="
                w-full h-11 mt-2
                bg-[#D7BFAE]
                text-zinc-900
                font-medium
                hover:bg-[#C8A78E]
                transition
                disabled:opacity-60
              "
            >
              {loading
                ? isLogin
                  ? "Signing in..."
                  : "Creating account..."
                : isLogin
                  ? "Sign in"
                  : "Create account"}
            </button>
          </form>

          {/* Switch between login/register */}
          <div className="mt-8 text-sm text-zinc-600">
            {isLogin ? "No account?" : "Already have an account?"}{" "}
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-[#B89A83] font-medium hover:underline"
            >
              {isLogin ? "Create one" : "Sign in"}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
