import React from "react";
import { View, Text } from "react-native";
import { Colors } from "../theme/colors";

const tone = {
  high: Colors.danger,
  medium: Colors.warn,
  low: Colors.info,
  done: Colors.primary,
  pending: "rgba(229,231,235,0.35)",
};

export default function Badge({ label, type }) {
  return (
    <View
      style={{
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 999,
        backgroundColor: "rgba(255,255,255,0.06)",
        borderWidth: 1,
        borderColor: tone[type] || Colors.border,
      }}
    >
      <Text style={{ color: tone[type] || Colors.text, fontWeight: "900", fontSize: 12 }}>
        {label}
      </Text>
    </View>
  );
}
