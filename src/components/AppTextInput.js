import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { Colors } from "../theme/colors";

export default function AppTextInput({
  label,
  error,
  isPassword,
  value,
  onChangeText,
  onBlur,
  placeholder,
  editable = true,
  keyboardType,
  rightIcon,
  onRightIconPress,
}) {
  const [secure, setSecure] = useState(!!isPassword);

  return (
    <View style={{ marginBottom: 12 }}>
      {!!label && <Text style={{ marginBottom: 6, color: Colors.muted, fontWeight: "800" }}>{label}</Text>}

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          borderWidth: 1,
          borderColor: error ? Colors.danger : Colors.border,
          borderRadius: 14,
          paddingHorizontal: 12,
          height: 48,
          backgroundColor: editable ? Colors.card : "rgba(255,255,255,0.06)",
        }}
      >
        <TextInput
          style={{ flex: 1, color: Colors.text }}
          value={value}
          onChangeText={onChangeText}
          onBlur={onBlur}
          placeholder={placeholder}
          placeholderTextColor={"rgba(229,231,235,0.45)"}
          editable={editable}
          secureTextEntry={secure}
          autoCapitalize="none"
          keyboardType={keyboardType}
        />

        {rightIcon ? (
          <TouchableOpacity onPress={onRightIconPress}>
            <Icon name={rightIcon} size={20} color={Colors.text} />
          </TouchableOpacity>
        ) : null}

        {isPassword && (
          <TouchableOpacity onPress={() => setSecure((s) => !s)} style={{ marginLeft: 10 }}>
            <Icon name={secure ? "eye-off-outline" : "eye-outline"} size={20} color={Colors.text} />
          </TouchableOpacity>
        )}
      </View>

      {!!error && <Text style={{ marginTop: 6, color: Colors.danger }}>{error}</Text>}
    </View>
  );
}
