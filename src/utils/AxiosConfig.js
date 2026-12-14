import axios from "axios";
import CheckToken from "./CheckToken";

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const api = axios.create({
    baseURL: baseURL
});

api.interceptors.request.use((config) => {
    const token = CheckToken(config.url);

    if (token) {
        config.headers.Authorization = "Bearer " + token;
    }

    return config;
});

export default api;
export { baseURL };