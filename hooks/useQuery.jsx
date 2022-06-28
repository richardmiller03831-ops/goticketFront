const useQuery = async (query) => {
  try {
    const res = await query;

    return { data: res.data, ok: true, message: null };
  } catch (error) {
    console.log("error", error);
    return { data: null, ok: false, message: "Something went wrong" };
  }
};

export default useQuery;
