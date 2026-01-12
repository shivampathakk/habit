import React from "react";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { useSelector } from "react-redux";
import AuthStack from "./stacks/AuthStack";
import UserTabs from "./tabs/UserTabs";
import AdminTabs from "./tabs/AdminTabs";
import { Colors } from "../theme/colors";

const NavTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: Colors.bg,
    card: Colors.card,
    text: Colors.text,
    border: Colors.border,
    primary: Colors.primary,
  },
};

export default function RootNavigator() {
  const { isLoggedIn, role } = useSelector((s) => s.auth);

  return (
    <NavigationContainer theme={NavTheme}>
      {!isLoggedIn ? <AuthStack /> : role === "admin" ? <AdminTabs /> : <UserTabs />}
    </NavigationContainer>
  );
}
