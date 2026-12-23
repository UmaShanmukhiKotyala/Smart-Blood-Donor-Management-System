import axios from "axios";
import { API_BASE } from "./api";
const API = axios.create({
  baseURL: `${API_BASE}/api/auth`,
});

export const registerUser = (userData) => {
  return API.post("/register", userData);
};

export const loginUser = (userData) => {
  return API.post("/login", userData);
};