import axiosClient from "../utils/axiosClient";
//  const res = await axiosClient.get("/teacher/classes"); // baseURL + token auto attach
export const login = async (email, password) => {
  const { data } = await axiosClient.post("/auth/login", { email, password });
  // data = { message, token, user: { id, name, email, role, ... } }
  return data;
};

export const register = async (payload) => {
  const { data } = await axiosClient.post("/auth/register", payload);
  return data;
};