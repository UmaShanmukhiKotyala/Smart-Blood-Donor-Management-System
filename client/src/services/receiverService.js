import axios from "axios";
import { API_BASE } from "./api";
const API_URL = `${API_BASE}/api/auth`;

export const registerReceiver = (receiverData) => {
  return axios.post(`${API_URL}/register`, receiverData);
};