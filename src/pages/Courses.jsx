import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { FiBookOpen, FiClock, FiLayers, FiUser } from "react-icons/fi";
import { toast } from "react-hot-toast";
import Navbar from "../components/Navbar";
import { getAllCourses } from "../services/courseService";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const data = await getAllCourses();
      setCourses(data.courses || []);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch courses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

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
              Course Library
            </p>
            <h1 className="text-3xl font-bold sm:text-5xl">
              Explore Premium{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
                Courses
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              Browse expert-led micro-learning courses and choose the best path
              for your growth.
            </p>
          </motion.div>

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="h-72 animate-pulse rounded-3xl border border-white/10 bg-white/5"
                />
              ))}
            </div>
          ) : courses.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl">
              <h2 className="text-2xl font-semibold text-white">
                No courses found
              </h2>
              <p className="mt-3 text-slate-400">
                Courses will appear here once mentors create them.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {courses.map((course, index) => (
                <motion.div
                  key={course._id}
                  initial={{ opacity: 0, y: 35 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.45 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl transition"
                >
                  <div className="mb-5 inline-flex rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-3 text-2xl text-cyan-300">
                    <FiBookOpen />
                  </div>

                  <div className="mb-4">
                    <h2 className="text-2xl font-bold text-white">
                      {course.title}
                    </h2>
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-300">
                      {course.description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <FiLayers className="text-cyan-300" />
                      <span>{course.category}</span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <FiClock className="text-cyan-300" />
                      <span>{course.duration}</span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <FiUser className="text-cyan-300" />
                      <span>{course.mentor?.name || "Unknown Mentor"}</span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs capitalize text-slate-300">
                      {course.level}
                    </span>

                    <span className="text-lg font-bold text-cyan-300">
                      ₹{course.price}
                    </span>
                  </div>

                  <button
                    onClick={() => navigate(`/courses/${course._id}`)}
                    className="mt-6 w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20 transition group-hover:scale-[1.01]"
                  >
                    View Course
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Courses;