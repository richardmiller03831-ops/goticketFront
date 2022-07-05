import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "@Screens/HomeScreen";
import navigationIcon from "@Assets/navigationIcon.png";
import activeNavigateIon from "@Assets/activeNavigateIon.png";
import { Image } from "react-native";
import AppText from "@Components/AppText";

import ProfileContainer from "@Containers/Profile/ProfileContainer";
const Tab = createBottomTabNavigator();

const TabNavigation = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={() => ({
          tabBarLabel: ({ focused }) => (
            <AppText
              style={{ fontSize: 10, color: focused ? "#4F4F4F" : "#BDBDBD" }}
            >
              Home
            </AppText>
          ),
          tabBarIcon: ({ focused }) => (
            <Image
              source={focused ? activeNavigateIon : navigationIcon}
              style={{ width: 20, height: 20 }}
            />
          ),
        })}
      />
      <Tab.Screen
        name="Tickets"
        component={HomeScreen}
        options={() => ({
          tabBarLabel: ({ focused }) => (
            <AppText
              style={{ fontSize: 10, color: focused ? "#4F4F4F" : "#BDBDBD" }}
            >
              Tickets
            </AppText>
          ),
          tabBarIcon: ({ focused }) => (
            <Image
              source={focused ? activeNavigateIon : navigationIcon}
              style={{ width: 20, height: 20 }}
            />
          ),
        })}
      />
      <Tab.Screen
        name="Events"
        component={HomeScreen}
        options={() => ({
          tabBarLabel: ({ focused }) => (
            <AppText
              style={{ fontSize: 10, color: focused ? "#4F4F4F" : "#BDBDBD" }}
            >
              Events
            </AppText>
          ),
          tabBarIcon: ({ focused }) => (
            <Image
              source={focused ? activeNavigateIon : navigationIcon}
              style={{ width: 20, height: 20 }}
            />
          ),
        })}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileContainer}
        options={() => ({
          tabBarLabel: ({ focused }) => (
            <AppText
              style={{ fontSize: 10, color: focused ? "#4F4F4F" : "#BDBDBD" }}
            >
              Profile
            </AppText>
          ),
          tabBarIcon: ({ focused }) => (
            <Image
              source={focused ? activeNavigateIon : navigationIcon}
              style={{ width: 20, height: 20 }}
            />
          ),
        })}
      />
    </Tab.Navigator>
  );
};

export default TabNavigation;
