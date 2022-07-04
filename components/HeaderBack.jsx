import { Image, Pressable } from "react-native";
import arrowBack from "../assets/arrowBack.png";

export const HeaderBack = ({ navigation, onBack }) => {
  const onClick = () => {
    if (onBack) return onBack();
    navigation.back();
  };
  return (
    <Pressable onPress={onClick}>
      <Image source={arrowBack} />
    </Pressable>
  );
};
