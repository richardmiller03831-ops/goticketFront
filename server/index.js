import axios from "axios";

axios.defaults.baseURL = "https://go-ticket-back.herokuapp.com";

const auth = {
  getCode: async (phone) => await axios.post("/auth/send-code", { phone }),
  signIn: async (phone, code) =>
    await axios.post("/auth/login", { phone, code }),
  signUp: async (name, surname, phone, email, bithdate, IDcode, instagram) =>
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
