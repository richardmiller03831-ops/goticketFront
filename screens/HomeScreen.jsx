import { Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AppText from "../components/AppText";
// import TabNavigationStar from "./../assets/tabNavigationStar.svg";

const HomeScreen = () => {
  return (
    <SafeAreaView>
      <AppText>Home Screen</AppText>
      {/* <TabNavigationStar height={20} width={20} /> */}
    </SafeAreaView>
  );
};

export default HomeScreen;
