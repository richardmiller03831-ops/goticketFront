import GlobalLoader from "@Components/GlobalLoader";
import useQuery from "@Hooks/useQuery";
import { useNavigation } from "@react-navigation/native";
import ProfileScreen, {
  ProfileScreenSkeleton,
} from "@Screens/Profile/ProfileScreen";
import { user as userRequest } from "@Server";
import React, { useEffect, useState } from "react";
import Toast from "react-native-toast-message";

const ProfileContainer = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data, ok, message } = await useQuery(
        userRequest.getUserProfile()
      );

      if (ok) {
        console.log("data", data);
        setUser(data);
        setLoading(false);
      } else {
        Toast.show({
          type: "error",
          text1: message,
        });
        setLoading(false);
        navigation.navigate("TabNavigation");
      }
    })();
  }, []);

  if (loading) return <ProfileScreenSkeleton />;

  if (!user) {
    return null;
  }

  return <ProfileScreen user={user} />;
};

export default ProfileContainer;
