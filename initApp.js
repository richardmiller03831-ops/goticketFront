import jwtDecode from "jwt-decode";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { setToken } from "./token";

const initApp = async () => {
  const token = await AsyncStorage.getItem("accessToken").catch((err) => {
    console.log("initApp AsyncStorage error:", err);
  });

  const decodedToken = await jwtDecode(token);

  if (decodedToken.exp > Date.now() / 1000) {
    setToken(token);
  }

  return { token };
};

export default initApp;
