import axios from "axios";
import { API_BASE } from "./api";
const API = `${API_BASE}/api/auth`;

export const sendRequest = (requestData) => {
  return axios.post(`${API}/send`, requestData);
};

export const getDonorRequests = (donorId) => {
  return axios.get(`${API}/${donorId}`);
};

export const updateRequestStatus = (requestId, status) => {
  return axios.put(
    `${API}/status/${requestId}`,
    { status }
  );
};