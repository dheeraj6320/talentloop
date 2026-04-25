import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  FiUsers,
  FiBookOpen,
  FiCalendar,
  FiMail,
  FiTag,
  FiTrash2,
} from "react-icons/fi";
import { toast } from "react-hot-toast";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import {
  getAllUsersAdmin,
  getAllCoursesAdmin,
  getAllBookingsAdmin,
  deleteUserAdmin,
  deleteCourseAdmin,
  deleteBookingAdmin,
} from "../services/adminService";

function AdminPanel() {
  const { user } = useAuth();

  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAdminData = async () => {
    try {
      setLoading(true);

      const [usersRes, coursesRes, bookingsRes] = await Promise.all([
        getAllUsersAdmin(),
        getAllCoursesAdmin(),
        getAllBookingsAdmin(),
      ]);

      setUsers(usersRes.users || []);
      setCourses(coursesRes.courses || []);
      setBookings(bookingsRes.bookings || []);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch admin data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === "admin") {
      fetchAdminData();
    } else {
      setLoading(false);
    }
  }, [user]);

  const handleDeleteUser = async (id, role, name) => {
    if (role === "admin") {
      toast.error("Admin user cannot be deleted");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete user "${name}"?`
    );
    if (!confirmed) return;

    try {
      const data = await deleteUserAdmin(id);
      toast.success(data.message || "User deleted successfully");
      fetchAdminData();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete user");
    }
  };

  const handleDeleteCourse = async (id, title) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete course "${title}"?`
    );
    if (!confirmed) return;

    try {
      const data = await deleteCourseAdmin(id);
      toast.success(data.message || "Course deleted successfully");
      fetchAdminData();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete course");
    }
  };

  const handleDeleteBooking = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this booking?"
    );
    if (!confirmed) return;

    try {
      const data = await deleteBookingAdmin(id);
      toast.success(data.message || "Booking deleted successfully");
      fetchAdminData();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete booking");
    }
  };

  if (user?.role !== "admin") {
    return (
      <div className="min-h-screen bg-[#0b1020] text-white">
        <div className="relative z-10">
          <Navbar />
          <div className="mx-auto max-w-4xl px-4 py-12 text-center">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl">
              <h2 className="text-2xl font-bold">Access Restricted</h2>
              <p className="mt-3 text-slate-400">
                Only admins can access the admin panel.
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
              Admin Control Center
            </p>
            <h1 className="text-3xl font-bold sm:text-5xl">
              Admin{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
                Panel
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              Monitor and manage all platform users, courses, and bookings from one place.
            </p>
          </motion.div>

          {loading ? (
            <div className="space-y-8">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-64 animate-pulse rounded-3xl border border-white/10 bg-white/5"
                />
              ))}
            </div>
          ) : (
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-3 text-cyan-300">
                    <FiUsers className="text-2xl" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">All Users</h2>
                    <p className="text-sm text-slate-400">
                      Total users: {users.length}
                    </p>
                  </div>
                </div>

                {users.length === 0 ? (
                  <p className="text-slate-400">No users found.</p>
                ) : (
                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {users.map((item) => (
                      <div
                        key={item._id}
                        className="rounded-2xl border border-white/10 bg-white/5 p-4"
                      >
                        <p className="text-lg font-semibold text-white">
                          {item.name}
                        </p>
                        <p className="mt-2 break-all text-sm text-slate-300">
                          {item.email}
                        </p>

                        <div className="mt-4 flex items-center justify-between gap-3">
                          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs capitalize text-cyan-300">
                            {item.role}
                          </span>

                          <button
                            onClick={() =>
                              handleDeleteUser(item._id, item.role, item.name)
                            }
                            disabled={item.role === "admin"}
                            className="inline-flex items-center gap-2 rounded-2xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm font-semibold text-red-300 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <FiTrash2 />
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-3 text-cyan-300">
                    <FiBookOpen className="text-2xl" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">All Courses</h2>
                    <p className="text-sm text-slate-400">
                      Total courses: {courses.length}
                    </p>
                  </div>
                </div>

                {courses.length === 0 ? (
                  <p className="text-slate-400">No courses found.</p>
                ) : (
                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {courses.map((item) => (
                      <div
                        key={item._id}
                        className="rounded-2xl border border-white/10 bg-white/5 p-4"
                      >
                        <p className="text-lg font-semibold text-white">
                          {item.title}
                        </p>
                        <p className="mt-2 text-sm text-slate-300">
                          {item.category}
                        </p>
                        <p className="mt-2 text-sm text-slate-300">
                          Mentor: {item.mentor?.name || "Unknown"}
                        </p>

                        <div className="mt-4 flex items-center justify-between gap-3">
                          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs capitalize text-cyan-300">
                            {item.level}
                          </span>

                          <div className="flex items-center gap-3">
                            <span className="text-sm font-semibold text-white">
                              ₹{item.price}
                            </span>
                            <button
                              onClick={() =>
                                handleDeleteCourse(item._id, item.title)
                              }
                              className="inline-flex items-center gap-2 rounded-2xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm font-semibold text-red-300"
                            >
                              <FiTrash2 />
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-3 text-cyan-300">
                    <FiCalendar className="text-2xl" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">All Bookings</h2>
                    <p className="text-sm text-slate-400">
                      Total bookings: {bookings.length}
                    </p>
                  </div>
                </div>

                {bookings.length === 0 ? (
                  <p className="text-slate-400">No bookings found.</p>
                ) : (
                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {bookings.map((item) => (
                      <div
                        key={item._id}
                        className="rounded-2xl border border-white/10 bg-white/5 p-4"
                      >
                        <p className="text-lg font-semibold text-white">
                          {item.course?.title || "Untitled Course"}
                        </p>

                        <div className="mt-3 space-y-2 text-sm text-slate-300">
                          <p className="flex items-center gap-2">
                            <FiUsers className="text-cyan-300" />
                            Learner: {item.learner?.name || "Unknown"}
                          </p>

                          <p className="flex items-center gap-2">
                            <FiMail className="text-cyan-300" />
                            Mentor: {item.mentor?.email || "N/A"}
                          </p>

                          <p className="flex items-center gap-2">
                            <FiTag className="text-cyan-300" />
                            Status: {item.status}
                          </p>
                        </div>

                        <div className="mt-4 flex justify-end">
                          <button
                            onClick={() => handleDeleteBooking(item._id)}
                            className="inline-flex items-center gap-2 rounded-2xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm font-semibold text-red-300"
                          >
                            <FiTrash2 />
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;