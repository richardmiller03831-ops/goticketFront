import { store } from '@/globalState';

const setAccessToken = (token) => {
  store.accessToken = token;
};

const setAuthorized = (authorized) => {
  store.authorized = authorized;
};

const setFiltersForHome = (filters) => {
  store.filters = filters;
};

const setUserLocation = (location) => {
  store.userCurrentLocation = location;
}

const setUser = (user) => {
  store.user = user;
}

const setFavorites = (favorites) => {
  store.favorites = favorites;
}

const setSelectedAddress = (selectedAddress) => {
  store.selectedAddress = selectedAddress;
}

export const actions = {
  setAccessToken,
  setAuthorized,
  setFiltersForHome,
  setSelectedAddress,
  setUserLocation,
  setUser,
  setFavorites
};
