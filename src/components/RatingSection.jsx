import { useEffect, useState } from "react";
import { FiStar } from "react-icons/fi";
import { toast } from "react-hot-toast";
import {
  createOrUpdateRating,
  getCourseRatings,
  getMyCourseRating,
} from "../services/ratingService";
import { useAuth } from "../context/AuthContext";

function RatingSection({ courseId, isPaidBooking }) {
  const { user } = useAuth();

  const [ratings, setRatings] = useState([]);
  const [myStars, setMyStars] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchRatings = async () => {
    try {
      const data = await getCourseRatings(courseId);
      setRatings(data.ratings || []);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchMyRating = async () => {
    try {
      if (user?.role === "learner") {
        const data = await getMyCourseRating(courseId);
        if (data.rating) {
          setMyStars(data.rating.stars || 0);
          setReview(data.rating.review || "");
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchRatings();
    fetchMyRating();
  }, [courseId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!myStars) {
      toast.error("Please select a rating");
      return;
    }

    try {
      setLoading(true);
      const data = await createOrUpdateRating({
        courseId,
        stars: myStars,
        review,
      });
      toast.success(data.message || "Rating submitted");
      fetchRatings();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to submit rating");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <h3 className="text-2xl font-bold text-white">Ratings & Reviews</h3>

      {user?.role === "learner" && isPaidBooking && (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => {
              const active = hovered >= star || myStars >= star;
              return (
                <button
                  type="button"
                  key={star}
                  onMouseEnter={() => setHovered(star)}
                  onMouseLeave={() => setHovered(0)}
                  onClick={() => setMyStars(star)}
                  className={`text-2xl transition ${
                    active ? "text-yellow-400" : "text-slate-500"
                  }`}
                >
                  <FiStar fill={active ? "currentColor" : "none"} />
                </button>
              );
            })}
          </div>

          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            rows="4"
            placeholder="Write your review"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400"
          />

          <button
            type="submit"
            disabled={loading}
            className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 font-semibold text-white disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Submit Review"}
          </button>
        </form>
      )}

      <div className="mt-8 space-y-4">
        {ratings.length === 0 ? (
          <p className="text-slate-400">No reviews yet.</p>
        ) : (
          ratings.map((item) => (
            <div
              key={item._id}
              className="rounded-2xl border border-white/10 bg-white/5 p-4"
            >
              <div className="flex items-center justify-between">
                <p className="font-semibold text-white">
                  {item.learner?.name || "Learner"}
                </p>
                <div className="flex gap-1 text-yellow-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FiStar
                      key={star}
                      fill={item.stars >= star ? "currentColor" : "none"}
                    />
                  ))}
                </div>
              </div>
              <p className="mt-2 text-sm text-slate-300">{item.review}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default RatingSection;