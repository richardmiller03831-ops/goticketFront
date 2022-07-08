import React from "react";
import { setToken } from "@/token";

const useQuery = async (query) => {
  try {
    const res = await query;

    return { data: res.data, ok: true, message: null };
  } catch (error) {
    setToken("");
    return {
      data: null,
      ok: false,
      message: error?.response?.data?.message || "Something went wrong",
    };
  }
};

export default useQuery;
