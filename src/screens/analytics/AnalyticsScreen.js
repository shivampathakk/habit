import React, { useMemo } from "react";
import { View, Text, FlatList } from "react-native";
import Screen from "../../components/Screen";
import StatCard from "../../components/StatCard";
import { Colors } from "../../theme/colors";
import { useSelector } from "react-redux";
import { habitCompletionMap, currentStreakForHabit, completionRateForHabit } from "../../utils/stats";
import {SafeAreaView} from 'react-native-safe-area-context'
export default function AnalyticsScreen() {
  const habits = useSelector((s) => s.habits.items);
  const completions = useSelector((s) => s.completions.items);

  const map = useMemo(() => habitCompletionMap(completions), [completions]);

  const metrics = useMemo(() => {
    const activeHabits = habits.filter((h) => h.active !== false);
    const streaks = activeHabits.map((h) => ({ id: h.id, title: h.title, streak: currentStreakForHabit(h.id, map) }));
    streaks.sort((a, b) => b.streak - a.streak);

    let doneToday = 0;
    const todayKey = Object.keys(map[activeHabits[0]?.id] || {})[0]; // not reliable; keep simple below
    // We'll compute "done today" by scanning completions done==true with today's date in items:
    // But to keep analytics minimal, show 7d & 30d average completion rate instead.

    const rates7 = activeHabits.map((h) => completionRateForHabit(h.id, map, 7).pct);
    const rates30 = activeHabits.map((h) => completionRateForHabit(h.id, map, 30).pct);
    const avg7 = rates7.length ? Math.round(rates7.reduce((a, b) => a + b, 0) / rates7.length) : 0;
    const avg30 = rates30.length ? Math.round(rates30.reduce((a, b) => a + b, 0) / rates30.length) : 0;

    const top3 = streaks.slice(0, 3);

    return {
      totalHabits: activeHabits.length,
      avg7,
      avg30,
      top3,
    };
  }, [habits, map]);

  return (
    <SafeAreaView style={{flex:1}}>
    <Screen>
      <Text style={{ color: Colors.text, fontSize: 22, fontWeight: "900", marginBottom: 12 }}>Analytics</Text>

      <View style={{ flexDirection: "row", gap: 10, marginBottom: 10 }}>
        <StatCard title="Total Habits" value={metrics.totalHabits} />
        <StatCard title="Avg 7d" value={`${metrics.avg7}%`} subtitle="Completion rate" />
      </View>
      <View style={{ flexDirection: "row", gap: 10, marginBottom: 14 }}>
        <StatCard title="Avg 30d" value={`${metrics.avg30}%`} subtitle="Completion rate" />
        <StatCard title="Top Streak" value={metrics.top3[0]?.streak ?? 0} subtitle={metrics.top3[0]?.title ?? "-"} />
      </View>

      <View style={{ marginTop: 4 }}>
        <Text style={{ color: Colors.muted, fontWeight: "900", marginBottom: 8 }}>Top Habits by Streak</Text>
        <FlatList
          data={metrics.top3}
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
              <Text style={{ color: Colors.text, fontWeight: "900" }}>{item.title}</Text>
              <Text style={{ color: Colors.muted, marginTop: 6 }}>🔥 Current streak: {item.streak}</Text>
            </View>
          )}
          ListEmptyComponent={
            <View style={{ backgroundColor: Colors.card, borderRadius: 18, padding: 14, borderWidth: 1, borderColor: Colors.border }}>
              <Text style={{ color: Colors.text, fontWeight: "900" }}>No data yet</Text>
              <Text style={{ color: Colors.muted, marginTop: 6 }}>Complete habits to see analytics.</Text>
            </View>
          }
          showsVerticalScrollIndicator={false}
        />
      </View>
    </Screen>
    </SafeAreaView>
  );
}
