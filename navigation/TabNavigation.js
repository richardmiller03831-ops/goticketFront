import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "@Screens/HomeScreen";
import AppText from "@Components/AppText";

import ProfileContainer from "@Containers/Profile/ProfileContainer";
import { SvgXml } from "react-native-svg";
import tabNavigationStar from "@Assets/tabNavigationStar.svg";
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
            <SvgXml width="20" height="20" xml={tabNavigationStar} />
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
            <SvgXml width="20" height="20" xml={tabNavigationStar} />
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
            <SvgXml width="20" height="20" xml={tabNavigationStar} />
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
            <SvgXml width="20" height="20" xml={tabNavigationStar} />
          ),
        })}
      />
    </Tab.Navigator>
  );
};

export default TabNavigation;
