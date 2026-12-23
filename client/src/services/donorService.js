import axios from "axios";
import { API_BASE } from "./api";
const API = `${API_BASE}/api/auth`;

export const getDonorByUserId = (userId) => {
  return axios.get(`${API}/user/${userId}`);
};