import { NotAuthorized } from "@/components/NotAuthorized";
import GlobalLoader from "@Components/GlobalLoader";
import useQuery from "@Hooks/useQuery";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import ProfileScreen, {
  ProfileScreenSkeleton,
} from "@Screens/Profile/ProfileScreen";
import { user as userRequest } from "@Server";
import React, { useEffect, useState } from "react";
import { View } from "react-native";
import Toast from "react-native-toast-message";

const ProfileContainer = () => {
  const [user, setUser] = useState(null);
  const [unathorized, setUnathorized] = useState(false);
  const [loading, setLoading] = useState(true);

  const navigation = useNavigation();

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data, ok, message, status } = await useQuery(
        userRequest.getUserProfile()
      );

      if (ok) {
        setUser(data);
        setLoading(false);
        return;
      }
      if (status === 401) {
        setUnathorized(true);
        setLoading(false);
        return;
      }
      setLoading(false);
      Toast.show({
        type: "error",
        text1: message,
      });
      navigation.navigate("TabNavigation");
    })();
  }, []);

  const logOut = async () => {
    await AsyncStorage.removeItem("accessToken");
  };

  if (loading) return <ProfileScreenSkeleton />;

  if (unathorized) {
    return (
      <View
        style={{
          height: "100%",
          alignItems: "center",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <NotAuthorized />
      </View>
    );
  }

  return <ProfileScreen user={user} logOut={logOut} />;
};

export default ProfileContainer;
