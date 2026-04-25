import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiCreditCard,
  FiSmartphone,
  FiGlobe,
  FiShield,
  FiLock,
  FiCheckCircle,
  FiXCircle,
} from "react-icons/fi";
import { toast } from "react-hot-toast";
import Navbar from "../components/Navbar";
import {
  getPaymentDetails,
  payBooking,
  failBookingPayment,
} from "../services/paymentService";

function PaymentPage() {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [activeMethod, setActiveMethod] = useState("card");

  const [cardData, setCardData] = useState({
    cardNumber: "",
    cardHolder: "",
    expiry: "",
    cvv: "",
  });

  const [upiId, setUpiId] = useState("");
  const [netBank, setNetBank] = useState("sbi");

  const fetchPaymentDetails = async () => {
    try {
      setLoading(true);
      const data = await getPaymentDetails(bookingId);
      setBooking(data.booking);
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to load payment details"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPaymentDetails();
  }, [bookingId]);

  const handleCardChange = (e) => {
    setCardData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSuccessPayment = async () => {
  try {
    setProcessing(true);

    await new Promise((resolve) => setTimeout(resolve, 1800));

    const data = await payBooking(bookingId, {
      paymentMethod: activeMethod,
    });

    toast.success(data.message || "Payment successful");
    navigate(`/receipt/${bookingId}`);
  } catch (error) {
    toast.error(error?.response?.data?.message || "Payment failed");
  } finally {
    setProcessing(false);
  }
};

  const handleFailPayment = async () => {
    try {
      setProcessing(true);

      await new Promise((resolve) => setTimeout(resolve, 1500));

      const data = await failBookingPayment(bookingId, {
        paymentMethod: activeMethod,
      });

      toast.error(data.message || "Payment failed");
      navigate("/bookings");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Payment failed");
    } finally {
      setProcessing(false);
    }
  };

  const paymentMethods = [
    { key: "card", label: "Card", icon: <FiCreditCard /> },
    { key: "upi", label: "UPI", icon: <FiSmartphone /> },
    { key: "netbanking", label: "Net Banking", icon: <FiGlobe /> },
  ];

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
            onClick={() => navigate("/bookings")}
            className="mb-6 inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 backdrop-blur-xl hover:bg-white/10"
          >
            <FiArrowLeft />
            Back to Bookings
          </motion.button>

          {loading ? (
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="h-[520px] animate-pulse rounded-3xl border border-white/10 bg-white/5 lg:col-span-2" />
              <div className="h-[520px] animate-pulse rounded-3xl border border-white/10 bg-white/5" />
            </div>
          ) : !booking ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl">
              <h2 className="text-2xl font-semibold text-white">
                Payment details not found
              </h2>
              <p className="mt-3 text-slate-400">
                The booking you are trying to pay for does not exist.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-3">
              <motion.div
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl lg:col-span-2"
              >
                <div className="mb-6">
                  <p className="mb-3 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-300">
                    Secure Checkout
                  </p>
                  <h1 className="text-3xl font-bold sm:text-4xl">
                    Complete Your Payment
                  </h1>
                  <p className="mt-3 text-slate-300">
                    This is a demo payment page with a realistic checkout flow.
                  </p>
                </div>

                <div className="mb-6 grid gap-3 sm:grid-cols-3">
                  {paymentMethods.map((method) => (
                    <button
                      key={method.key}
                      onClick={() => setActiveMethod(method.key)}
                      className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                        activeMethod === method.key
                          ? "border-cyan-400/30 bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
                          : "border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
                      }`}
                    >
                      {method.icon}
                      {method.label}
                    </button>
                  ))}
                </div>

                {activeMethod === "card" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-5"
                  >
                    <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-slate-800 to-slate-900 p-6">
                      <div className="mb-10 flex items-center justify-between">
                        <span className="text-sm text-slate-300">Demo Bank</span>
                        <FiCreditCard className="text-2xl text-cyan-300" />
                      </div>
                      <p className="tracking-[0.3em] text-lg font-semibold">
                        {cardData.cardNumber || "1234 5678 9012 3456"}
                      </p>
                      <div className="mt-6 flex items-end justify-between">
                        <div>
                          <p className="text-xs text-slate-400">Card Holder</p>
                          <p className="font-medium">
                            {cardData.cardHolder || "YOUR NAME"}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-400">Expiry</p>
                          <p className="font-medium">{cardData.expiry || "12/30"}</p>
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label className="mb-2 block text-sm text-slate-200">
                          Card Number
                        </label>
                        <input
                          type="text"
                          name="cardNumber"
                          value={cardData.cardNumber}
                          onChange={handleCardChange}
                          placeholder="1234 5678 9012 3456"
                          className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="mb-2 block text-sm text-slate-200">
                          Card Holder Name
                        </label>
                        <input
                          type="text"
                          name="cardHolder"
                          value={cardData.cardHolder}
                          onChange={handleCardChange}
                          placeholder="Enter card holder name"
                          className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm text-slate-200">
                          Expiry
                        </label>
                        <input
                          type="text"
                          name="expiry"
                          value={cardData.expiry}
                          onChange={handleCardChange}
                          placeholder="MM/YY"
                          className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm text-slate-200">
                          CVV
                        </label>
                        <input
                          type="password"
                          name="cvv"
                          value={cardData.cvv}
                          onChange={handleCardChange}
                          placeholder="123"
                          className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeMethod === "upi" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-5"
                  >
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                      <h3 className="text-lg font-semibold">Pay using UPI</h3>
                      <p className="mt-2 text-sm text-slate-400">
                        Enter your UPI ID to simulate a payment.
                      </p>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm text-slate-200">
                        UPI ID
                      </label>
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="example@upi"
                        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400"
                      />
                    </div>
                  </motion.div>
                )}

                {activeMethod === "netbanking" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-5"
                  >
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                      <h3 className="text-lg font-semibold">Choose Your Bank</h3>
                      <p className="mt-2 text-sm text-slate-400">
                        Select a bank to simulate net banking payment.
                      </p>
                    </div>

                    <select
                      value={netBank}
                      onChange={(e) => setNetBank(e.target.value)}
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
                    >
                      <option value="sbi" className="bg-[#111827]">
                        State Bank of India
                      </option>
                      <option value="hdfc" className="bg-[#111827]">
                        HDFC Bank
                      </option>
                      <option value="icici" className="bg-[#111827]">
                        ICICI Bank
                      </option>
                      <option value="axis" className="bg-[#111827]">
                        Axis Bank
                      </option>
                    </select>
                  </motion.div>
                )}

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <button
                    onClick={handleSuccessPayment}
                    disabled={processing || booking.paymentStatus === "paid"}
                    className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {processing ? (
                      "Processing..."
                    ) : (
                      <>
                        <FiCheckCircle />
                        Pay Successfully
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleFailPayment}
                    disabled={processing || booking.paymentStatus === "paid"}
                    className="flex items-center justify-center gap-2 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 font-semibold text-red-300 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <FiXCircle />
                    Simulate Failure
                  </button>
                </div>

                <div className="mt-6 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
                  <FiShield className="text-cyan-300" />
                  Your payment is secured with 256-bit SSL encryption.
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl"
              >
                <h2 className="text-2xl font-bold text-white">Order Summary</h2>

                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl bg-white/5 p-4">
                    <p className="text-sm text-slate-400">Course</p>
                    <p className="mt-1 font-medium text-white">
                      {booking.course?.title || "Untitled Course"}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/5 p-4">
                    <p className="text-sm text-slate-400">Mentor</p>
                    <p className="mt-1 font-medium text-white">
                      {booking.mentor?.name || "Unknown Mentor"}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/5 p-4">
                    <p className="text-sm text-slate-400">Booking ID</p>
                    <p className="mt-1 break-all font-medium text-white">
                      {booking._id}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/5 p-4">
                    <p className="text-sm text-slate-400">Payment Status</p>
                    <p className="mt-1 capitalize font-medium text-white">
                      {booking.paymentStatus}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-6">
                  <div className="mb-3 flex items-center justify-between text-sm text-slate-300">
                    <span>Course Fee</span>
                    <span>₹{booking.amount || booking.course?.price || 0}</span>
                  </div>

                  <div className="mb-3 flex items-center justify-between text-sm text-slate-300">
                    <span>Platform Fee</span>
                    <span>₹0</span>
                  </div>

                  <div className="mb-3 flex items-center justify-between text-sm text-slate-300">
                    <span>Taxes</span>
                    <span>₹0</span>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-lg font-bold">
                    <span>Total</span>
                    <span className="text-cyan-300">
                      ₹{booking.amount || booking.course?.price || 0}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2 text-sm text-slate-400">
                  <FiLock className="text-cyan-300" />
                  Demo secure payment experience
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PaymentPage;