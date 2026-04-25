import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiCheckCircle,
  FiDownload,
  FiCalendar,
  FiCreditCard,
  FiHash,
  FiUser,
  FiBookOpen,
} from "react-icons/fi";
import { toast } from "react-hot-toast";
import Navbar from "../components/Navbar";
import { getPaymentDetails } from "../services/paymentService";

function ReceiptPage() {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchReceipt = async () => {
    try {
      setLoading(true);
      const data = await getPaymentDetails(bookingId);
      setBooking(data.booking);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to load receipt");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReceipt();
  }, [bookingId]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#0b1020] text-white print:bg-white print:text-black">
      <div className="absolute inset-0 overflow-hidden print:hidden">
        <div className="absolute left-[-100px] top-[-80px] h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="absolute right-[-100px] top-[180px] h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute bottom-[-120px] left-1/3 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      <div className="relative z-10">
        <div className="print:hidden">
          <Navbar />
        </div>

        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap gap-3 print:hidden">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/bookings")}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 backdrop-blur-xl hover:bg-white/10"
            >
              <FiArrowLeft />
              Back to Bookings
            </motion.button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 text-sm font-semibold text-white"
            >
              <FiDownload />
              Download / Print
            </button>
          </div>

          {loading ? (
            <div className="h-[500px] animate-pulse rounded-3xl border border-white/10 bg-white/5" />
          ) : !booking ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl">
              <h2 className="text-2xl font-semibold">Receipt not found</h2>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl print:border print:bg-white print:shadow-none"
            >
              <div className="mb-8 flex items-start justify-between gap-6">
                <div>
                  <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-1 text-sm text-green-300 print:border-green-300 print:bg-green-50 print:text-green-700">
                    <FiCheckCircle />
                    Payment Successful
                  </p>
                  <h1 className="text-3xl font-bold print:text-black">
                    Payment Receipt
                  </h1>
                  <p className="mt-2 text-slate-300 print:text-gray-600">
                    TalentLoop Learning Platform
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-sm text-slate-400 print:text-gray-500">
                    Receipt ID
                  </p>
                  <p className="font-semibold print:text-black">
                    {booking._id}
                  </p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div className="rounded-2xl bg-white/5 p-4 print:bg-gray-50">
                    <div className="flex items-center gap-3 text-slate-300 print:text-gray-700">
                      <FiBookOpen className="text-cyan-300 print:text-cyan-700" />
                      <span>Course</span>
                    </div>
                    <p className="mt-2 text-lg font-semibold print:text-black">
                      {booking.course?.title || "Untitled Course"}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/5 p-4 print:bg-gray-50">
                    <div className="flex items-center gap-3 text-slate-300 print:text-gray-700">
                      <FiUser className="text-cyan-300 print:text-cyan-700" />
                      <span>Mentor</span>
                    </div>
                    <p className="mt-2 text-lg font-semibold print:text-black">
                      {booking.mentor?.name || "Unknown Mentor"}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/5 p-4 print:bg-gray-50">
                    <div className="flex items-center gap-3 text-slate-300 print:text-gray-700">
                      <FiCalendar className="text-cyan-300 print:text-cyan-700" />
                      <span>Paid At</span>
                    </div>
                    <p className="mt-2 text-lg font-semibold print:text-black">
                      {booking.paidAt
                        ? new Date(booking.paidAt).toLocaleString()
                        : "N/A"}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl bg-white/5 p-4 print:bg-gray-50">
                    <div className="flex items-center gap-3 text-slate-300 print:text-gray-700">
                      <FiCreditCard className="text-cyan-300 print:text-cyan-700" />
                      <span>Payment Method</span>
                    </div>
                    <p className="mt-2 capitalize text-lg font-semibold print:text-black">
                      {booking.paymentMethod || "dummy"}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/5 p-4 print:bg-gray-50">
                    <div className="flex items-center gap-3 text-slate-300 print:text-gray-700">
                      <FiHash className="text-cyan-300 print:text-cyan-700" />
                      <span>Transaction ID</span>
                    </div>
                    <p className="mt-2 break-all text-lg font-semibold print:text-black">
                      {booking.transactionId || "N/A"}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/5 p-4 print:bg-gray-50">
                    <p className="text-sm text-slate-400 print:text-gray-500">
                      Amount Paid
                    </p>
                    <p className="mt-2 text-3xl font-bold text-cyan-300 print:text-cyan-700">
                      ₹{booking.amount ?? booking.course?.price ?? 0}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6 print:border-gray-300">
                <div className="flex items-center justify-between text-sm text-slate-300 print:text-gray-700">
                  <span>Booking Status</span>
                  <span className="capitalize font-semibold">
                    {booking.status}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm text-slate-300 print:text-gray-700">
                  <span>Payment Status</span>
                  <span className="capitalize font-semibold">
                    {booking.paymentStatus}
                  </span>
                </div>
              </div>

              <p className="mt-8 text-center text-sm text-slate-400 print:text-gray-500">
                This is a system-generated receipt for your booking.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ReceiptPage;