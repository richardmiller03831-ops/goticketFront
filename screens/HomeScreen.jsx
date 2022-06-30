import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AppText from "../components/AppText";

const HomeScreen = () => {
  return (
    <SafeAreaView>
      <AppText weight={400}>Home Screen</AppText>
    </SafeAreaView>
  );
};

export default HomeScreen;
