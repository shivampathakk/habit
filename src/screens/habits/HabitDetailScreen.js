// import React, { useMemo, useState, useEffect } from "react";
// import { View, Text, TouchableOpacity, Alert, ScrollView } from "react-native";
// import Icon from "react-native-vector-icons/Ionicons";
// import Screen from "../../components/Screen";
// import { Colors } from "../../theme/colors";
// import { useDispatch, useSelector } from "react-redux";
// import { deleteHabit } from "../../store/slices/habitsSlice";
// import { toggleTodayCompletion } from "../../store/slices/completionsSlice";
// import { habitCompletionMap, currentStreakForHabit, bestStreakForHabit, completionRateForHabit } from "../../utils/stats";
// import { todayKey } from "../../utils/date";
// import Badge from "../../components/Badge";
// import PrimaryButton from "../../components/PrimaryButton";
// import {SafeAreaView} from 'react-native-safe-area-context'

// export default function HabitDetailScreen({ navigation, route }) {
//   const { habitId, openDelete } = route.params || {};
//   const dispatch = useDispatch();
//   const { userId } = useSelector((s) => s.auth);
//   const habits = useSelector((s) => s.habits.items);
//   const completions = useSelector((s) => s.completions.items);

//   const [loadingDelete, setLoadingDelete] = useState(false);

//   const habit = useMemo(() => habits.find((h) => h.id === habitId), [habits, habitId]);
//   const map = useMemo(() => habitCompletionMap(completions), [completions]);
//   const tKey = todayKey();
//   const todayDone = !!map?.[habitId]?.[tKey];

//   const currentStreak = currentStreakForHabit(habitId, map);
//   const bestStreak = bestStreakForHabit(habitId, map);
//   const rate7 = completionRateForHabit(habitId, map, 7);
//   const rate30 = completionRateForHabit(habitId, map, 30);

//   useEffect(() => {
//     if (openDelete) {
//       setTimeout(() => onDelete(), 250);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [openDelete]);

//   if (!habit) {
//     return (
//       <SafeAreaView>
//       <Screen>
//         <Text style={{ color: Colors.text, fontWeight: "900" }}>Habit not found.</Text>
//         <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 10 }}>
//           <Text style={{ color: Colors.primary, fontWeight: "900" }}>Go back</Text>
//         </TouchableOpacity>
//       </Screen>
//       </SafeAreaView>
//     );
//   }

//   const onToggle = () => dispatch(toggleTodayCompletion({ habitId, userId, done: !todayDone }));

//   const onDelete = () => {
//     Alert.alert("Delete habit?", "This will remove the habit permanently.", [
//       { text: "Cancel", style: "cancel" },
//       {
//         text: "Delete",
//         style: "destructive",
//         onPress: async () => {
//           try {
//             setLoadingDelete(true);
//             await dispatch(deleteHabit({ id: habitId }));
//             navigation.goBack();
//           } finally {
//             setLoadingDelete(false);
//           }
//         },
//       },
//     ]);
//   };

//   return (
//     <SafeAreaView>
//     <Screen>
//       <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
//         <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 6 }}>
//           <Icon name="chevron-back" size={24} color={Colors.text} />
//         </TouchableOpacity>

//         <View style={{ flexDirection: "row", gap: 14 }}>
//           <TouchableOpacity onPress={() => navigation.navigate("HabitForm", { mode: "edit", habit })}>
//             <Icon name="create-outline" size={22} color={Colors.text} />
//           </TouchableOpacity>
//           <TouchableOpacity onPress={onDelete}>
//             <Icon name="trash-outline" size={22} color={Colors.danger} />
//           </TouchableOpacity>
//         </View>
//       </View>

//       <ScrollView showsVerticalScrollIndicator={false}>
//         <Text style={{ color: Colors.text, fontSize: 24, fontWeight: "900", marginTop: 6 }}>{habit.title}</Text>
//         {!!habit.description && <Text style={{ color: Colors.muted, marginTop: 8 }}>{habit.description}</Text>}

//         <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
//           <Badge label={habit.category?.toUpperCase()} type={"pending"} />
//           <Badge label={habit.frequency?.toUpperCase()} type={"pending"} />
//           <Badge label={habit.priority?.toUpperCase()} type={habit.priority} />
//           <Badge label={todayDone ? "DONE" : "PENDING"} type={todayDone ? "done" : "pending"} />
//         </View>

//         <View
//           style={{
//             backgroundColor: Colors.card,
//             borderRadius: 18,
//             padding: 14,
//             borderWidth: 1,
//             borderColor: Colors.border,
//             marginTop: 14,
//           }}
//         >
//           <Text style={{ color: Colors.text, fontWeight: "900", fontSize: 16 }}>Stats</Text>

//           <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
//             <View style={{ flex: 1 }}>
//               <Text style={{ color: Colors.muted, fontWeight: "900" }}>Current Streak</Text>
//               <Text style={{ color: Colors.text, fontSize: 22, fontWeight: "900", marginTop: 6 }}>{currentStreak}</Text>
//             </View>
//             <View style={{ flex: 1 }}>
//               <Text style={{ color: Colors.muted, fontWeight: "900" }}>Best Streak</Text>
//               <Text style={{ color: Colors.text, fontSize: 22, fontWeight: "900", marginTop: 6 }}>{bestStreak}</Text>
//             </View>
//           </View>

//           <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
//             <View style={{ flex: 1 }}>
//               <Text style={{ color: Colors.muted, fontWeight: "900" }}>7 days</Text>
//               <Text style={{ color: Colors.text, fontSize: 18, fontWeight: "900", marginTop: 6 }}>
//                 {rate7.pct}% ({rate7.done}/{rate7.total})
//               </Text>
//             </View>
//             <View style={{ flex: 1 }}>
//               <Text style={{ color: Colors.muted, fontWeight: "900" }}>30 days</Text>
//               <Text style={{ color: Colors.text, fontSize: 18, fontWeight: "900", marginTop: 6 }}>
//                 {rate30.pct}% ({rate30.done}/{rate30.total})
//               </Text>
//             </View>
//           </View>
//         </View>

//         <View style={{ marginTop: 14 }}>
//           <PrimaryButton title={todayDone ? "Mark as Pending" : "Mark as Done"} onPress={onToggle} />
//           <View style={{ height: 10 }} />
//           <PrimaryButton
//             title={loadingDelete ? "Deleting..." : "Delete Habit"}
//             variant="danger"
//             onPress={onDelete}
//             disabled={loadingDelete}
//           />
//         </View>

//         <View style={{ height: 18 }} />
//       </ScrollView>
//     </Screen>
//     </SafeAreaView>
//   );
// }


import React, { useMemo, useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ScrollView, Modal } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import Screen from "../../components/Screen";
import { Colors } from "../../theme/colors";
import { useDispatch, useSelector } from "react-redux";
import { deleteHabit } from "../../store/slices/habitsSlice";
import { toggleTodayCompletion } from "../../store/slices/completionsSlice";
import {
  habitCompletionMap,
  currentStreakForHabit,
  bestStreakForHabit,
  completionRateForHabit,
} from "../../utils/stats";
import { todayKey } from "../../utils/date";
import Badge from "../../components/Badge";
import PrimaryButton from "../../components/PrimaryButton";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HabitDetailScreen({ navigation, route }) {
  const { habitId, openDelete } = route.params || {};
  const dispatch = useDispatch();
  const { userId } = useSelector((s) => s.auth);
  const habits = useSelector((s) => s.habits.items);
  const completions = useSelector((s) => s.completions.items);

  const [loadingDelete, setLoadingDelete] = useState(false);

  // ✅ custom delete modal state
  const [deleteOpen, setDeleteOpen] = useState(false);

  const habit = useMemo(() => habits.find((h) => h.id === habitId), [habits, habitId]);
  const map = useMemo(() => habitCompletionMap(completions), [completions]);
  const tKey = todayKey();
  const todayDone = !!map?.[habitId]?.[tKey];

  const currentStreak = currentStreakForHabit(habitId, map);
  const bestStreak = bestStreakForHabit(habitId, map);
  const rate7 = completionRateForHabit(habitId, map, 7);
  const rate30 = completionRateForHabit(habitId, map, 30);

  useEffect(() => {
    // ✅ if coming with openDelete param, open custom modal
    if (openDelete) {
      setTimeout(() => setDeleteOpen(true), 250);
    }
  }, [openDelete]);

  if (!habit) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
        <Screen>
          <Text style={{ color: Colors.text, fontWeight: "900" }}>Habit not found.</Text>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 10 }}>
            <Text style={{ color: Colors.primary, fontWeight: "900" }}>Go back</Text>
          </TouchableOpacity>
        </Screen>
      </SafeAreaView>
    );
  }

  const onToggle = () => dispatch(toggleTodayCompletion({ habitId, userId, done: !todayDone }));

  const confirmDelete = async () => {
    try {
      setLoadingDelete(true);
      await dispatch(deleteHabit({ id: habitId }));
      setDeleteOpen(false);
      navigation.goBack();
    } finally {
      setLoadingDelete(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <Screen>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 6 }}>
            <Icon name="chevron-back" size={24} color={Colors.text} />
          </TouchableOpacity>

          <View style={{ flexDirection: "row", gap: 14 }}>
            <TouchableOpacity onPress={() => navigation.navigate("HabitForm", { mode: "edit", habit })}>
              <Icon name="create-outline" size={22} color={Colors.text} />
            </TouchableOpacity>

            {/* ✅ open custom delete modal */}
            <TouchableOpacity onPress={() => setDeleteOpen(true)}>
              <Icon name="trash-outline" size={22} color={Colors.danger} />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={{ color: Colors.text, fontSize: 24, fontWeight: "900", marginTop: 6 }}>
            {habit.title}
          </Text>
          {!!habit.description && <Text style={{ color: Colors.muted, marginTop: 8 }}>{habit.description}</Text>}

          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
            <Badge label={habit.category?.toUpperCase()} type={"pending"} />
            <Badge label={habit.frequency?.toUpperCase()} type={"pending"} />
            <Badge label={habit.priority?.toUpperCase()} type={habit.priority} />
            <Badge label={todayDone ? "DONE" : "PENDING"} type={todayDone ? "done" : "pending"} />
          </View>

          <View
            style={{
              backgroundColor: Colors.card,
              borderRadius: 18,
              padding: 14,
              borderWidth: 1,
              borderColor: Colors.border,
              marginTop: 14,
            }}
          >
            <Text style={{ color: Colors.text, fontWeight: "900", fontSize: 16 }}>Stats</Text>

            <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: Colors.muted, fontWeight: "900" }}>Current Streak</Text>
                <Text style={{ color: Colors.text, fontSize: 22, fontWeight: "900", marginTop: 6 }}>
                  {currentStreak}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: Colors.muted, fontWeight: "900" }}>Best Streak</Text>
                <Text style={{ color: Colors.text, fontSize: 22, fontWeight: "900", marginTop: 6 }}>
                  {bestStreak}
                </Text>
              </View>
            </View>

            <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: Colors.muted, fontWeight: "900" }}>7 days</Text>
                <Text style={{ color: Colors.text, fontSize: 18, fontWeight: "900", marginTop: 6 }}>
                  {rate7.pct}% ({rate7.done}/{rate7.total})
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: Colors.muted, fontWeight: "900" }}>30 days</Text>
                <Text style={{ color: Colors.text, fontSize: 18, fontWeight: "900", marginTop: 6 }}>
                  {rate30.pct}% ({rate30.done}/{rate30.total})
                </Text>
              </View>
            </View>
          </View>

          <View style={{ marginTop: 14 }}>
            <PrimaryButton title={todayDone ? "Mark as Pending" : "Mark as Done"} onPress={onToggle} />
            <View style={{ height: 10 }} />
            <PrimaryButton
              title={loadingDelete ? "Deleting..." : "Delete Habit"}
              variant="danger"
              onPress={() => setDeleteOpen(true)}
              disabled={loadingDelete}
            />
          </View>

          <View style={{ height: 18 }} />
        </ScrollView>

        {/* ✅ Custom Delete Confirm Modal */}
        <Modal
          visible={deleteOpen}
          transparent
          animationType="fade"
          onRequestClose={() => setDeleteOpen(false)}
        >
          <View
            style={{
              flex: 1,
              backgroundColor: "rgba(0,0,0,0.65)",
              justifyContent: "center",
              padding: 18,
            }}
          >
            <View
              style={{
                backgroundColor: Colors.card2,
                borderRadius: 22,
                padding: 16,
                borderWidth: 1,
                borderColor: Colors.border,
              }}
            >
              <View style={{ alignItems: "center", marginTop: 6 }}>
                <View
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 18,
                    backgroundColor: "rgba(239,68,68,0.14)",
                    alignItems: "center",
                    justifyContent: "center",
                    borderWidth: 1,
                    borderColor: "rgba(239,68,68,0.28)",
                  }}
                >
                  <Icon name="trash-outline" size={26} color={Colors.danger} />
                </View>

                <Text style={{ color: Colors.text, fontSize: 18, fontWeight: "900", marginTop: 12 }}>
                  Delete Habit?
                </Text>

                <Text style={{ color: Colors.muted, marginTop: 6, textAlign: "center", lineHeight: 20 }}>
                  This action can’t be undone.
                  {"\n"}“{habit.title}”
                </Text>
              </View>

              <View style={{ flexDirection: "row", gap: 10, marginTop: 18 }}>
                <TouchableOpacity
                  onPress={() => setDeleteOpen(false)}
                  activeOpacity={0.9}
                  style={{
                    flex: 1,
                    height: 48,
                    borderRadius: 16,
                    alignItems: "center",
                    justifyContent: "center",
                    borderWidth: 1,
                    borderColor: Colors.border,
                    backgroundColor: Colors.card,
                  }}
                  disabled={loadingDelete}
                >
                  <Text style={{ color: Colors.text, fontWeight: "900" }}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={confirmDelete}
                  activeOpacity={0.9}
                  style={{
                    flex: 1,
                    height: 48,
                    borderRadius: 16,
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: Colors.danger,
                    opacity: loadingDelete ? 0.8 : 1,
                  }}
                  disabled={loadingDelete}
                >
                  <Text style={{ color: "#fff", fontWeight: "900" }}>
                    {loadingDelete ? "Deleting..." : "Delete"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </Screen>
    </SafeAreaView>
  );
}
