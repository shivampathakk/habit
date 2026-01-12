import React from "react";
import { SafeAreaView, View } from "react-native";
import { Colors } from "../theme/colors";

export default function Screen({ children, style }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <View style={[{ flex: 1, paddingHorizontal: 16, paddingTop: 12 }, style]}>{children}</View>
    </SafeAreaView>
  );
}
