import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const getPlans = async () => {
  const res = await axios.get(`${API_URL}/plans`, { withCredentials: true });
  return res.data;
};