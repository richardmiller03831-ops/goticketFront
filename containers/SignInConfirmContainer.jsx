import { useNavigation } from "@react-navigation/native";
import { useEffect } from "react";
import useQuery from "../hooks/useQuery";
import SignInConfirmScreen from "../screens/SignInConfirmScreen";
import { auth } from "../server";

const SignInConfirmContainer = ({ route }) => {
  const { phoneNumber } = route.params;

  const navigation = useNavigation();

  useEffect(() => {
    if (!phoneNumber) {
      navigation.navigate("SignIn");
    }
  }, [phoneNumber]);

  const handleConfirm = async (code) => {
    const { ok, data, message } = await useQuery(auth.login(code));

    if (ok) {
      navigation.navigate("SignInProfile");
    }
  };

  const handleResendCode = async () => {
    const { ok, data, message } = await useQuery(auth.getCode(phoneNumber));

    if (ok) {
      console.log("ok");
    }
  };

  return (
    <SignInConfirmScreen
      handleConfirm={handleConfirm}
      phoneNumber={phoneNumber}
    />
  );
};

export default SignInConfirmContainer;
