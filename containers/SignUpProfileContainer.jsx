import SignUpProfileScreen from "../screens/SignUpProfileScreen";
import Toast from "react-native-toast-message";
import useQuery from "../hooks/useQuery";
import { auth } from "../server";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import isValid from "../helpers/isValid";
import { useEffect } from "react";

const SignUpProfileContainer = () => {
  const phoneNumber = route.params?.phoneNumber;

  const navigation = useNavigation();

  useEffect(() => {
    if (!phoneNumber) {
      navigation.navigate("SignIn");
    }
  }, [phoneNumber]);

  const handleSignUp = async (
    name,
    surname,
    email,
    birthday,
    IDcode,
    instagram,
    sex
  ) => {
    if (!name || !surname) {
      Toast.show({
        type: "error",
        text1: "Name and surname is required",
      });
      return;
    }

    if (email && !isValid.email(email)) {
      Toast.show({
        type: "error",
        text1: "Write correct email",
      });
    }

    const { ok, data, message } = await useQuery(
      auth.signUp(
        name,
        surname,
        phoneNumber,
        email,
        birthday,
        IDcode,
        instagram,
        sex
      )
    );

    if (!ok) {
      Toast.show({
        type: "error",
        text1: message,
      });
      return;
    }

    await AsyncStorage.setItem("accessToken", data.token);

    navigation.navigate("Home");
  };

  return <SignUpProfileScreen handleSignUp={handleSignUp} />;
};

export default SignUpProfileContainer;
