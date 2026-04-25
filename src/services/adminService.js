import api from "./api";

export const getAllUsersAdmin = async () => {
  const { data } = await api.get("/api/admin/users");
  return data;
};

export const getAllCoursesAdmin = async () => {
  const { data } = await api.get("/api/admin/courses");
  return data;
};

export const getAllBookingsAdmin = async () => {
  const { data } = await api.get("/api/admin/bookings");
  return data;
};

export const deleteUserAdmin = async (id) => {
  const { data } = await api.delete(`/api/admin/users/${id}`);
  return data;
};

export const deleteCourseAdmin = async (id) => {
  const { data } = await api.delete(`/api/admin/courses/${id}`);
  return data;
};

export const deleteBookingAdmin = async (id) => {
  const { data } = await api.delete(`/api/admin/bookings/${id}`);
  return data;
};
