import axios from "axios";
import { API_BASE } from "./api";
const API = `${API_BASE}/api/auth`;

// Send Message
export const sendMessage = (messageData) => {
  return axios.post(`${API}/send`, messageData);
};

// Get Messages of a Chat
export const getMessages = (chatId) => {
  return axios.get(`${API}/${chatId}`);
};