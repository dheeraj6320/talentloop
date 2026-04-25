import api from "./api";

export const getAllMentors = async () => {
  const { data } = await api.get("/api/mentors");
  return data;
};

export const getSingleMentor = async (id) => {
  const { data } = await api.get(`/api/mentors/${id}`);
  return data;
};

export const createMentorProfile = async (mentorData) => {
  const { data } = await api.post("/api/mentors", mentorData);
  return data;
};

export const getMyMentorProfile = async () => {
  const { data } = await api.get("/api/mentors/me");
  return data;
};