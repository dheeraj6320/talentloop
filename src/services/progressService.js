import api from "./api";

export const getMyProgress = async () => {
  const { data } = await api.get("/api/progress/my");
  return data;
};

export const updateProgress = async (payload) => {
  const { data } = await api.post("/api/progress", payload);
  return data;
};

export const getMentorProgress = async () => {
  const { data } = await api.get("/api/progress/mentor");
  return data;
};