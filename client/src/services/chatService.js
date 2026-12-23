import axios from "axios";
import { API_BASE } from "./api";

const API = `${API_BASE}/api/chat`;

export const getChats = (userId) => {
  return axios.get(`${API}/${userId}`);
};