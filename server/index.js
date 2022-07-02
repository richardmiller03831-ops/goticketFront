import axios from "axios";

import axiosJwt from "../plugins/axios/axiosJwt";

axios.defaults.baseURL = "https://go-ticket-back.herokuapp.com";

const auth = {
  getCode: async (phone) => await axios.post("/auth/send-code", { phone }),
  signIn: async (phone, code) =>
    await axios.post("/auth/login", { phone, code }),
  signUp: async (name, surname, phone, email, birthday, IDcode, instagram) =>
    await axios.post("/auth/register", {
      name,
      surname,
      phone,
      email,
      birthday,
      IDcode,
      instagram,
    }),
};

const user = {
  getUser: async (id) => await axios.get(`/user/${id}`),
  getUserProfile: async () => await axiosJwt.get(`/user/profile`),
};

export { auth, user };
