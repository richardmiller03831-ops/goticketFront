import { store, useSnapshot } from '@/globalState';
import useQuery from '@Hooks/useQuery';
import { user as userService } from '@/server';
import { actions } from '@/actions';
import { useEffect } from 'react';

const getUser = () => {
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
    if (!snapshot.user) {
      fetchData();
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
    getUser
  };
};

export default useUser;