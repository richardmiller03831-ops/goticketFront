let token = "";

const setToken = (newToken) => (token = newToken);

const getToken = () => token;

export default { setToken, getToken };
