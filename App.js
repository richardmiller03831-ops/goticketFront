import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import NetInfo from "@react-native-community/netinfo";
import { useEffect, useState } from "react";
import Toast from "react-native-toast-message";
import ErrorBoundary from "react-native-error-boundary";
import * as Location from "expo-location";

import {
  useFonts,
  Roboto_400Regular,
  Roboto_500Medium,
  Roboto_700Bold,
} from "@expo-google-fonts/roboto";

import NoInternetConnection from "./components/NoInternetConnection";
import GlobalLoader from "./components/GlobalLoader";
import SignInContainer from "./containers/SignInContainer";
import SignInConfirmContainer from "./containers/SignInConfirmContainer";
import SignUpProfileContainer from "./containers/SignUpProfileContainer";
import ErrorBoundaryContent from "./components/ErrorBoundaryContent";
import HomeScreen from "./screens/HomeScreen";
import ProfileScreen from "./screens/Profile/ProfileScreen";
import ProfileEdit from "./screens/Profile/ProfileEdit";
import { FollowingOrganizersList } from "./screens/FavOrganizers/FollowingOrganizersList";
// import { StateProvider } from "./globalState";

import { setToken } from "./token";
import AsyncStorage from "@react-native-async-storage/async-storage";
import TabNavigation from "./navigation/TabNavigation";
import { FollowingOrganizersEvents } from "./screens/FavOrganizers/FollowingOrganizersEvents";
import OrganizerProfile from "./screens/OrganizerProfile/OrganizerProfile";
import NotificationsScene from "./screens/Notifications/Notifications";

const Stack = createNativeStackNavigator();

const App = () => {
  const [connected, setConnected] = useState(null);
  const [hasToken, setHasToken] = useState(null);
  const [fontsLoaded] = useFonts({
    Roboto_400Regular,
    Roboto_500Medium,
    Roboto_700Bold,
  });

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setErrorMsg("Permission to access location was denied");
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      console.log("location", location);
    })();
  }, []);

  useEffect(() => {
    (async () => {
      await AsyncStorage.setItem(
        "accessToken",
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNjU2NzgxMTA5LCJleHAiOjE2NTczODU5MDl9.wo5pY0dHDx08pkODKh2CwKQDdQBD4pP7uakLiKB6fAQ"
      );
      const token = await AsyncStorage.getItem("accessToken").catch((err) =>
        console.log("App AsyncStorage error", err)
      );
      if (token) {
        setToken(token);
        setHasToken(true);
        return;
      }

      setHasToken(false);
    })();
  }, []);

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

  if (connected === null || !fontsLoaded || hasToken === null) {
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
    <ErrorBoundary FallbackComponent={ErrorBoundaryContent}>
      <SafeAreaProvider>
        {/* <StateProvider initialState={initialState} reducer={reducer}> */}
        <NavigationContainer theme={theme}>
          <Stack.Navigator
            screenOptions={{
              headerShown: false,
            }}
            // initialRouteName={hasToken ? "Profile" : "SignIn"}
            initialRouteName={"TabNavigation"}
          >
            <Stack.Screen name="Profile" component={ProfileScreen} />
            <Stack.Screen
              name="FollowingOrganizersList"
              component={FollowingOrganizersList}
            />
            <Stack.Screen
              name="OrganizerProfile"
              component={OrganizerProfile}
            />
            <Stack.Screen
              name="NotificationsScene"
              component={NotificationsScene}
            />
            <Stack.Screen
              name="FollowingOrganizersEvents"
              component={FollowingOrganizersEvents}
            />
            <Stack.Screen name="ProfileEdit" component={ProfileEdit} />
            <Stack.Screen name="TabNavigation" component={TabNavigation} />
            <Stack.Group>
              <Stack.Screen name="SignIn" component={SignInContainer} />
              <Stack.Screen
                name="SignInConfirm"
                component={SignInConfirmContainer}
              />
              <Stack.Screen
                name="SignInProfile"
                component={SignUpProfileContainer}
              />
            </Stack.Group>
          </Stack.Navigator>
          <StatusBar styles="auto" />
        </NavigationContainer>
        {/* </StateProvider> */}
        <Toast />
      </SafeAreaProvider>
    </ErrorBoundary>
  );
};

export default App;
