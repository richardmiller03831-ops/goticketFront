import { proxy, useSnapshot as valtioUseSnapshot } from 'valtio';

export const store = proxy({
  userCurrentLocation: null,
  authorized: null,
  accessToken: null,
});

export const useSnapshot = valtioUseSnapshot;
