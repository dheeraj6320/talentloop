import { useState } from "react";
import { motion } from "motion/react";
import { FiBookOpen, FiDollarSign, FiLayers } from "react-icons/fi";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { createCourse } from "../services/courseService";
import { useAuth } from "../context/AuthContext";

function CreateCourse() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    duration: "",
    level: "beginner",
    price: "",
  });

  if (user?.role !== "mentor") {
    return (
      <div className="min-h-screen bg-[#0b1020] text-white">
        <Navbar />
        <div className="flex justify-center items-center h-[80vh]">
          <h2 className="text-xl">Only mentors can create courses</h2>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.description) {
      return toast.error("Please fill all required fields");
    }

    try {
      setLoading(true);
      const data = await createCourse(formData);

      toast.success(data.message || "Course created successfully");

      navigate("/courses");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to create course");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1020] text-white">
      <Navbar />

      <div className="max-w-3xl mx-auto p-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 p-6 rounded-3xl backdrop-blur-xl"
        >
          <h1 className="text-3xl font-bold mb-6">Create Course</h1>

          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              name="title"
              placeholder="Course Title"
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white/10"
            />

            <textarea
              name="description"
              placeholder="Description"
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white/10"
            />

            <input
              name="category"
              placeholder="Category"
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white/10"
            />

            <input
              name="duration"
              placeholder="Duration (e.g. 4 weeks)"
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white/10"
            />

            <select
              name="level"
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white/10"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>

            <input
              name="price"
              type="number"
              placeholder="Price"
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white/10"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl"
            >
              {loading ? "Creating..." : "Create Course"}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

export default CreateCourse;