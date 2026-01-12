import React from "react";
import { Modal, View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Colors } from "../theme/colors";
import PrimaryButton from "./PrimaryButton";

function Chip({ label, active, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: active ? Colors.primary : Colors.border,
        backgroundColor: active ? "rgba(34,197,94,0.12)" : "rgba(255,255,255,0.04)",
        marginRight: 8,
        marginBottom: 8,
      }}
    >
      <Text style={{ color: Colors.text, fontWeight: "900" }}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function FilterModal({
  visible,
  onClose,
  value,
  onChange,
  onApply,
  onReset,
}) {
  const set = (k, v) => onChange({ ...value, [k]: v });

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.6)", justifyContent: "flex-end" }}>
        <View
          style={{
            backgroundColor: Colors.card2,
            borderTopLeftRadius: 22,
            borderTopRightRadius: 22,
            padding: 16,
            borderWidth: 1,
            borderColor: Colors.border,
          }}
        >
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text style={{ color: Colors.text, fontSize: 18, fontWeight: "900" }}>Filters & Sorting</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={{ color: Colors.muted, fontWeight: "900" }}>Close</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={{ marginTop: 12 }} showsVerticalScrollIndicator={false}>
            <Text style={{ color: Colors.muted, fontWeight: "900", marginBottom: 8 }}>Priority</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
              {["all", "high", "medium", "low"].map((x) => (
                <Chip key={x} label={x.toUpperCase()} active={value.priority === x} onPress={() => set("priority", x)} />
              ))}
            </View>

            <Text style={{ color: Colors.muted, fontWeight: "900", marginVertical: 8 }}>Status (Today)</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
              {["all", "done", "pending"].map((x) => (
                <Chip key={x} label={x.toUpperCase()} active={value.status === x} onPress={() => set("status", x)} />
              ))}
            </View>

            <Text style={{ color: Colors.muted, fontWeight: "900", marginVertical: 8 }}>Frequency</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
              {["all", "daily", "weekly", "custom"].map((x) => (
                <Chip key={x} label={x.toUpperCase()} active={value.frequency === x} onPress={() => set("frequency", x)} />
              ))}
            </View>

            <Text style={{ color: Colors.muted, fontWeight: "900", marginVertical: 8 }}>Sort By</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
              {[
                { k: "streak_desc", t: "STREAK ↓" },
                { k: "priority_desc", t: "PRIORITY ↓" },
                { k: "title_az", t: "TITLE A–Z" },
                { k: "title_za", t: "TITLE Z–A" },
              ].map((x) => (
                <Chip key={x.k} label={x.t} active={value.sort === x.k} onPress={() => set("sort", x.k)} />
              ))}
            </View>
          </ScrollView>

          <View style={{ flexDirection: "row", gap: 10, marginTop: 10 }}>
            <View style={{ flex: 1 }}>
              <PrimaryButton title="Reset" variant="ghost" onPress={onReset} />
            </View>
            <View style={{ flex: 1 }}>
              <PrimaryButton title="Apply" onPress={onApply} />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}
