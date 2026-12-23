import axios from "axios";
import { API_BASE } from "./api";

const API = `${API_BASE}/api/messages`;

export const sendMessage = (messageData) => {
  return axios.post(`${API}/send`, messageData);
};

export const getMessages = (chatId) => {
  return axios.get(`${API}/${chatId}`);
};