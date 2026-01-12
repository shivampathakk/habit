import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { Colors } from "../theme/colors";
import Badge from "./Badge";

export default function HabitCard({
  habit,
  todayDone,
  streak,
  onPress,
  onToggle,
  onEdit,
  onDelete,
}) {
  const titleStyle = {
    color: Colors.text,
    fontSize: 16,
    fontWeight: "900",
    textDecorationLine: todayDone ? "line-through" : "none",
    opacity: todayDone ? 0.55 : 1,
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      style={{
        backgroundColor: Colors.card,
        borderRadius: 18,
        padding: 14,
        borderWidth: 1,
        borderColor: Colors.border,
        marginBottom: 12,
        opacity: todayDone ? 0.75 : 1,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "flex-start" }}>
        <TouchableOpacity onPress={onToggle} style={{ marginRight: 12, marginTop: 2 }}>
          <Icon
            name={todayDone ? "checkmark-circle" : "ellipse-outline"}
            size={26}
            color={todayDone ? Colors.primary : "rgba(229,231,235,0.35)"}
          />
        </TouchableOpacity>

        <View style={{ flex: 1 }}>
          <Text style={titleStyle}>{habit.title}</Text>

          <View style={{ flexDirection: "row", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
            <Badge label={habit.frequency?.toUpperCase()} type={"pending"} />
            <Badge label={habit.priority?.toUpperCase()} type={habit.priority} />
            <Badge label={todayDone ? "DONE" : "PENDING"} type={todayDone ? "done" : "pending"} />
            <Badge label={`🔥 ${streak}`} type={"pending"} />
          </View>
        </View>

        <View style={{ flexDirection: "row", gap: 10, marginLeft: 8 }}>
          <TouchableOpacity onPress={onEdit}>
            <Icon name="create-outline" size={20} color={Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity onPress={onDelete}>
            <Icon name="trash-outline" size={20} color={Colors.danger} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}
