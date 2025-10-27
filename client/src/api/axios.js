// src/api/axios.js
import axios from "axios";

const token = localStorage.getItem("token"); // JWT token

const api = axios.create({
  baseURL: "http://localhost:5000/api", // Backend base URL
  headers: {
    "Content-Type": "application/json",
    Authorization: token ? `Bearer ${token}` : "",
  },
});

export default api;
