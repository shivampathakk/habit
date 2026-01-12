import React, { useEffect, useMemo, useState } from "react";
import { View, Text } from "react-native";
import Screen from "../../components/Screen";
import StatCard from "../../components/StatCard";
import { Colors } from "../../theme/colors";
import { api, endpoints } from "../../services/api";
import { todayKey } from "../../utils/date";

export default function AdminDashboardScreen() {
  const [counts, setCounts] = useState({ users: 0, habits: 0, todayDone: 0 });

  useEffect(() => {
    const run = async () => {
      try {
        const [u, h, c] = await Promise.all([
          api.get(endpoints.users),
          api.get(endpoints.habits),
          api.get(endpoints.completions),
        ]);

        const t = todayKey();
        const todayDone = (c.data || []).filter((x) => x.date === t && x.done).length;

        setCounts({
          users: (u.data || []).length,
          habits: (h.data || []).length,
          todayDone,
        });
      } catch {
        // ignore
      }
    };
    run();
  }, []);

  return (
    <Screen>
      <Text style={{ color: Colors.text, fontSize: 22, fontWeight: "900", marginBottom: 12 }}>Admin Dashboard</Text>

      <View style={{ flexDirection: "row", gap: 10, marginBottom: 10 }}>
        <StatCard title="Total Users" value={counts.users} />
        <StatCard title="Total Habits" value={counts.habits} />
      </View>
      <View style={{ flexDirection: "row", gap: 10 }}>
        <StatCard title="Today Done" value={counts.todayDone} subtitle="All users" />
        <View style={{ flex: 1 }} />
      </View>

      <View style={{ marginTop: 14, backgroundColor: Colors.card, borderRadius: 18, padding: 14, borderWidth: 1, borderColor: Colors.border }}>
        <Text style={{ color: Colors.text, fontWeight: "900" }}>Tip</Text>
        <Text style={{ color: Colors.muted, marginTop: 6 }}>
          You can block/unblock users from the Users tab. Blocked users cannot login.
        </Text>
      </View>
    </Screen>
  );
}
