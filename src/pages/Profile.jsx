import { useState } from "react";
import { motion } from "motion/react";
import { FiUser, FiMail, FiShield, FiEdit3, FiLock, FiX } from "react-icons/fi";
import { toast } from "react-hot-toast";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { updateCurrentUser } from "../services/userService";

function Profile() {
  const { user, login } = useAuth();

  const [showEdit, setShowEdit] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.name || "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleOpenEdit = () => {
    setFormData({
      name: user?.name || "",
      password: "",
    });
    setShowEdit(true);
  };

  const handleCloseEdit = () => {
    setShowEdit(false);
    setFormData({
      name: user?.name || "",
      password: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Name is required");
      return;
    }

    if (formData.password && formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        name: formData.name,
      };

      if (formData.password.trim()) {
        payload.password = formData.password;
      }

      const data = await updateCurrentUser(payload);

      const updatedUser = {
        ...user,
        ...data.user,
        token: user?.token,
      };

      login(updatedUser);

      toast.success(data.message || "Profile updated successfully");
      setShowEdit(false);
      setFormData({
        name: updatedUser.name || "",
        password: "",
      });
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1020] text-white">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[-100px] top-[-80px] h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="absolute right-[-100px] top-[180px] h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute bottom-[-120px] left-1/3 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      <div className="relative z-10">
        <Navbar />

        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
          >
            <p className="mb-3 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-300">
              User Profile
            </p>

            <h1 className="text-3xl font-bold sm:text-5xl">
              My{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
                Profile
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              View and manage your account information from one place.
            </p>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl"
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-3xl font-bold text-white shadow-lg shadow-cyan-500/20">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </div>

                <h2 className="text-2xl font-bold text-white">
                  {user?.name || "Unknown User"}
                </h2>

                <p className="mt-2 capitalize text-cyan-300">
                  {user?.role || "learner"}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl lg:col-span-2"
            >
              <div className="mb-6 flex items-center justify-between gap-4">
                <h3 className="text-2xl font-bold text-white">
                  Account Information
                </h3>

                <button
                  onClick={handleOpenEdit}
                  className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20"
                >
                  Edit Profile
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/5 p-4">
                  <div className="flex items-center gap-3 text-slate-300">
                    <FiUser className="text-cyan-300" />
                    <span>Full Name</span>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-white">
                    {user?.name || "N/A"}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4">
                  <div className="flex items-center gap-3 text-slate-300">
                    <FiMail className="text-cyan-300" />
                    <span>Email Address</span>
                  </div>
                  <p className="mt-2 break-all text-lg font-semibold text-white">
                    {user?.email || "N/A"}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4">
                  <div className="flex items-center gap-3 text-slate-300">
                    <FiShield className="text-cyan-300" />
                    <span>Role</span>
                  </div>
                  <p className="mt-2 capitalize text-lg font-semibold text-white">
                    {user?.role || "learner"}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4">
                  <div className="flex items-center gap-3 text-slate-300">
                    <FiEdit3 className="text-cyan-300" />
                    <span>Status</span>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-white">
                    Active Account
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {showEdit && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, y: 35, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#111827]/90 p-6 shadow-2xl backdrop-blur-xl"
            >
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-2xl font-bold text-white">Edit Profile</h3>
                <button
                  onClick={handleCloseEdit}
                  className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/10"
                >
                  <FiX />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm text-slate-200">Full Name</label>
                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <FiUser className="text-cyan-300" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full bg-transparent text-white outline-none placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-slate-200">
                    New Password
                  </label>
                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <FiLock className="text-fuchsia-300" />
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Leave blank if you don't want to change it"
                      className="w-full bg-transparent text-white outline-none placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleCloseEdit}
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 font-semibold text-slate-200 hover:bg-white/10"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Updating..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;