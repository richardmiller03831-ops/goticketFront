import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import ProfileScreen from "../screens/Profile/ProfileScreen";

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
        // screenOptions={() => ({
        //   tabBarIcon: () => (
        //     <Image
        //       source={tabNavigationStar}
        //       style={{ height: 20, width: 20 }}
        //     />
        //   ),
        // })}
        name="Home"
        component={HomeScreen}
      />
      <Tab.Screen name="Tickets" component={HomeScreen} />
      <Tab.Screen name="Events" component={HomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default TabNavigation;
