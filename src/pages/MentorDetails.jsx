import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiUsers,
  FiMapPin,
  FiClock,
  FiStar,
  FiBriefcase,
  FiMail,
} from "react-icons/fi";
import { toast } from "react-hot-toast";
import Navbar from "../components/Navbar";
import { getSingleMentor } from "../services/mentorService";

function MentorDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [mentor, setMentor] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchMentor = async () => {
    try {
      setLoading(true);
      const data = await getSingleMentor(id);
      setMentor(data.mentor);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch mentor");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMentor();
  }, [id]);

  return (
    <div className="min-h-screen bg-[#0b1020] text-white">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[-100px] top-[-80px] h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="absolute right-[-100px] top-[180px] h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute bottom-[-120px] left-1/3 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      <div className="relative z-10">
        <Navbar />

        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/mentors")}
            className="mb-6 inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 backdrop-blur-xl hover:bg-white/10"
          >
            <FiArrowLeft />
            Back to Mentors
          </motion.button>

          {loading ? (
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="h-96 animate-pulse rounded-3xl border border-white/10 bg-white/5 lg:col-span-2" />
              <div className="h-96 animate-pulse rounded-3xl border border-white/10 bg-white/5" />
            </div>
          ) : !mentor ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl">
              <h2 className="text-2xl font-semibold text-white">
                Mentor not found
              </h2>
              <p className="mt-3 text-slate-400">
                The mentor you are looking for does not exist.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-3">
              <motion.div
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl lg:col-span-2"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="inline-flex rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-4 text-3xl text-cyan-300">
                    <FiUsers />
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-yellow-400/20 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300">
                    <FiStar />
                    <span>{mentor.rating ?? 0}</span>
                  </div>
                </div>

                <h1 className="text-3xl font-bold sm:text-5xl">
                  {mentor.user?.name || "Unknown Mentor"}
                </h1>

                <p className="mt-5 text-base leading-8 text-slate-300">
                  {mentor.bio || "No bio available"}
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center gap-3 text-slate-300">
                      <FiBriefcase className="text-cyan-300" />
                      <span>Experience</span>
                    </div>
                    <p className="mt-2 text-lg font-semibold text-white">
                      {mentor.experience}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center gap-3 text-slate-300">
                      <FiClock className="text-cyan-300" />
                      <span>Availability</span>
                    </div>
                    <p className="mt-2 text-lg font-semibold text-white">
                      {mentor.availability}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center gap-3 text-slate-300">
                      <FiMapPin className="text-cyan-300" />
                      <span>Location</span>
                    </div>
                    <p className="mt-2 text-lg font-semibold text-white">
                      {mentor.location}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center gap-3 text-slate-300">
                      <FiMail className="text-cyan-300" />
                      <span>Email</span>
                    </div>
                    <p className="mt-2 break-all text-lg font-semibold text-white">
                      {mentor.user?.email || "N/A"}
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <p className="mb-3 text-sm font-medium text-slate-300">
                    Expertise
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {mentor.expertise?.length > 0 ? (
                      mentor.expertise.map((skill, i) => (
                        <span
                          key={i}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-cyan-300"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-slate-400">
                        No expertise added
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl"
              >
                <h2 className="text-2xl font-bold text-white">
                  Mentor Summary
                </h2>

                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl bg-white/5 p-4">
                    <p className="text-sm text-slate-400">Hourly Rate</p>
                    <p className="mt-1 text-lg font-semibold text-cyan-300">
                      ₹{mentor.hourlyRate}/hr
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/5 p-4">
                    <p className="text-sm text-slate-400">Role</p>
                    <p className="mt-1 capitalize font-semibold text-white">
                      {mentor.user?.role || "mentor"}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/5 p-4">
                    <p className="text-sm text-slate-400">Rating</p>
                    <p className="mt-1 font-semibold text-white">
                      {mentor.rating ?? 0}
                    </p>
                  </div>
                </div>

                <button className="mt-6 w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20">
                  Contact Mentor
                </button>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MentorDetails;