import { store } from "@/globalState";

const setAccessToken = (token) => {
  store.accessToken = token;
};

const setAuthorized = (authorized) => {
  store.authorized = authorized;
};

export const actions = {
  setAccessToken,
  setAuthorized,
};
