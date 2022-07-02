const useQuery = async (query) => {
  try {
    const res = await query;

    return { data: res.data, ok: true, message: null };
  } catch (error) {
    console.log("UseQuery error", error);
    return {
      data: null,
      ok: false,
      message: error?.response?.data?.message || "Something went wrong",
    };
  }
};

export default useQuery;
