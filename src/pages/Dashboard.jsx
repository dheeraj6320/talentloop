import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import {
  FiArrowUpRight,
  FiBookOpen,
  FiUsers,
  FiCalendar,
  FiBarChart2,
  FiUserCheck,
  FiLayers,
  FiShield,
  FiClipboard,
} from "react-icons/fi";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { getDashboardStats } from "../services/dashboardService";
import { getMyMentorProfile } from "../services/mentorService";

function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const role = user?.role || "learner";

  const [statsData, setStatsData] = useState(null);
  const [loadingStats, setLoadingStats] = useState(true);

  const [mentorProfile, setMentorProfile] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(role === "mentor");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoadingStats(true);
        const data = await getDashboardStats();
        setStatsData(data.stats);
      } catch (error) {
        console.error("Dashboard stats error:", error);
      } finally {
        setLoadingStats(false);
      }
    };

    if (user) {
      fetchStats();
    }
  }, [user]);

  useEffect(() => {
    const fetchMentorProfile = async () => {
      if (user?.role !== "mentor") {
        setLoadingProfile(false);
        return;
      }

      try {
        setLoadingProfile(true);
        const data = await getMyMentorProfile();
        setMentorProfile(data?.mentor || null);
      } catch (error) {
        console.error("Mentor profile error:", error);
        setMentorProfile(null);
      } finally {
        setLoadingProfile(false);
      }
    };

    fetchMentorProfile();
  }, [user]);

  const config = useMemo(() => {
    if (role === "learner") {
      return {
        badge: "Learner Space",
        title: "Learner Dashboard",
        subtitle:
          "Explore courses, connect with mentors, and track your learning journey.",
        primaryBtn: "Explore Courses",
        secondaryBtn: "Find Mentors",
        primaryPath: "/courses",
        secondaryPath: "/mentors",
        stats: [
          {
            title: "Courses",
            value: statsData?.enrolledCourses ?? 0,
            icon: <FiBookOpen />,
          },
          {
            title: "Mentors",
            value: statsData?.mentors ?? 0,
            icon: <FiUsers />,
          },
          {
            title: "Bookings",
            value: statsData?.bookings ?? 0,
            icon: <FiCalendar />,
          },
          {
            title: "Progress",
            value: `${statsData?.progress ?? 0}%`,
            icon: <FiBarChart2 />,
          },
        ],
      };
    }

    if (role === "mentor") {
      if (loadingProfile) {
        return {
          badge: "Mentor Space",
          title: "Loading Mentor Dashboard",
          subtitle: "Please wait while we verify your mentor profile.",
          primaryBtn: "Loading...",
          secondaryBtn: "Loading...",
          primaryPath: "#",
          secondaryPath: "#",
          stats: [],
        };
      }

      if (!mentorProfile) {
        return {
          badge: "Mentor Setup",
          title: "Complete Your Mentor Profile",
          subtitle:
            "Before creating courses, please complete your mentor profile so learners can discover you.",
          primaryBtn: "Create Mentor Profile",
          secondaryBtn: "View Mentors",
          primaryPath: "/create-mentor-profile",
          secondaryPath: "/mentors",
          stats: [],
        };
      }

      return {
        badge: "Mentor Space",
        title: "Mentor Dashboard",
        subtitle:
          "Manage your courses, monitor learner progress, and grow your teaching impact.",
        primaryBtn: "Manage Courses",
        secondaryBtn: "View Learner Progress",
        primaryPath: "/my-courses",
        secondaryPath: "/mentor-progress",
        stats: [
          {
            title: "Courses",
            value: statsData?.createdCourses ?? 0,
            icon: <FiLayers />,
          },
          {
            title: "Learners",
            value: statsData?.learners ?? 0,
            icon: <FiUsers />,
          },
          {
            title: "Bookings",
            value: statsData?.bookings ?? 0,
            icon: <FiCalendar />,
          },
          {
            title: "Rating",
            value: statsData?.rating ?? 0,
            icon: <FiUserCheck />,
          },
        ],
      };
    }

    return {
      badge: "Admin Space",
      title: "Admin Dashboard",
      subtitle:
        "Manage users, courses, bookings, and monitor system performance.",
      primaryBtn: "Open Admin Panel",
      secondaryBtn: "View Courses",
      primaryPath: "/admin-panel",
      secondaryPath: "/courses",
      stats: [
        {
          title: "Users",
          value: statsData?.totalUsers ?? 0,
          icon: <FiUsers />,
        },
        {
          title: "Courses",
          value: statsData?.totalCourses ?? 0,
          icon: <FiBookOpen />,
        },
        {
          title: "Bookings",
          value: statsData?.bookings ?? 0,
          icon: <FiClipboard />,
        },
        {
          title: "System",
          value: `${statsData?.systemHealth ?? 99}%`,
          icon: <FiShield />,
        },
      ],
    };
  }, [role, statsData, mentorProfile, loadingProfile]);

  return (
    <div className="min-h-screen bg-[#0b1020] text-white">
      <div className="relative z-10">
        <Navbar />

        <div className="mx-auto max-w-7xl px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 rounded-3xl bg-white/5 p-8 backdrop-blur-xl"
          >
            <p className="text-cyan-300">{config.badge}</p>

            <h1 className="mt-2 text-4xl font-bold">
              {config.title} <span className="text-cyan-400">{user?.name}</span>
            </h1>

            <p className="mt-3 text-slate-300">{config.subtitle}</p>

            <div className="mt-6 flex gap-4">
              <button
                onClick={() =>
                  config.primaryPath !== "#" && navigate(config.primaryPath)
                }
                disabled={config.primaryPath === "#"}
                className="flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-white disabled:opacity-60"
              >
                {config.primaryBtn}
                <FiArrowUpRight />
              </button>

              <button
                onClick={() =>
                  config.secondaryPath !== "#" && navigate(config.secondaryPath)
                }
                disabled={config.secondaryPath === "#"}
                className="rounded-xl bg-white/10 px-5 py-3 disabled:opacity-60"
              >
                {config.secondaryBtn}
              </button>
            </div>
          </motion.div>

          {config.stats.length > 0 && (
            <div className="grid gap-6 md:grid-cols-4">
              {loadingStats
                ? [1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="h-32 animate-pulse rounded-xl bg-white/10"
                    />
                  ))
                : config.stats.map((item, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.05 }}
                      className="rounded-2xl bg-white/5 p-6"
                    >
                      <div className="mb-3 text-xl text-cyan-300">
                        {item.icon}
                      </div>

                      <p className="text-slate-400">{item.title}</p>
                      <h3 className="text-2xl font-bold">{item.value}</h3>
                    </motion.div>
                  ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;