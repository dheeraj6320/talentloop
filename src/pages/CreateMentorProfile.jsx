import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import {
  FiUser,
  FiMapPin,
  FiClock,
  FiBriefcase,
  FiDollarSign,
  FiFileText,
} from "react-icons/fi";
import { toast } from "react-hot-toast";
import Navbar from "../components/Navbar";
import { createMentorProfile } from "../services/mentorService";
import { useAuth } from "../context/AuthContext";

function CreateMentorProfile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    expertise: "",
    experience: "",
    bio: "",
    hourlyRate: "",
    availability: "",
    location: "",
  });

  if (user?.role !== "mentor") {
    return (
      <div className="min-h-screen bg-[#0b1020] text-white">
        <Navbar />
        <div className="flex h-[80vh] items-center justify-center px-4">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl">
            <h2 className="text-2xl font-bold">Access Restricted</h2>
            <p className="mt-3 text-slate-400">
              Only mentors can create mentor profiles.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.expertise ||
      !formData.experience ||
      !formData.bio ||
      !formData.hourlyRate ||
      !formData.availability ||
      !formData.location
    ) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        ...formData,
        expertise: formData.expertise
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        hourlyRate: Number(formData.hourlyRate),
      };

      const data = await createMentorProfile(payload);

      toast.success(data.message || "Mentor profile created successfully");
      navigate("/mentors");
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to create mentor profile"
      );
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

        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
          >
            <p className="mb-3 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-300">
              Mentor Setup
            </p>

            <h1 className="text-3xl font-bold sm:text-5xl">
              Create Your{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
                Mentor Profile
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              Add your expertise, experience, availability, and pricing to
              become visible in the mentors section.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
          >
            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <label className="text-sm text-slate-200">
                  Expertise (comma separated)
                </label>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <FiUser className="text-cyan-300" />
                  <input
                    type="text"
                    name="expertise"
                    value={formData.expertise}
                    onChange={handleChange}
                    placeholder="React, Node.js, MongoDB"
                    className="w-full bg-transparent text-white outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-slate-200">Experience</label>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <FiBriefcase className="text-cyan-300" />
                  <input
                    type="text"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    placeholder="2 years"
                    className="w-full bg-transparent text-white outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-slate-200">Hourly Rate</label>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <FiDollarSign className="text-cyan-300" />
                  <input
                    type="number"
                    name="hourlyRate"
                    value={formData.hourlyRate}
                    onChange={handleChange}
                    placeholder="500"
                    className="w-full bg-transparent text-white outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-slate-200">Availability</label>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <FiClock className="text-cyan-300" />
                  <input
                    type="text"
                    name="availability"
                    value={formData.availability}
                    onChange={handleChange}
                    placeholder="Evening / Weekend"
                    className="w-full bg-transparent text-white outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-slate-200">Location</label>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <FiMapPin className="text-cyan-300" />
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Delhi"
                    className="w-full bg-transparent text-white outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <label className="text-sm text-slate-200">Bio</label>
                <div className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <FiFileText className="mt-1 text-cyan-300" />
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    rows="5"
                    placeholder="Tell learners about your teaching style and experience"
                    className="w-full resize-none bg-transparent text-white outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Creating Profile..." : "Create Mentor Profile"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default CreateMentorProfile;