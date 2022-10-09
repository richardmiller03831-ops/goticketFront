import { store, useSnapshot } from '@/globalState';
import makeQuery from '@/helpers/makeQuery';
import { user as userService } from '@/server';
import { actions } from '@/actions';
import { useEffect } from 'react';

export const getAndSetUser = async () => {
  const { ok, data, message } = await makeQuery(userService.getUserProfile());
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

const useUser = () => {
  const user = getUser();

  const isMe = (id) => {
    return user?.id === id;
  };

  return {
    isMe,
    getUser,
    setUser: getAndSetUser,
  };
};

export default useUser;
