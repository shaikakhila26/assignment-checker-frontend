import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000" || "https://assignment-checker-backend.onrender.com"
});

export default API;