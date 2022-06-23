import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import SignIn from "./screens/SignInScreen";

const App = () => {
  return (
    <SafeAreaProvider>
      <SignIn />
      <StatusBar styles="auto" />
    </SafeAreaProvider>
  );
};

export default App;
