import api from "./api";

export const updateCurrentUser = async (payload) => {
  const { data } = await api.put("/api/user/me", payload);
  return data;
};
