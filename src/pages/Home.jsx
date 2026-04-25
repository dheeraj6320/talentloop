import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiBookOpen,
  FiUsers,
  FiBarChart2,
  FiCalendar,
} from "react-icons/fi";
import Navbar from "../components/Navbar";

function Home() {
  const features = [
    {
      title: "Expert Mentors",
      desc: "Connect with experienced mentors and learn from real guidance.",
      icon: <FiUsers />,
    },
    {
      title: "Micro Courses",
      desc: "Access compact, practical, and focused courses for quick learning.",
      icon: <FiBookOpen />,
    },
    {
      title: "Track Progress",
      desc: "Monitor lessons completed and keep your learning journey consistent.",
      icon: <FiBarChart2 />,
    },
    {
      title: "Easy Bookings",
      desc: "Book courses and mentorship sessions in a smooth, simple flow.",
      icon: <FiCalendar />,
    },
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

        <section className="mx-auto grid min-h-[calc(100vh-90px)] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-4 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
              Modern Learning Platform
            </p>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Learn smarter with{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
                mentors, courses,
              </span>{" "}
              and real progress tracking
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              TalentLoop helps learners discover courses, connect with mentors,
              book sessions, and track growth in one beautiful and interactive
              experience.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20"
              >
                Get Started
                <FiArrowRight />
              </Link>

              <Link
                to="/login"
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 font-semibold text-slate-200 transition hover:bg-white/10"
              >
                Login
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl"
            >
              <div className="mb-4 inline-flex rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-3 text-2xl text-cyan-300">
                <FiBookOpen />
              </div>
              <h3 className="text-xl font-bold">120+ Courses</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Learn through focused modules built for practical growth.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl"
            >
              <div className="mb-4 inline-flex rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-3 text-2xl text-cyan-300">
                <FiUsers />
              </div>
              <h3 className="text-xl font-bold">Expert Mentors</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Get guidance from mentors who help you move faster.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl"
            >
              <div className="mb-4 inline-flex rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-3 text-2xl text-cyan-300">
                <FiCalendar />
              </div>
              <h3 className="text-xl font-bold">Easy Booking</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Book sessions and courses without complex flows.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl"
            >
              <div className="mb-4 inline-flex rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-3 text-2xl text-cyan-300">
                <FiBarChart2 />
              </div>
              <h3 className="text-xl font-bold">Live Progress</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Track every lesson and stay consistent with your goals.
              </p>
            </motion.div>
          </motion.div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10 text-center"
          >
            <p className="mb-3 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
              Features
            </p>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Everything you need to{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
                learn and grow
              </span>
            </h2>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
              >
                <div className="mb-4 inline-flex rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-3 text-2xl text-cyan-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center shadow-2xl backdrop-blur-xl sm:p-12"
          >
            <h2 className="text-3xl font-bold sm:text-4xl">
              Start your learning journey today
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300">
              Join TalentLoop to discover mentors, enroll in micro-courses, and
              track your learning progress with ease.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/register"
                className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20"
              >
                Create Account
              </Link>
              <Link
                to="/login"
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 font-semibold text-slate-200 transition hover:bg-white/10"
              >
                Login Now
              </Link>
            </div>
          </motion.div>
        </section>

        <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-slate-400">
          © 2026 TalentLoop. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

export default Home;