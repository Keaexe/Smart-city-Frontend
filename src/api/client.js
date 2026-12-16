import axios from "axios"
import { API_PATH } from "../constants"

export const axiosBasedAPI = axios.create({
    baseURL: API_PATH,
    timeout:10000,
})

// https://axios.rest/pages/advanced/authentication.html
axiosBasedAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token && config.url !== "/login") {
    config.headers.set("Authorization", `Bearer ${token}`);
  }
  return config;
});


