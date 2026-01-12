import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HabitListScreen from "../../screens/habits/HabitListScreen";
import HabitDetailScreen from "../../screens/habits/HabitDetailScreen";
import HabitFormScreen from "../../screens/habits/HabitFormScreen";

const Stack = createNativeStackNavigator();

export default function HabitStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HabitList" component={HabitListScreen} />
      <Stack.Screen name="HabitDetail" component={HabitDetailScreen} />
      <Stack.Screen name="HabitForm" component={HabitFormScreen} />
    </Stack.Navigator>
  );
}
