import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import {
  FiBookOpen,
  FiClock,
  FiLayers,
  FiDollarSign,
  FiEdit,
  FiTrash2,
  FiX,
} from "react-icons/fi";
import { toast } from "react-hot-toast";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import {
  getMyCourses,
  updateCourse,
  deleteCourse,
} from "../services/courseService";

function MyCourses() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showEdit, setShowEdit] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    duration: "",
    level: "beginner",
    price: "",
  });

  const fetchMyCourses = async () => {
    try {
      setLoading(true);
      const data = await getMyCourses();
      setCourses(data.courses || []);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch courses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === "mentor") {
      fetchMyCourses();
    } else {
      setLoading(false);
    }
  }, [user]);

  const handleOpenEdit = (course) => {
    setSelectedCourseId(course._id);
    setFormData({
      title: course.title || "",
      description: course.description || "",
      category: course.category || "",
      duration: course.duration || "",
      level: course.level || "beginner",
      price: course.price || "",
    });
    setShowEdit(true);
  };

  const handleCloseEdit = () => {
    setShowEdit(false);
    setSelectedCourseId(null);
    setFormData({
      title: "",
      description: "",
      category: "",
      duration: "",
      level: "beginner",
      price: "",
    });
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleUpdateCourse = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.description) {
      toast.error("Title and description are required");
      return;
    }

    try {
      setEditLoading(true);

      const payload = {
        ...formData,
        price: Number(formData.price),
      };

      const data = await updateCourse(selectedCourseId, payload);

      toast.success(data.message || "Course updated successfully");
      handleCloseEdit();
      fetchMyCourses();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update course");
    } finally {
      setEditLoading(false);
    }
  };

  const handleDeleteCourse = async (courseId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmed) return;

    try {
      const data = await deleteCourse(courseId);
      toast.success(data.message || "Course deleted successfully");
      fetchMyCourses();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete course");
    }
  };

  if (user?.role !== "mentor") {
    return (
      <div className="min-h-screen bg-[#0b1020] text-white">
        <div className="relative z-10">
          <Navbar />
          <div className="mx-auto max-w-4xl px-4 py-12 text-center">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl">
              <h2 className="text-2xl font-bold">Access Restricted</h2>
              <p className="mt-3 text-slate-400">
                Only mentors can view their created courses.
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
              Mentor Courses
            </p>
            <h1 className="text-3xl font-bold sm:text-5xl">
              My{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
                Courses
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              View, edit, and manage all the courses you have created.
            </p>
          </motion.div>

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-72 animate-pulse rounded-3xl border border-white/10 bg-white/5"
                />
              ))}
            </div>
          ) : courses.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl">
              <h2 className="text-2xl font-semibold text-white">
                No courses created yet
              </h2>
              <p className="mt-3 text-slate-400">
                Start by creating your first course.
              </p>

              <button
                onClick={() => navigate("/create-course")}
                className="mt-6 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20"
              >
                Create Course
              </button>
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
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl"
                >
                  <div className="mb-5 inline-flex rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-3 text-2xl text-cyan-300">
                    <FiBookOpen />
                  </div>

                  <h2 className="text-2xl font-bold text-white">
                    {course.title}
                  </h2>

                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-300">
                    {course.description}
                  </p>

                  <div className="mt-5 space-y-3">
                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <FiLayers className="text-cyan-300" />
                      <span>{course.category}</span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <FiClock className="text-cyan-300" />
                      <span>{course.duration}</span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <FiDollarSign className="text-cyan-300" />
                      <span>₹{course.price}</span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs capitalize text-slate-300">
                      {course.level}
                    </span>

                    <button
                      onClick={() => navigate(`/courses/${course._id}`)}
                      className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20"
                    >
                      View
                    </button>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <button
                      onClick={() => handleOpenEdit(course)}
                      className="flex items-center justify-center gap-2 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-sm font-semibold text-cyan-300"
                    >
                      <FiEdit />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDeleteCourse(course._id)}
                      className="flex items-center justify-center gap-2 rounded-2xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm font-semibold text-red-300"
                    >
                      <FiTrash2 />
                      Delete
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {showEdit && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, y: 35, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="w-full max-w-2xl rounded-3xl border border-white/10 bg-[#111827]/90 p-6 shadow-2xl backdrop-blur-xl"
            >
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-2xl font-bold text-white">Edit Course</h3>
                <button
                  onClick={handleCloseEdit}
                  className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/10"
                >
                  <FiX />
                </button>
              </div>

              <form onSubmit={handleUpdateCourse} className="grid gap-5 sm:grid-cols-2">
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Course Title"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400"
                />

                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="Category"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400"
                />

                <input
                  type="text"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="Duration"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400"
                />

                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Price"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400"
                />

                <select
                  name="level"
                  value={formData.level}
                  onChange={handleChange}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
                >
                  <option value="beginner" className="bg-[#111827]">
                    Beginner
                  </option>
                  <option value="intermediate" className="bg-[#111827]">
                    Intermediate
                  </option>
                  <option value="advanced" className="bg-[#111827]">
                    Advanced
                  </option>
                </select>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Description"
                  rows="5"
                  className="sm:col-span-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400"
                />

                <div className="sm:col-span-2 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleCloseEdit}
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 font-semibold text-slate-200 hover:bg-white/10"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={editLoading}
                    className="w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {editLoading ? "Updating..." : "Save Changes"}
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

export default MyCourses;