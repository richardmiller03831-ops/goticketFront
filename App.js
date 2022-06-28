import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import NetInfo from "@react-native-community/netinfo";
import { useEffect, useState } from "react";
import Toast from "react-native-toast-message";

import NoInternetConnection from "./components/NoInternetConnection";
import GlobalLoader from "./components/GlobalLoader";
import SignInContainer from "./containers/SignInContainer";
import SignInConfirmContainer from "./containers/SignInConfirmContainer";
import SignUpProfileContainer from "./containers/SignUpProfileContainer";
// import { StateProvider } from "./globalState";

const Stack = createNativeStackNavigator();

const App = () => {
  const [connected, setConnected] = useState(null);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setConnected(state.isConnected);
    });

    return () => {
      unsubscribe();
    };
  });

  const theme = DefaultTheme;
  theme.colors.background = "#ffffff";

  if (connected === null) {
    return <GlobalLoader />;
  }

  if (connected === false) {
    return <NoInternetConnection />;
  }

  // const initialState = {
  //   authUserPhone: null,
  // };

  // const reducer = (state, action) => {
  //   switch (action.type) {
  //     case "AUTH_USER_PHONE":
  //       return { ...state, authUserPhone: action.payload };

  //     default:
  //       return state;
  //   }
  // };

  return (
    <SafeAreaProvider>
      {/* <StateProvider initialState={initialState} reducer={reducer}> */}
      <NavigationContainer theme={theme}>
        <Stack.Navigator initialRouteName="SignIn">
          {/* <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Home" }}
        /> */}
          <Stack.Screen
            name="SignIn"
            component={SignInContainer}
            options={{ title: "Sign in" }}
          />
          <Stack.Screen
            name="SignInConfirm"
            component={SignInConfirmContainer}
            options={{ title: "Sign in confirm" }}
          />
          <Stack.Screen
            name="SignInProfile"
            component={SignUpProfileContainer}
            options={{ title: "Sign in personal info" }}
          />
        </Stack.Navigator>
        <StatusBar styles="auto" />
      </NavigationContainer>
      {/* </StateProvider> */}
      <Toast />
    </SafeAreaProvider>
  );
};

export default App;
