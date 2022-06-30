import SignUpProfileScreen from "../screens/SignUpProfileScreen";
import Toast from "react-native-toast-message";
import useQuery from "../hooks/useQuery";
import { auth } from "../server";
import { useNavigation } from "@react-navigation/native";

const SignUpProfileContainer = (
  name,
  surname,
  phone,
  email,
  bithdate,
  IDcode,
  instagram
) => {
  const handleSignUp = async (phoneNumber) => {
    const parsedPhoneNumber = libphonenumber.parseAndKeepRawInput(phoneNumber);
    const isValidNumber = libphonenumber.isValidNumber(parsedPhoneNumber);

    const navigation = useNavigation();

    if (!isValidNumber) {
      return Toast.show({
        type: "error",
        text1: "Number is not valid",
      });
    }

    const { ok, data, message } = await useQuery(
      auth.signUp(name, surname, phone, email, bithdate, IDcode, instagram)
    );

    if (!ok) {
      Toast.show({
        type: "error",
        text1: message,
      });
      return;
    }

    navigation.navigate("Home");
  };

  return <SignUpProfileScreen handleSignUp={handleSignUp} />;
};

export default SignUpProfileContainer;
