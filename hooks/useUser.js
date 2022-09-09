import { store, useSnapshot } from '@/globalState';
import useQuery from '@Hooks/useQuery';
import { user as userService } from '@/server';
import { actions } from '@/actions';
import { useEffect } from 'react';

export const getUser = (newUser = false) => {
  const snapshot = useSnapshot(store);

  const fetchData = async () => {
    const { ok, data, message } = await useQuery(userService.getUserProfile());
    if (!ok) {
      return;
    }
    actions.setUser(data);
    return data;
  };

  useEffect(() => {
    if (!snapshot.user || newUser) {
      fetchData();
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
}

const useUser = () => {
  const user = getUser();

  const isMe = (id) => {
    return user?.id === id;
  };

  return {
    isMe,
    getUser,
    setUser
  };
};

export default useUser;