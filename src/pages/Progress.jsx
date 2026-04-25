import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  FiBarChart2,
  FiBookOpen,
  FiCheckCircle,
  FiClock,
} from "react-icons/fi";
import { toast } from "react-hot-toast";
import Navbar from "../components/Navbar";
import { getMyProgress, updateProgress } from "../services/progressService";
import { getMyBookings } from "../services/bookingService";
import { useAuth } from "../context/AuthContext";

function Progress() {
  const { user } = useAuth();
  const [progressList, setProgressList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [purchasedCourses, setPurchasedCourses] = useState([]);

  const [courseId, setCourseId] = useState("");
  const [completedLessons, setCompletedLessons] = useState(0);
  const [totalLessons, setTotalLessons] = useState(10);
  const [saving, setSaving] = useState(false);

  const fetchProgress = async () => {
    try {
      const data = await getMyProgress();
      setProgressList(data.progress || []);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch progress");
    }
  };

  const fetchPurchasedCourses = async () => {
    try {
      const data = await getMyBookings();
      const bookings = data.bookings || [];

      const paidCourses = bookings
        .filter(
          (item) => String(item.paymentStatus).toLowerCase() === "paid" && item.course
        )
        .map((item) => item.course);

      const uniqueCourses = paidCourses.filter(
        (course, index, self) =>
          index ===
          self.findIndex((c) => String(c._id) === String(course._id))
      );

      setPurchasedCourses(uniqueCourses);
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to fetch purchased courses"
      );
    }
  };

  const fetchAllData = async () => {
    try {
      setLoading(true);
      await Promise.all([fetchProgress(), fetchPurchasedCourses()]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === "learner") {
      fetchAllData();
    } else {
      setLoading(false);
    }
  }, [user]);

  const calculatePercent = (completed, total) => {
    if (!total || Number(total) <= 0) return 0;
    return Math.round((Number(completed) / Number(total)) * 100);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!courseId) {
      toast.error("Please select a purchased course");
      return;
    }

    if (Number(totalLessons) <= 0) {
      toast.error("Total lessons must be greater than 0");
      return;
    }

    if (
      Number(completedLessons) < 0 ||
      Number(completedLessons) > Number(totalLessons)
    ) {
      toast.error("Completed lessons must be between 0 and total lessons");
      return;
    }

    try {
      setSaving(true);

      const data = await updateProgress({
        courseId,
        completedLessons: Number(completedLessons),
        totalLessons: Number(totalLessons),
      });

      toast.success(data.message || "Progress saved successfully");
      setCourseId("");
      setCompletedLessons(0);
      setTotalLessons(10);

      await fetchAllData();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to save progress");
    } finally {
      setSaving(false);
    }
  };

  if (user?.role !== "learner") {
    return (
      <div className="min-h-screen bg-[#0b1020] text-white">
        <div className="relative z-10">
          <Navbar />
          <div className="mx-auto max-w-4xl px-4 py-12 text-center">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl">
              <h2 className="text-2xl font-bold">Access Restricted</h2>
              <p className="mt-3 text-slate-400">
                Only learners can view progress on this page.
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
              Progress Tracker
            </p>
            <h1 className="text-3xl font-bold sm:text-5xl">
              My{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
                Progress
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              Update progress only for the courses you have purchased.
            </p>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl"
          >
            <h2 className="mb-5 text-2xl font-bold text-white">
              Update Course Progress
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm text-slate-200">
                  Select Purchased Course
                </label>
                <select
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
                >
                  <option value="" className="bg-[#111827]">
                    Select Course
                  </option>
                  {purchasedCourses.map((course) => (
                    <option
                      key={course._id}
                      value={course._id}
                      className="bg-[#111827]"
                    >
                      {course.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-200">
                  Completed Lessons
                </label>
                <input
                  type="number"
                  min="0"
                  value={completedLessons}
                  onChange={(e) => setCompletedLessons(e.target.value)}
                  placeholder="Completed lessons"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-200">
                  Total Lessons
                </label>
                <input
                  type="number"
                  min="1"
                  value={totalLessons}
                  onChange={(e) => setTotalLessons(e.target.value)}
                  placeholder="Total lessons"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <p className="mt-4 font-semibold text-cyan-300">
              {calculatePercent(completedLessons, totalLessons)}% Complete
            </p>

            <button
              type="submit"
              disabled={saving}
              className="mt-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Progress"}
            </button>
          </motion.form>

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-80 animate-pulse rounded-3xl border border-white/10 bg-white/5"
                />
              ))}
            </div>
          ) : progressList.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl">
              <h2 className="text-2xl font-semibold text-white">
                No progress found
              </h2>
              <p className="mt-3 text-slate-400">
                Purchase a course and update your progress to see it here.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {progressList.map((item, index) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 35 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.45 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="inline-flex rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-3 text-2xl text-cyan-300">
                      <FiBarChart2 />
                    </div>

                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs capitalize text-slate-300">
                      {item.status}
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-white">
                    {item.course?.title || "Untitled Course"}
                  </h2>

                  <div className="mt-5 space-y-3">
                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <FiBookOpen className="text-cyan-300" />
                      <span>{item.course?.category || "No category"}</span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <FiClock className="text-cyan-300" />
                      <span>{item.course?.duration || "No duration"}</span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <FiCheckCircle className="text-cyan-300" />
                      <span>
                        {item.completedLessons} / {item.totalLessons} lessons completed
                      </span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-slate-300">Completion</span>
                      <span className="font-semibold text-cyan-300">
                        {item.progressPercent}%
                      </span>
                    </div>

                    <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-600"
                        style={{ width: `${item.progressPercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-6 rounded-2xl bg-white/5 p-4">
                    <p className="text-sm text-slate-400">Course Level</p>
                    <p className="mt-1 capitalize text-lg font-semibold text-white">
                      {item.course?.level || "beginner"}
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

export default Progress;