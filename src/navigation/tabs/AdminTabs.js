import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/Ionicons";
import AdminDashboardScreen from "../../screens/admin/AdminDashboardScreen";
import AdminUsersScreen from "../../screens/admin/AdminUsersScreen";
import ProfileScreen from "../../screens/profile/ProfileScreen";
import { Colors } from "../../theme/colors";

const Tab = createBottomTabNavigator();

export default function AdminTabs() {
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
            Dashboard: "speedometer-outline",
            Users: "people-outline",
            Profile: "person-outline",
          };
          return <Icon name={map[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={AdminDashboardScreen} />
      <Tab.Screen name="Users" component={AdminUsersScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
