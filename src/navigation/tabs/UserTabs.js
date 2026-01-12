import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/Ionicons";
import HabitStack from "../stacks/HabitStack";
import AnalyticsScreen from "../../screens/analytics/AnalyticsScreen";
import ProfileScreen from "../../screens/profile/ProfileScreen";
import HabitFormScreen from "../../screens/habits/HabitFormScreen";
import { Colors } from "../../theme/colors";

const Tab = createBottomTabNavigator();

export default function UserTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.card2,
          borderTopColor: Colors.border,
          height: 62,
          paddingBottom: 10,
          paddingTop: 10,
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: "rgba(229,231,235,0.55)",
        tabBarIcon: ({ color, size }) => {
          const map = {
            Home: "list-outline",
            Analytics: "pie-chart-outline",
            Create: "add-circle-outline",
            Profile: "person-outline",
          };
          return <Icon name={map[route.name]} size={route.name === "Create" ? 28 : size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HabitStack} />
      <Tab.Screen name="Analytics" component={AnalyticsScreen} />
      <Tab.Screen name="Create" component={HabitFormScreen} initialParams={{ mode: "create" }} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
