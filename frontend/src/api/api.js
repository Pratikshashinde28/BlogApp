import axios from "axios";

// Base URL of your backend
const API = axios.create({
  baseURL: "http://localhost:5000/api", // replace with backend URL
  headers: {
    "Content-Type": "application/json"
  }
});

// If you have token authentication, use interceptor
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token"); // if stored after login
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
