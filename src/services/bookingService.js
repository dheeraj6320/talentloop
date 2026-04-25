import api from "./api";

export const createBooking = async (courseId) => {
  const { data } = await api.post("/api/bookings", { courseId });
  return data;
};

export const getMyBookings = async () => {
  const { data } = await api.get("/api/bookings/my");
  return data;
};

export const getMentorBookings = async () => {
  const { data } = await api.get("/api/bookings/mentor");
  return data;
};