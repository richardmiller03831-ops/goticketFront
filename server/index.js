import axios from "axios";

axios.defaults.baseURL = "http://localhost:5000";

const auth = {
  getCode: async (phone) => await axios.post("/auth/send-code", { phone }),
  login: async (phone, code) =>
    await axios.post("/auth/login", { phone, code }),
  register: async (name, surname, phone, email, bithdate, IDcode, instagram) =>
    await axios.post("/auth/register", {
      name,
      surname,
      phone,
      email,
      bithdate,
      IDcode,
      instagram,
    }),
};

export { auth };
