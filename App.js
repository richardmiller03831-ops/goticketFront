import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View } from "react-native";

import SignIn from "./screens/SignInScreen";

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <SafeAreaProvider>
      <View style={{ backgroundColor: "#FFFFFF" }}>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Sign in">
            <Stack.Screen
              name="Sign in"
              component={SignIn}
              options={{ title: "Sign in" }}
            />
          </Stack.Navigator>
          <StatusBar styles="auto" />
        </NavigationContainer>
      </View>
    </SafeAreaProvider>
  );
};

export default App;
