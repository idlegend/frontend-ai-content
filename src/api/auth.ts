import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const login = async (email: string, password: string) => {
  const res = await axios.post(`${API_URL}/auth/login`, { email, password }, { withCredentials: true });
  return res.data;
};

export const signup = async (email: string, password: string) => {
  const res = await axios.post(`${API_URL}/auth/signup`, { email, password });
  return res.data;
};
