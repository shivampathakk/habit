import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Alert } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import Screen from "../../components/Screen";
import { Colors } from "../../theme/colors";
import { api, endpoints } from "../../services/api";

export default function AdminUsersScreen() {
  const [users, setUsers] = useState([]);

  const load = async () => {
    const res = await api.get(endpoints.users);
    setUsers(res.data || []);
  };

  useEffect(() => {
    load();
  }, []);

  const toggleBlock = async (u) => {
    const next = u.status === "blocked" ? "active" : "blocked";
    await api.patch(`${endpoints.users}/${u.id}`, { status: next, updatedAt: Date.now() });
    load();
  };

  const del = async (u) => {
    Alert.alert("Delete user?", "This will delete the user record.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await api.delete(`${endpoints.users}/${u.id}`);
          load();
        },
      },
    ]);
  };

  return (
    <Screen>
      <Text style={{ color: Colors.text, fontSize: 22, fontWeight: "900", marginBottom: 12 }}>Users</Text>

      <FlatList
        data={users}
        keyExtractor={(x) => String(x.id)}
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: Colors.card,
              borderRadius: 18,
              padding: 14,
              borderWidth: 1,
              borderColor: Colors.border,
              marginBottom: 10,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <View style={{ flex: 1, paddingRight: 10 }}>
                <Text style={{ color: Colors.text, fontWeight: "900" }}>{item.name}</Text>
                <Text style={{ color: Colors.muted, marginTop: 4 }}>{item.email}</Text>
                <Text style={{ color: Colors.muted, marginTop: 4 }}>
                  role: <Text style={{ color: Colors.text, fontWeight: "900" }}>{item.role}</Text> • status:{" "}
                  <Text style={{ color: item.status === "blocked" ? Colors.danger : Colors.primary, fontWeight: "900" }}>
                    {item.status || "active"}
                  </Text>
                </Text>
              </View>

              <View style={{ flexDirection: "row", gap: 14 }}>
                {item.role !== "admin" && (
                  <TouchableOpacity onPress={() => toggleBlock(item)}>
                    <Icon
                      name={item.status === "blocked" ? "lock-open-outline" : "lock-closed-outline"}
                      size={22}
                      color={item.status === "blocked" ? Colors.primary : Colors.warn}
                    />
                  </TouchableOpacity>
                )}
                {item.role !== "admin" && (
                  <TouchableOpacity onPress={() => del(item)}>
                    <Icon name="trash-outline" size={22} color={Colors.danger} />
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
        )}
        showsVerticalScrollIndicator={false}
      />
    </Screen>
  );
}
