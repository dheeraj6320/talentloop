import api from "./api";

export const createOrUpdateRating = async (payload) => {
  const { data } = await api.post("/api/ratings", payload);
  return data;
};

export const getCourseRatings = async (courseId) => {
  const { data } = await api.get(`/api/ratings/course/${courseId}`);
  return data;
};

export const getMyCourseRating = async (courseId) => {
  const { data } = await api.get(`/api/ratings/my/${courseId}`);
  return data;
};
