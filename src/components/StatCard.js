import React from "react";
import { View, Text } from "react-native";
import { Colors } from "../theme/colors";

export default function StatCard({ title, value, subtitle }) {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Colors.card,
        borderRadius: 18,
        padding: 14,
        borderWidth: 1,
        borderColor: Colors.border,
      }}
    >
      <Text style={{ color: Colors.muted, fontWeight: "900" }}>{title}</Text>
      <Text style={{ color: Colors.text, fontSize: 22, fontWeight: "900", marginTop: 8 }}>{value}</Text>
      {!!subtitle && <Text style={{ color: Colors.muted, marginTop: 6 }}>{subtitle}</Text>}
    </View>
  );
}
