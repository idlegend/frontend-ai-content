import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const generateContent = async (prompt: string) => {
  const res = await axios.post(`${API_URL}/generate`, { prompt }, { withCredentials: true });
  return res.data;
};


export default axios.create({
    baseURL: API_URL,
    withCredentials: true
  });