import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost/PMS",
  withCredentials: true
});

// 🔥 AUTO logout on session expiry
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.status === 401) {
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default api;
