import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { HiOutlineSparkles } from "react-icons/hi";
import {
  FiHome,
  FiBookOpen,
  FiUsers,
  FiCalendar,
  FiBarChart2,
  FiUser,
  FiLogOut,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-hot-toast";

function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  let navLinks = [];

  if (isAuthenticated) {
    if (user?.role === "learner") {
      navLinks = [
        { name: "Dashboard", path: "/dashboard", icon: <FiHome /> },
        { name: "Courses", path: "/courses", icon: <FiBookOpen /> },
        { name: "Mentors", path: "/mentors", icon: <FiUsers /> },
        { name: "Bookings", path: "/bookings", icon: <FiCalendar /> },
        { name: "Progress", path: "/progress", icon: <FiBarChart2 /> },
        { name: "Profile", path: "/profile", icon: <FiUser /> },
      ];
    } else if (user?.role === "mentor") {
      navLinks = [
        { name: "Dashboard", path: "/dashboard", icon: <FiHome /> },
        { name: "Courses", path: "/courses", icon: <FiBookOpen /> },
        { name: "Mentors", path: "/mentors", icon: <FiUsers /> },
        {
          name: "Bookings",
          path: "/mentor-bookings",
          icon: <FiCalendar />,
        },
        {
          name: "Progress",
          path: "/mentor-progress",
          icon: <FiBarChart2 />,
        },
        { name: "Profile", path: "/profile", icon: <FiUser /> },
      ];
    } else if (user?.role === "admin") {
      navLinks = [
        { name: "Dashboard", path: "/dashboard", icon: <FiHome /> },
        { name: "Courses", path: "/courses", icon: <FiBookOpen /> },
        { name: "Mentors", path: "/mentors", icon: <FiUsers /> },
        { name: "Profile", path: "/profile", icon: <FiUser /> },
      ];
    }
  } else {
    navLinks = [
      { name: "Home", path: "/", icon: <FiHome /> },
      { name: "Courses", path: "/courses", icon: <FiBookOpen /> },
      { name: "Mentors", path: "/mentors", icon: <FiUsers /> },
    ];
  }

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
    setMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1020]/70 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to={isAuthenticated ? "/dashboard" : "/"} className="flex items-center gap-2">
          <div className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 p-2 text-white shadow-lg shadow-cyan-500/20">
            <HiOutlineSparkles className="text-lg" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">TalentLoop</h1>
            <p className="text-xs text-slate-400">Micro Learning Platform</p>
          </div>
        </Link>

        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 p-2 md:flex">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;

            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.icon}
                {link.name}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <>
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-white">
                  {user?.name || "User"}
                </p>
                <p className="text-xs capitalize text-slate-400">
                  {user?.role || "learner"}
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-300 transition hover:bg-red-500/20"
              >
                <FiLogOut />
                <span>Logout</span>
              </motion.button>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="rounded-xl border border-white/10 bg-white/5 p-2 text-white md:hidden"
        >
          {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="border-t border-white/10 bg-[#0b1020]/95 px-4 py-4 md:hidden"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;

                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
                        : "bg-white/5 text-slate-200 hover:bg-white/10"
                    }`}
                  >
                    {link.icon}
                    {link.name}
                  </Link>
                );
              })}

              {isAuthenticated ? (
                <>
                  <div className="rounded-2xl bg-white/5 px-4 py-3">
                    <p className="text-sm font-semibold text-white">
                      {user?.name || "User"}
                    </p>
                    <p className="text-xs capitalize text-slate-400">
                      {user?.role || "learner"}
                    </p>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-2 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-300"
                  >
                    <FiLogOut />
                    Logout
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center text-sm font-medium text-slate-200"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 text-center text-sm font-semibold text-white"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Navbar;