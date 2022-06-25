import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View } from "react-native";

import SignInScreen from "./screens/SignInScreen";
import SignInConfirmScreen from "./screens/SignInConfirmScreen";
import SignInProfileScreen from "./screens/SignInProfileScreen";

const Stack = createNativeStackNavigator();

const App = () => {
  const theme = DefaultTheme;
  theme.colors.background = "#ffffff";

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={theme}>
        <Stack.Navigator initialRouteName="SignInProfile">
          {/* <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Home" }}
        /> */}
          <Stack.Screen
            name="SignIn"
            component={SignInScreen}
            options={{ title: "Sign in" }}
          />
          <Stack.Screen
            name="SignInConfirm"
            component={SignInConfirmScreen}
            options={{ title: "Sign in confirm" }}
          />
          <Stack.Screen
            name="SignInProfile"
            component={SignInProfileScreen}
            options={{ title: "Sign in personal info" }}
          />
        </Stack.Navigator>
        <StatusBar styles="auto" />
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;

{
  /* <View style={{ backgroundColor: "#FFFFFF" }}></View> */
}
{
  /* <SafeAreaProvider>
    </SafeAreaProvider>
   */
}
