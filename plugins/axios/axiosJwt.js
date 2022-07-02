import axios from "axios";
import { getToken } from "../../token";

const setTokenOnSubmit = (req) => {
  const token = getToken();

  console.log("setTokenOnSubmit", token);
  req.headers["Authorization"] = `Bearer ${token}`;
  return req;
};

const axiosInstance = axios.create({
  baseURL: "https://go-ticket-back.herokuapp.com",
});

axiosInstance.interceptors.request.use(setTokenOnSubmit);

export default axiosInstance;
