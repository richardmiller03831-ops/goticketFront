import { store, useSnapshot } from '@/globalState';
import useQuery from '@Hooks/useQuery';
import { user as userService } from '@/server';
import { actions } from '@/actions';
import { useEffect } from 'react';

export const getAndSetUser = async () => {
  const { ok, data, message } = await useQuery(userService.getUserProfile());
  if (!ok) {
    return;
  }
  actions.setUser(data);
  return data;
};

export const getUser = (newUser = false) => {
  const snapshot = useSnapshot(store);

  useEffect(() => {
    if (!snapshot.user || newUser) {
      getAndSetUser();
    }
  }, []);

  return snapshot.user;
};

const setUser = async () => {
  const { ok, data, message } = await useQuery(userService.getUserProfile());
  if (!ok) {
    return;
  }
  actions.setUser(data);
  return data;
};

const useUser = () => {
  const user = getUser();

  const isMe = (id) => {
    return user?.id === id;
  };

  return {
    isMe,
    getUser,
    setUser,
  };
};

export default useUser;
