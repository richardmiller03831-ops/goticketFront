import React from 'react';
import { useEffect } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '@Screens/HomeScreen';
import TicketsScreen from '@Screens/Tikets/TicketsScreen';
import AppText from '@Components/AppText';

import ProfileContainer from '@Containers/Profile/ProfileContainer';
import { SvgXml } from 'react-native-svg';
import Events from '@Screens/Events/Events';

import events from '@/assets/svg/navigation/events.svg';
import eventsActive from '@/assets/svg/navigation/eventsActive.svg';
import tickets from '@/assets/svg/navigation/tickets.svg';
import ticketsActive from '@/assets/svg/navigation/ticketsActive.svg';
import profile from '@/assets/svg/navigation/profile.svg';
import profileActive from '@/assets/svg/navigation/profileActive.svg';
import home from '@/assets/svg/navigation/home.svg';
import activeIndicator from '@/assets/svg/navigation/activeIndicator.svg';
import homeActive from '@/assets/svg/navigation/homeActive.svg';
import { useNavigation } from '@react-navigation/native';
import messaging from '@react-native-firebase/messaging';
import { Dimensions, View } from 'react-native';

const DEVICE_WIDTH = Dimensions.get('window').width;

const Tab = createBottomTabNavigator();

const HomeIcon = ({ focused }) => (
  <TabBarIcon focused={focused} activeIcon={homeActive} defaultIcon={home} />
);

const TicketsIcon = ({ focused }) => (
  <TabBarIcon
    focused={focused}
    activeIcon={ticketsActive}
    defaultIcon={tickets}
  />
);

const EventsIcon = ({ focused }) => (
  <TabBarIcon
    focused={focused}
    activeIcon={eventsActive}
    defaultIcon={events}
  />
);

const ProfileIcon = ({ focused }) => (
  <TabBarIcon
    focused={focused}
    activeIcon={profileActive}
    defaultIcon={profile}
  />
);

const TabBarIcon = ({ focused, activeIcon, defaultIcon }) => (
  <View style={{ marginTop: 14 }}>
    {focused ? (
      <SvgXml width='20' height='20' xml={activeIcon} />
    ) : (
      <SvgXml width='20' height='20' xml={defaultIcon} />
    )}
  </View>
);

const TabBarLabel = ({ focused, text }) => (
  <View>
    <AppText
      style={{
        fontSize: 10,
        marginBottom: 10,
        color: focused ? '#4F4F4F' : '#BDBDBD',
      }}
    >
      {text}
    </AppText>
    {focused && (
      <View
        style={{
          display: 'flex',
          alignSelf: 'center',
          top: 16,
          position: 'absolute',
        }}
      >
        <SvgXml width='4' height='4' xml={activeIndicator} />
      </View>
    )}
  </View>
);

const TabNavigation = () => {
  const navigation = useNavigation();

  useEffect(() => {
    async function openNotification(message) {
      console.log('openNotification message', message);
      const { screen, ...params } = message.data;
      navigation.navigate(screen, params);
    }

    messaging().onNotificationOpenedApp(openNotification);
    messaging().getInitialNotification().then(openNotification);
  }, []);

  return (
    <Tab.Navigator
      initialRouteName='Home'
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          height: 64,
        },
      }}
    >
      <Tab.Screen
        name='Home'
        component={HomeScreen}
        options={() => ({
          tabBarLabel: ({ focused }) => (
            <TabBarLabel focused={focused} text={'Home'} />
          ),
          tabBarIcon: ({ focused }) => <HomeIcon focused={focused} />,
        })}
      />
      <Tab.Screen
        name='Tickets'
        component={TicketsScreen}
        options={() => ({
          tabBarLabel: ({ focused }) => (
            <TabBarLabel focused={focused} text={'Tickets'} />
          ),
          tabBarIcon: ({ focused }) => <TicketsIcon focused={focused} />,
        })}
      />
      <Tab.Screen
        name='Events'
        component={Events}
        options={() => ({
          tabBarLabel: ({ focused }) => (
            <TabBarLabel focused={focused} text={'Events'} />
          ),
          tabBarIcon: ({ focused }) => <EventsIcon focused={focused} />,
        })}
      />
      <Tab.Screen
        name='Profile'
        component={ProfileContainer}
        options={() => ({
          tabBarLabel: ({ focused }) => (
            <TabBarLabel focused={focused} text={'Profile'} />
          ),
          tabBarIcon: ({ focused }) => <ProfileIcon focused={focused} />,
        })}
      />
    </Tab.Navigator>
  );
};

export default TabNavigation;
