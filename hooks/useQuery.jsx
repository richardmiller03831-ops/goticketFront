import React from "react";
import { setToken } from "@/token";
import AsyncStorage from "@react-native-async-storage/async-storage";

const useQuery = async (query) => {
  try {
    const res = await query;

    return { data: res.data, ok: true, message: null };
  } catch (error) {
    if (error?.response?.status === 401) {
      AsyncStorage.removeItem("accessToken");
      setToken("");
    }

    return {
      data: null,
      ok: false,
      message: error?.response?.data?.message || "Something went wrong",
    };
  }
};

export default useQuery;
