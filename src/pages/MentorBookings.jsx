import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  FiCalendar,
  FiBookOpen,
  FiUser,
  FiClock,
  FiTag,
  FiMail,
} from "react-icons/fi";
import { toast } from "react-hot-toast";
import Navbar from "../components/Navbar";
import { getMentorBookings } from "../services/bookingService";
import { useAuth } from "../context/AuthContext";

function MentorBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const data = await getMentorBookings();
      setBookings(data.bookings || []);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch mentor bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === "mentor") {
      fetchBookings();
    } else {
      setLoading(false);
    }
  }, [user]);

  if (user?.role !== "mentor") {
    return (
      <div className="min-h-screen bg-[#0b1020] text-white">
        <div className="relative z-10">
          <Navbar />
          <div className="mx-auto max-w-4xl px-4 py-12 text-center">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl">
              <h2 className="text-2xl font-bold">Access Restricted</h2>
              <p className="mt-3 text-slate-400">
                Only mentors can view incoming bookings on this page.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
          >
            <p className="mb-3 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-300">
              Mentor Sessions
            </p>
            <h1 className="text-3xl font-bold sm:text-5xl">
              Learner{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
                Bookings
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              View all bookings made by learners for your courses and mentorship sessions.
            </p>
          </motion.div>

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-80 animate-pulse rounded-3xl border border-white/10 bg-white/5"
                />
              ))}
            </div>
          ) : bookings.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl">
              <h2 className="text-2xl font-semibold text-white">
                No bookings received yet
              </h2>
              <p className="mt-3 text-slate-400">
                Once learners book your courses, they will appear here.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {bookings.map((booking, index) => (
                <motion.div
                  key={booking._id}
                  initial={{ opacity: 0, y: 35 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.45 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="inline-flex rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-3 text-2xl text-cyan-300">
                      <FiCalendar />
                    </div>

                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs capitalize text-slate-300">
                      {booking.status}
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-white">
                    {booking.course?.title || "Untitled Course"}
                  </h2>

                  <div className="mt-5 space-y-3">
                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <FiUser className="text-cyan-300" />
                      <span>{booking.learner?.name || "Unknown Learner"}</span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <FiMail className="text-cyan-300" />
                      <span className="break-all">
                        {booking.learner?.email || "N/A"}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <FiBookOpen className="text-cyan-300" />
                      <span>{booking.course?.category || "No category"}</span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <FiClock className="text-cyan-300" />
                      <span>{booking.course?.duration || "No duration"}</span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <FiTag className="text-cyan-300" />
                      <span className="capitalize">
                        {booking.course?.level || "beginner"}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 rounded-2xl bg-white/5 p-4">
                    <p className="text-sm text-slate-400">Course Price</p>
                    <p className="mt-1 text-lg font-semibold text-cyan-300">
                      ₹{booking.course?.price ?? 0}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MentorBookings;