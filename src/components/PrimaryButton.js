import React from "react";
import { TouchableOpacity, Text } from "react-native";
import { Colors } from "../theme/colors";

export default function PrimaryButton({ title, onPress, disabled, variant = "primary" }) {
  const bg =
    variant === "danger" ? Colors.danger : variant === "ghost" ? "transparent" : Colors.primary;
  const border = variant === "ghost" ? Colors.border : "transparent";
  const text = variant === "ghost" ? Colors.text : "#0B0F1A";

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={{
        height: 48,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: disabled ? "rgba(255,255,255,0.15)" : bg,
        borderWidth: 1,
        borderColor: border,
      }}
    >
      <Text style={{ color: text, fontWeight: "900" }}>{title}</Text>
    </TouchableOpacity>
  );
}
