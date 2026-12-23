import axios from "axios";
import { API_BASE } from "./api";
const API = `${API_BASE}/api/auth`;

// Get chats of a user
export const getChats = (userId) => {
  return axios.get(`${API}/${userId}`);
};