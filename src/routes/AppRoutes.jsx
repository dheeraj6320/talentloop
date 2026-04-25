import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeRedirect from "./HomeRedirect";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Courses from "../pages/Courses";
import Mentors from "../pages/Mentors";
import CourseDetails from "../pages/CourseDetails";
import MentorDetails from "../pages/MentorDetails";
import MyBookings from "../pages/MyBookings";
import MentorBookings from "../pages/MentorBookings";
import Progress from "../pages/Progress";
import MentorProgress from "../pages/MentorProgress";
import Profile from "../pages/Profile";
import CreateCourse from "../pages/CreateCourse";
import CreateMentorProfile from "../pages/CreateMentorProfile";
import MyCourses from "../pages/MyCourses";
import AdminPanel from "../pages/AdminPanel";
import PaymentPage from "../pages/PaymentPage";
import ReceiptPage from "../pages/ReceiptPage";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeRedirect />} />

        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/courses"
          element={
            <ProtectedRoute>
              <Courses />
            </ProtectedRoute>
          }
        />

        <Route
          path="/courses/:id"
          element={
            <ProtectedRoute>
              <CourseDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/mentors"
          element={
            <ProtectedRoute>
              <Mentors />
            </ProtectedRoute>
          }
        />

        <Route
          path="/mentors/:id"
          element={
            <ProtectedRoute>
              <MentorDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/bookings"
          element={
            <ProtectedRoute>
              <MyBookings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/mentor-bookings"
          element={
            <ProtectedRoute>
              <MentorBookings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/progress"
          element={
            <ProtectedRoute>
              <Progress />
            </ProtectedRoute>
          }
        />

        <Route
          path="/mentor-progress"
          element={
            <ProtectedRoute>
              <MentorProgress />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-course"
          element={
            <ProtectedRoute>
              <CreateCourse />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-mentor-profile"
          element={
            <ProtectedRoute>
              <CreateMentorProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-courses"
          element={
            <ProtectedRoute>
              <MyCourses />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin-panel"
          element={
            <ProtectedRoute>
              <AdminPanel />
            </ProtectedRoute>
          }
        />
        <Route
          path="/payments/:bookingId"
          element={
            <ProtectedRoute>
              <PaymentPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/receipt/:bookingId"
          element={
            <ProtectedRoute>
              <ReceiptPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;