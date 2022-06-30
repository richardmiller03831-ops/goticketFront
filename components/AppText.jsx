import { useMemo } from "react";
import { StyleSheet, Text } from "react-native";

const AppText = ({ weight, children }) => {
  const fontFamily = {
    400: "Roboto_400Regular",
    500: "Roboto_500Medium",
    700: "Roboto_700Bold",
  };

  const componentStyle = useMemo(() => ({
    fontFamily: fontFamily[weight || 400],
  }));

  return <Text style={componentStyle}>{children}</Text>;
};

export default AppText;
