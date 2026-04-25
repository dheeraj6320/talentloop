import api from "./api";

export const getAllCourses = async () => {
  const { data } = await api.get("/api/courses");
  return data;
};

export const getSingleCourse = async (id) => {
  const { data } = await api.get(`/api/courses/${id}`);
  return data;
};
export const createCourse = async (courseData) => {
  const { data } = await api.post("/api/courses", courseData);
  return data;
};
export const getMyCourses = async () => {
  const { data } = await api.get("/api/courses/my-courses");
  return data;
};
export const updateCourse = async (id, payload) => {
  const { data } = await api.put(`/api/courses/${id}`, payload);
  return data;
};

export const deleteCourse = async (id) => {
  const { data } = await api.delete(`/api/courses/${id}`);
  return data;
};