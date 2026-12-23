import axios from "axios";
import { API_BASE } from "./api";

const API = `${API_BASE}/api/notifications`;

export const getNotifications = (userId) => {
  return axios.get(`${API}/${userId}`);
};