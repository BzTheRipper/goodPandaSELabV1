import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true, // কুকি পাঠানো ও গ্রহণের জন্য
});