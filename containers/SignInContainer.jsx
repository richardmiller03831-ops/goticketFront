import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

import useQuery from "../hooks/useQuery";
import SignIn from "../screens/SignInScreen";
import { auth } from "../server";

const SignInContainer = () => {
  const navigation = useNavigation();

  const handleGetCode = async (phoneNumber) => {
    try {
      const { ok, data, message } = await useQuery(auth.getCode(phoneNumber));

      if (ok) {
        Toast.show({
          type: "success",
          text1: "Hello",
          text2: "This is some something 👋",
        });

        navigation.navigate("SignInConfirm", { phoneNumber });
      }
    } catch (error) {
      console.log("error", error);
    }
  };

  return <SignIn handleGetCode={handleGetCode} />;
};

export default SignInContainer;
