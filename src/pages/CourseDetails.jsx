import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiBookOpen,
  FiClock,
  FiLayers,
  FiUser,
  FiAward,
} from "react-icons/fi";
import { toast } from "react-hot-toast";
import Navbar from "../components/Navbar";
import { getSingleCourse } from "../services/courseService";
import { createBooking, getMyBookings } from "../services/bookingService";
import { useAuth } from "../context/AuthContext";
import RatingSection from "../components/RatingSection";

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [isPaidBooking, setIsPaidBooking] = useState(false);

  const fetchCourse = async () => {
    try {
      setLoading(true);
      const data = await getSingleCourse(id);
      setCourse(data.course);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch course");
    } finally {
      setLoading(false);
    }
  };

  const fetchMyBookingsForCourse = async () => {
    try {
      if (user?.role !== "learner") {
        setIsPaidBooking(false);
        return;
      }

      const data = await getMyBookings();
      const bookings = data.bookings || [];

      const matchedBooking = bookings.find((item) => {
        const bookedCourseId =
          typeof item.course === "object" ? item.course?._id : item.course;

        return (
          String(bookedCourseId) === String(id) &&
          String(item.paymentStatus).toLowerCase() === "paid"
        );
      });

      setIsPaidBooking(!!matchedBooking);
    } catch (error) {
      console.error("Booking check error:", error);
      setIsPaidBooking(false);
    }
  };

  useEffect(() => {
    fetchCourse();
  }, [id]);

  useEffect(() => {
    fetchMyBookingsForCourse();
  }, [id, user]);

  const handleBookCourse = async () => {
    if (!user) {
      toast.error("Please login first");
      return;
    }

    if (user.role !== "learner") {
      toast.error("Only learners can book courses");
      return;
    }

    try {
      setBookingLoading(true);
      const data = await createBooking(id);
      toast.success(data.message || "Course booked successfully");
      navigate("/bookings");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Booking failed");
    } finally {
      setBookingLoading(false);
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

        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/courses")}
            className="mb-6 inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 backdrop-blur-xl hover:bg-white/10"
          >
            <FiArrowLeft />
            Back to Courses
          </motion.button>

          {loading ? (
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="h-96 animate-pulse rounded-3xl border border-white/10 bg-white/5 lg:col-span-2" />
              <div className="h-96 animate-pulse rounded-3xl border border-white/10 bg-white/5" />
            </div>
          ) : !course ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl">
              <h2 className="text-2xl font-semibold text-white">
                Course not found
              </h2>
              <p className="mt-3 text-slate-400">
                The course you are looking for does not exist.
              </p>
            </div>
          ) : (
            <>
              <div className="grid gap-6 lg:grid-cols-3">
                <motion.div
                  initial={{ opacity: 0, y: 35 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl lg:col-span-2"
                >
                  <div className="mb-6 inline-flex rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-4 text-3xl text-cyan-300">
                    <FiBookOpen />
                  </div>

                  <p className="mb-3 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-300">
                    {course.category}
                  </p>

                  <h1 className="text-3xl font-bold sm:text-5xl">
                    {course.title}
                  </h1>

                  <p className="mt-5 text-base leading-8 text-slate-300">
                    {course.description}
                  </p>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center gap-3 text-slate-300">
                        <FiClock className="text-cyan-300" />
                        <span>Duration</span>
                      </div>
                      <p className="mt-2 text-lg font-semibold text-white">
                        {course.duration}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center gap-3 text-slate-300">
                        <FiLayers className="text-cyan-300" />
                        <span>Level</span>
                      </div>
                      <p className="mt-2 capitalize text-lg font-semibold text-white">
                        {course.level}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center gap-3 text-slate-300">
                        <FiUser className="text-cyan-300" />
                        <span>Mentor</span>
                      </div>
                      <p className="mt-2 text-lg font-semibold text-white">
                        {course.mentor?.name || "Unknown Mentor"}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center gap-3 text-slate-300">
                        <FiAward className="text-cyan-300" />
                        <span>Price</span>
                      </div>
                      <p className="mt-2 text-lg font-semibold text-white">
                        ₹{course.price}
                      </p>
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
                    Course Summary
                  </h2>

                  <div className="mt-6 space-y-4">
                    <div className="rounded-2xl bg-white/5 p-4">
                      <p className="text-sm text-slate-400">Title</p>
                      <p className="mt-1 font-medium text-white">{course.title}</p>
                    </div>

                    <div className="rounded-2xl bg-white/5 p-4">
                      <p className="text-sm text-slate-400">Category</p>
                      <p className="mt-1 font-medium text-white">
                        {course.category}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white/5 p-4">
                      <p className="text-sm text-slate-400">Mentor</p>
                      <p className="mt-1 font-medium text-white">
                        {course.mentor?.name || "Unknown Mentor"}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white/5 p-4">
                      <p className="text-sm text-slate-400">Mentor Email</p>
                      <p className="mt-1 break-all font-medium text-white">
                        {course.mentor?.email || "N/A"}
                      </p>
                    </div>

                    {user?.role === "learner" && (
                      <div className="rounded-2xl bg-white/5 p-4">
                        <p className="text-sm text-slate-400">
                          Review Eligibility
                        </p>
                        <p className="mt-1 font-medium text-white">
                          {isPaidBooking
                            ? "You can rate and review this course"
                            : "Pay for this course to unlock rating & review"}
                        </p>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={handleBookCourse}
                    disabled={bookingLoading || user?.role !== "learner"}
                    className="mt-6 w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {bookingLoading
                      ? "Booking..."
                      : user?.role === "learner"
                      ? "Book This Course"
                      : "Only Learners Can Book"}
                  </button>
                </motion.div>
              </div>

              <RatingSection courseId={id} isPaidBooking={isPaidBooking} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default CourseDetails;