import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { FiUser, FiMail, FiLock } from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi";
import { toast } from "react-hot-toast";
import api from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "learner",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      toast.error("Please fill all fields");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      await api.post("/api/auth/register", formData);

      toast.success("Registration successful. Please login.");
      navigate("/login");
    } catch (error) {
      console.log("REGISTER ERROR:", error);
      console.log("REGISTER ERROR RESPONSE:", error?.response);
      console.log("REGISTER ERROR DATA:", error?.response?.data);

      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Registration failed";

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b1020] text-white">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute left-[-120px] top-[-100px] h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute bottom-[-120px] right-[-80px] h-80 w-80 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 grid min-h-screen lg:grid-cols-2">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="hidden flex-col justify-between p-10 lg:flex"
        >
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-cyan-300 backdrop-blur-md">
              <HiOutlineSparkles className="text-lg" />
              TalentLoop
            </div>

            <h1 className="max-w-xl text-5xl font-bold leading-tight">
              Start your{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
                learning journey
              </span>{" "}
              today
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-slate-300">
              Join learners and mentors, explore courses, and build your skills
              with a modern learning platform.
            </p>
          </div>

          <div className="grid max-w-xl grid-cols-3 gap-4">
            {["Fast Signup", "Mentor Access", "Track Progress"].map(
              (item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.15 }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md"
                >
                  <p className="text-sm font-medium text-slate-200">{item}</p>
                </motion.div>
              )
            )}
          </div>
        </motion.div>

        {/* RIGHT SIDE FORM */}
        <div className="flex items-center justify-center p-5 sm:p-8">
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
          >
            <div className="mb-8">
              <p className="mb-2 text-sm text-cyan-300">Create account</p>
              <h2 className="text-3xl font-bold">Join TalentLoop</h2>
              <p className="mt-2 text-sm text-slate-300">
                Create your account and start learning.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-sm text-slate-200">Full Name</label>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <FiUser className="text-cyan-300" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    className="autofill-fix w-full bg-transparent text-white outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm text-slate-200">Email</label>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <FiMail className="text-cyan-300" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    className="autofill-fix w-full bg-transparent text-white outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label className="text-sm text-slate-200">Password</label>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <FiLock className="text-fuchsia-300" />
                  <input
                    type="password"
                    name="password"
                    placeholder="Create password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    className="autofill-fix w-full bg-transparent text-white outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Role (NO ADMIN NOW) */}
              <div className="space-y-2">
                <label className="text-sm text-slate-200">Role</label>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full appearance-none bg-transparent text-white outline-none"
                  >
                    <option value="learner" className="bg-[#111827]">
                      Learner
                    </option>
                    <option value="mentor" className="bg-[#111827]">
                      Mentor
                    </option>
                  </select>
                </div>
              </div>

              {/* Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 font-semibold text-white shadow-lg"
              >
                {loading ? "Creating..." : "Register"}
              </motion.button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-300">
              Already have an account?{" "}
              <Link to="/login" className="text-cyan-300 font-semibold">
                Login
              </Link>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Register;