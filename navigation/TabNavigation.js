import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '@Screens/HomeScreen';
import TicketsScreen from '@Screens/TicketsScreen';
import AppText from '@Components/AppText';

import ProfileContainer from '@Containers/Profile/ProfileContainer';
import { SvgXml } from 'react-native-svg';
import tabNavigationStar from '@Assets/tabNavigationStar.svg';
import tabNavigationStarOn from '@Assets/tabNavigationStarOn.svg';
import { Text } from 'react-native';
import Events from '@Screens/Events/Events';
const Tab = createBottomTabNavigator();

const TabBarIcon = ({ focused }) =>
  focused ? (
    <SvgXml width='20' height='20' xml={tabNavigationStarOn} />
  ) : (
    <SvgXml width='20' height='20' xml={tabNavigationStar} />
  );

const TabNavigation = () => {
  return (
    <Tab.Navigator
      initialRouteName='Home'
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        name='Home'
        component={HomeScreen}
        options={() => ({
          tabBarLabel: ({ focused }) => {
            return (
              <AppText
                style={{ fontSize: 10, color: focused ? '#4F4F4F' : '#BDBDBD' }}
              >
                Home
              </AppText>
            );
          },
          tabBarIcon: ({ focused }) => <TabBarIcon focused={focused} />,
        })}
      />
      <Tab.Screen
        name='Tickets'
        component={TicketsScreen}
        options={() => ({
          tabBarLabel: ({ focused }) => (
            <AppText
              style={{ fontSize: 10, color: focused ? '#4F4F4F' : '#BDBDBD' }}
            >
              Tickets
            </AppText>
          ),
          tabBarIcon: ({ focused }) => <TabBarIcon focused={focused} />,
        })}
      />
      <Tab.Screen
        name='Events'
        component={Events}
        options={() => ({
          tabBarLabel: ({ focused }) => (
            <AppText
              style={{ fontSize: 10, color: focused ? '#4F4F4F' : '#BDBDBD' }}
            >
              Events
            </AppText>
          ),
          tabBarIcon: ({ focused }) => <TabBarIcon focused={focused} />,
        })}
      />
      <Tab.Screen
        name='Profile'
        component={ProfileContainer}
        options={() => ({
          tabBarLabel: ({ focused }) => (
            <AppText
              style={{ fontSize: 10, color: focused ? '#4F4F4F' : '#BDBDBD' }}
            >
              Profile
            </AppText>
          ),
          tabBarIcon: ({ focused }) => <TabBarIcon focused={focused} />,
        })}
      />
    </Tab.Navigator>
  );
};

export default TabNavigation;
