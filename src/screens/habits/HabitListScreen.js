// // import React, { useEffect, useMemo, useState } from "react";
// // import { View, Text, FlatList, TouchableOpacity } from "react-native";
// // import Icon from "react-native-vector-icons/Ionicons";
// // import Screen from "../../components/Screen";
// // import AppTextInput from "../../components/AppTextInput";
// // import HabitCard from "../../components/HabitCard";
// // import FilterModal from "../../components/FilterModal";
// // import { Colors } from "../../theme/colors";
// // import { useDispatch, useSelector } from "react-redux";
// // import { fetchHabits, setSearch, resetFilterSort, setFilter, setSort } from "../../store/slices/habitsSlice";
// // import { fetchCompletionsByUser, toggleTodayCompletion } from "../../store/slices/completionsSlice";
// // import { habitCompletionMap, currentStreakForHabit } from "../../utils/stats";
// // import { todayKey } from "../../utils/date";
// // import {SafeAreaView} from 'react-native-safe-area-context'
// // export default function HabitListScreen({ navigation }) {
// //   const dispatch = useDispatch();
// //   const { userId, name } = useSelector((s) => s.auth);
// //   const habitsState = useSelector((s) => s.habits);
// //   const completions = useSelector((s) => s.completions.items);

// //   const [filterOpen, setFilterOpen] = useState(false);
// //   const [filterDraft, setFilterDraft] = useState({
// //     priority: habitsState.filter.priority,
// //     status: habitsState.filter.status,
// //     frequency: habitsState.filter.frequency,
// //     sort: habitsState.sort,
// //   });

// //   useEffect(() => {
// //     dispatch(fetchHabits({ userId }));
// //     dispatch(fetchCompletionsByUser({ userId }));
// //   }, [dispatch, userId]);

// //   useEffect(() => {
// //     setFilterDraft({
// //       priority: habitsState.filter.priority,
// //       status: habitsState.filter.status,
// //       frequency: habitsState.filter.frequency,
// //       sort: habitsState.sort,
// //     });
// //   }, [habitsState.filter.priority, habitsState.filter.status, habitsState.filter.frequency, habitsState.sort]);

// //   const completionMap = useMemo(() => habitCompletionMap(completions), [completions]);
// //   const tKey = todayKey();

// //   const filtered = useMemo(() => {
// //     const q = (habitsState.search || "").trim().toLowerCase();
// //     let list = (habitsState.items || []).filter((h) => h.active !== false);

// //     if (q) list = list.filter((h) => (h.title || "").toLowerCase().includes(q));

// //     if (habitsState.filter.priority !== "all") {
// //       list = list.filter((h) => h.priority === habitsState.filter.priority);
// //     }

// //     if (habitsState.filter.frequency !== "all") {
// //       list = list.filter((h) => h.frequency === habitsState.filter.frequency);
// //     }

// //     if (habitsState.filter.status !== "all") {
// //       list = list.filter((h) => {
// //         const done = !!completionMap?.[h.id]?.[tKey];
// //         return habitsState.filter.status === "done" ? done : !done;
// //       });
// //     }

// //     const withMeta = list.map((h) => {
// //       const streak = currentStreakForHabit(h.id, completionMap);
// //       return { h, streak };
// //     });

// //     const priorityRank = { high: 3, medium: 2, low: 1 };

// //     withMeta.sort((a, b) => {
// //       switch (habitsState.sort) {
// //         case "priority_desc":
// //           return (priorityRank[b.h.priority] || 0) - (priorityRank[a.h.priority] || 0);
// //         case "title_az":
// //           return (a.h.title || "").localeCompare(b.h.title || "");
// //         case "title_za":
// //           return (b.h.title || "").localeCompare(a.h.title || "");
// //         case "streak_desc":
// //         default:
// //           return (b.streak || 0) - (a.streak || 0);
// //       }
// //     });

// //     return withMeta;
// //   }, [habitsState.items, habitsState.search, habitsState.filter, habitsState.sort, completionMap, tKey]);

// //   const onToggle = async (habitId) => {
// //     const doneNow = !!completionMap?.[habitId]?.[tKey];
// //     dispatch(toggleTodayCompletion({ habitId, userId, done: !doneNow }));
// //   };

// //   const header = (
// //     <SafeAreaView >
// //     <View style={{ marginBottom: 12 }}>
// //       <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
// //         <View>
// //           <Text style={{ color: Colors.muted, fontWeight: "900" }}>Hello</Text>
// //           <Text style={{ color: Colors.text, fontSize: 22, fontWeight: "900" }}>{name || "User"}</Text>
// //         </View>

// //         <TouchableOpacity
// //           onPress={() => navigation.navigate("HabitForm", { mode: "create" })}
// //           style={{
// //             flexDirection: "row",
// //             alignItems: "center",
// //             gap: 8,
// //             backgroundColor: "rgba(34,197,94,0.16)",
// //             borderWidth: 1,
// //             borderColor: "rgba(34,197,94,0.25)",
// //             paddingHorizontal: 12,
// //             height: 40,
// //             borderRadius: 999,
// //           }}
// //         >
// //           <Icon name="add-outline" size={18} color={Colors.primary} />
// //           <Text style={{ color: Colors.primary, fontWeight: "900" }}>New</Text>
// //         </TouchableOpacity>
// //       </View>

// //       <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
// //         <View style={{ flex: 1 }}>
// //           <AppTextInput
// //             label=""
// //             placeholder="Search habits..."
// //             value={habitsState.search}
// //             onChangeText={(t) => dispatch(setSearch(t))}
// //             rightIcon="filter-outline"
// //             onRightIconPress={() => setFilterOpen(true)}
// //           />
// //         </View>
// //       </View>

// //       <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
// //         <Text style={{ color: Colors.muted, fontWeight: "800" }}>
// //           {filtered.length} habit{filtered.length === 1 ? "" : "s"}
// //         </Text>

// //         <TouchableOpacity onPress={() => dispatch(resetFilterSort())}>
// //           <Text style={{ color: "rgba(229,231,235,0.75)", fontWeight: "900" }}>Clear</Text>
// //         </TouchableOpacity>
// //       </View>
// //     </View>
// //     </SafeAreaView>
// //   );

// //   return (
// //     <Screen>
// //       {header}

// //       <FlatList
// //         data={filtered}
// //         keyExtractor={(x) => String(x.h.id)}
// //         renderItem={({ item }) => {
// //           const habit = item.h;
// //           const todayDone = !!completionMap?.[habit.id]?.[tKey];
// //           return (
// //             <HabitCard
// //               habit={habit}
// //               todayDone={todayDone}
// //               streak={item.streak}
// //               onPress={() => navigation.navigate("HabitDetail", { habitId: habit.id })}
// //               onToggle={() => onToggle(habit.id)}
// //               onEdit={() => navigation.navigate("HabitForm", { mode: "edit", habit })}
// //               onDelete={() => navigation.navigate("HabitDetail", { habitId: habit.id, openDelete: true })}
// //             />
// //           );
// //         }}
// //         ListEmptyComponent={
// //           <View style={{ padding: 18, backgroundColor: Colors.card, borderRadius: 18, borderWidth: 1, borderColor: Colors.border }}>
// //             <Text style={{ color: Colors.text, fontWeight: "900", fontSize: 16 }}>No habits yet</Text>
// //             <Text style={{ color: Colors.muted, marginTop: 6 }}>Create your first habit and start a streak.</Text>
// //           </View>
// //         }
// //         showsVerticalScrollIndicator={false}
// //       />

// //       <FilterModal
// //         visible={filterOpen}
// //         onClose={() => setFilterOpen(false)}
// //         value={filterDraft}
// //         onChange={setFilterDraft}
// //         onReset={() => {
// //           dispatch(resetFilterSort());
// //           setFilterOpen(false);
// //         }}
// //         onApply={() => {
// //           dispatch(setFilter({ priority: filterDraft.priority, status: filterDraft.status, frequency: filterDraft.frequency }));
// //           dispatch(setSort(filterDraft.sort));
// //           setFilterOpen(false);
// //         }}
// //       />
// //     </Screen>
// //   );
// // }



// import React, { useEffect, useMemo, useState } from "react";
// import { View, Text, FlatList, TouchableOpacity, Modal } from "react-native";
// import Icon from "react-native-vector-icons/Ionicons";
// import Screen from "../../components/Screen";
// import AppTextInput from "../../components/AppTextInput";
// import HabitCard from "../../components/HabitCard";
// import FilterModal from "../../components/FilterModal";
// import { Colors } from "../../theme/colors";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   fetchHabits,
//   setSearch,
//   resetFilterSort,
//   setFilter,
//   setSort,
// } from "../../store/slices/habitsSlice";
// import {
//   fetchCompletionsByUser,
//   toggleTodayCompletion,
// } from "../../store/slices/completionsSlice";
// import { habitCompletionMap, currentStreakForHabit } from "../../utils/stats";
// import { todayKey } from "../../utils/date";
// import { SafeAreaView } from "react-native-safe-area-context";

// export default function HabitListScreen({ navigation }) {
//   const dispatch = useDispatch();
//   const { userId, name } = useSelector((s) => s.auth);
//   const habitsState = useSelector((s) => s.habits);
//   const completions = useSelector((s) => s.completions.items);

//   const [filterOpen, setFilterOpen] = useState(false);
//   const [filterDraft, setFilterDraft] = useState({
//     priority: habitsState.filter.priority,
//     status: habitsState.filter.status,
//     frequency: habitsState.filter.frequency,
//     sort: habitsState.sort,
//   });

//   // ✅ Custom delete confirm modal state
//   const [deleteOpen, setDeleteOpen] = useState(false);
//   const [deleteHabit, setDeleteHabit] = useState(null);

//   useEffect(() => {
//     dispatch(fetchHabits({ userId }));
//     dispatch(fetchCompletionsByUser({ userId }));
//   }, [dispatch, userId]);

//   useEffect(() => {
//     setFilterDraft({
//       priority: habitsState.filter.priority,
//       status: habitsState.filter.status,
//       frequency: habitsState.filter.frequency,
//       sort: habitsState.sort,
//     });
//   }, [
//     habitsState.filter.priority,
//     habitsState.filter.status,
//     habitsState.filter.frequency,
//     habitsState.sort,
//   ]);

//   const completionMap = useMemo(() => habitCompletionMap(completions), [completions]);
//   const tKey = todayKey();

//   const filtered = useMemo(() => {
//     const q = (habitsState.search || "").trim().toLowerCase();
//     let list = (habitsState.items || []).filter((h) => h.active !== false);

//     if (q) list = list.filter((h) => (h.title || "").toLowerCase().includes(q));

//     if (habitsState.filter.priority !== "all") {
//       list = list.filter((h) => h.priority === habitsState.filter.priority);
//     }

//     if (habitsState.filter.frequency !== "all") {
//       list = list.filter((h) => h.frequency === habitsState.filter.frequency);
//     }

//     if (habitsState.filter.status !== "all") {
//       list = list.filter((h) => {
//         const done = !!completionMap?.[h.id]?.[tKey];
//         return habitsState.filter.status === "done" ? done : !done;
//       });
//     }

//     const withMeta = list.map((h) => {
//       const streak = currentStreakForHabit(h.id, completionMap);
//       return { h, streak };
//     });

//     const priorityRank = { high: 3, medium: 2, low: 1 };

//     withMeta.sort((a, b) => {
//       switch (habitsState.sort) {
//         case "priority_desc":
//           return (priorityRank[b.h.priority] || 0) - (priorityRank[a.h.priority] || 0);
//         case "title_az":
//           return (a.h.title || "").localeCompare(b.h.title || "");
//         case "title_za":
//           return (b.h.title || "").localeCompare(a.h.title || "");
//         case "streak_desc":
//         default:
//           return (b.streak || 0) - (a.streak || 0);
//       }
//     });

//     return withMeta;
//   }, [
//     habitsState.items,
//     habitsState.search,
//     habitsState.filter,
//     habitsState.sort,
//     completionMap,
//     tKey,
//   ]);

//   const onToggle = async (habitId) => {
//     const doneNow = !!completionMap?.[habitId]?.[tKey];
//     dispatch(toggleTodayCompletion({ habitId, userId, done: !doneNow }));
//   };

//   // ✅ FIX: navigate inside same HabitStack (THIS will open detail)
//   const goToHabitDetail = (habitId) => {
//     navigation.navigate("HabitDetail", { habitId });
//   };

//   const goToHabitFormEdit = (habit) => {
//     navigation.navigate("HabitForm", { mode: "edit", habit });
//   };

//   const openDeleteConfirm = (habit) => {
//     setDeleteHabit(habit);
//     setDeleteOpen(true);
//   };

//   // ✅ Confirm delete: same flow -> open detail with openDelete
//   const confirmDelete = () => {
//     if (!deleteHabit?.id) {
//       setDeleteOpen(false);
//       return;
//     }
//     setDeleteOpen(false);
//     navigation.navigate("HabitDetail", { habitId: deleteHabit.id, openDelete: true });
//     setDeleteHabit(null);
//   };

//   const header = (
//     <SafeAreaView>
//       <View style={{ marginBottom: 12 }}>
//         <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
//           <View>
//             <Text style={{ color: Colors.muted, fontWeight: "900" }}>Hello</Text>
//             <Text style={{ color: Colors.text, fontSize: 22, fontWeight: "900" }}>
//               {name || "User"}
//             </Text>
//           </View>

//           <TouchableOpacity
//             onPress={() => navigation.navigate("HabitForm", { mode: "create" })}
//             style={{
//               flexDirection: "row",
//               alignItems: "center",
//               gap: 8,
//               backgroundColor: "rgba(34,197,94,0.16)",
//               borderWidth: 1,
//               borderColor: "rgba(34,197,94,0.25)",
//               paddingHorizontal: 12,
//               height: 40,
//               borderRadius: 999,
//             }}
//           >
//             <Icon name="add-outline" size={18} color={Colors.primary} />
//             <Text style={{ color: Colors.primary, fontWeight: "900" }}>New</Text>
//           </TouchableOpacity>
//         </View>

//         <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
//           <View style={{ flex: 1 }}>
//             <AppTextInput
//               label=""
//               placeholder="Search habits..."
//               value={habitsState.search}
//               onChangeText={(t) => dispatch(setSearch(t))}
//               rightIcon="filter-outline"
//               onRightIconPress={() => setFilterOpen(true)}
//             />
//           </View>
//         </View>

//         <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
//           <Text style={{ color: Colors.muted, fontWeight: "800" }}>
//             {filtered.length} habit{filtered.length === 1 ? "" : "s"}
//           </Text>

//           <TouchableOpacity onPress={() => dispatch(resetFilterSort())}>
//             <Text style={{ color: "rgba(229,231,235,0.75)", fontWeight: "900" }}>Clear</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </SafeAreaView>
//   );

//   return (
//     <Screen>
//       {header}

//       <FlatList
//         data={filtered}
//         keyExtractor={(x) => String(x.h.id)}
//         renderItem={({ item }) => {
//           const habit = item.h;
//           const todayDone = !!completionMap?.[habit.id]?.[tKey];
//           return (
//             <HabitCard
//               habit={habit}
//               todayDone={todayDone}
//               streak={item.streak}
//               onPress={() => goToHabitDetail(habit.id)}
//               onToggle={() => onToggle(habit.id)}
//               onEdit={() => goToHabitFormEdit(habit)}
//               onDelete={() => openDeleteConfirm(habit)}
//             />
//           );
//         }}
//         ListEmptyComponent={
//           <View
//             style={{
//               padding: 18,
//               backgroundColor: Colors.card,
//               borderRadius: 18,
//               borderWidth: 1,
//               borderColor: Colors.border,
//             }}
//           >
//             <Text style={{ color: Colors.text, fontWeight: "900", fontSize: 16 }}>No habits yet</Text>
//             <Text style={{ color: Colors.muted, marginTop: 6 }}>
//               Create your first habit and start a streak.
//             </Text>
//           </View>
//         }
//         showsVerticalScrollIndicator={false}
//       />

//       {/* ✅ Custom Delete Confirm Modal */}
//       <Modal
//         visible={deleteOpen}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setDeleteOpen(false)}
//       >
//         <View
//           style={{
//             flex: 1,
//             backgroundColor: "rgba(0,0,0,0.65)",
//             justifyContent: "center",
//             padding: 18,
//           }}
//         >
//           <View
//             style={{
//               backgroundColor: Colors.card2,
//               borderRadius: 22,
//               padding: 16,
//               borderWidth: 1,
//               borderColor: Colors.border,
//             }}
//           >
//             <View style={{ alignItems: "center", marginTop: 6 }}>
//               <View
//                 style={{
//                   width: 56,
//                   height: 56,
//                   borderRadius: 18,
//                   backgroundColor: "rgba(239,68,68,0.14)",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   borderWidth: 1,
//                   borderColor: "rgba(239,68,68,0.28)",
//                 }}
//               >
//                 <Icon name="trash-outline" size={26} color={Colors.danger} />
//               </View>

//               <Text style={{ color: Colors.text, fontSize: 18, fontWeight: "900", marginTop: 12 }}>
//                 Delete Habit?
//               </Text>

//               <Text style={{ color: Colors.muted, marginTop: 6, textAlign: "center", lineHeight: 20 }}>
//                 This action can’t be undone.
//                 {"\n"}
//                 {deleteHabit?.title ? `“${deleteHabit.title}”` : ""}
//               </Text>
//             </View>

//             <View style={{ flexDirection: "row", gap: 10, marginTop: 18 }}>
//               <TouchableOpacity
//                 onPress={() => {
//                   setDeleteOpen(false);
//                   setDeleteHabit(null);
//                 }}
//                 activeOpacity={0.9}
//                 style={{
//                   flex: 1,
//                   height: 48,
//                   borderRadius: 16,
//                   alignItems: "center",
//                   justifyContent: "center",
//                   borderWidth: 1,
//                   borderColor: Colors.border,
//                   backgroundColor: Colors.card,
//                 }}
//               >
//                 <Text style={{ color: Colors.text, fontWeight: "900" }}>Cancel</Text>
//               </TouchableOpacity>

//               <TouchableOpacity
//                 onPress={confirmDelete}
//                 activeOpacity={0.9}
//                 style={{
//                   flex: 1,
//                   height: 48,
//                   borderRadius: 16,
//                   alignItems: "center",
//                   justifyContent: "center",
//                   backgroundColor: Colors.danger,
//                 }}
//               >
//                 <Text style={{ color: "#fff", fontWeight: "900" }}>Delete</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       </Modal>

//       <FilterModal
//         visible={filterOpen}
//         onClose={() => setFilterOpen(false)}
//         value={filterDraft}
//         onChange={setFilterDraft}
//         onReset={() => {
//           dispatch(resetFilterSort());
//           setFilterOpen(false);
//         }}
//         onApply={() => {
//           dispatch(
//             setFilter({
//               priority: filterDraft.priority,
//               status: filterDraft.status,
//               frequency: filterDraft.frequency,
//             })
//           );
//           dispatch(setSort(filterDraft.sort));
//           setFilterOpen(false);
//         }}
//       />
//     </Screen>
//   );
// }




import React, { useEffect, useMemo, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Modal } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import Screen from "../../components/Screen";
import AppTextInput from "../../components/AppTextInput";
import HabitCard from "../../components/HabitCard";
import FilterModal from "../../components/FilterModal";
import { Colors } from "../../theme/colors";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchHabits,
  setSearch,
  resetFilterSort,
  setFilter,
  setSort,
  deleteHabit, // ✅ added
} from "../../store/slices/habitsSlice";
import {
  fetchCompletionsByUser,
  toggleTodayCompletion,
} from "../../store/slices/completionsSlice";
import { habitCompletionMap, currentStreakForHabit } from "../../utils/stats";
import { todayKey } from "../../utils/date";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HabitListScreen({ navigation }) {
  const dispatch = useDispatch();
  const { userId, name } = useSelector((s) => s.auth);
  const habitsState = useSelector((s) => s.habits);
  const completions = useSelector((s) => s.completions.items);

  const [filterOpen, setFilterOpen] = useState(false);
  const [filterDraft, setFilterDraft] = useState({
    priority: habitsState.filter.priority,
    status: habitsState.filter.status,
    frequency: habitsState.filter.frequency,
    sort: habitsState.sort,
  });

  // ✅ custom delete confirm modal state
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteHabitItem, setDeleteHabitItem] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    dispatch(fetchHabits({ userId }));
    dispatch(fetchCompletionsByUser({ userId }));
  }, [dispatch, userId]);

  useEffect(() => {
    setFilterDraft({
      priority: habitsState.filter.priority,
      status: habitsState.filter.status,
      frequency: habitsState.filter.frequency,
      sort: habitsState.sort,
    });
  }, [
    habitsState.filter.priority,
    habitsState.filter.status,
    habitsState.filter.frequency,
    habitsState.sort,
  ]);

  const completionMap = useMemo(() => habitCompletionMap(completions), [completions]);
  const tKey = todayKey();

  const filtered = useMemo(() => {
    const q = (habitsState.search || "").trim().toLowerCase();
    let list = (habitsState.items || []).filter((h) => h.active !== false);

    if (q) list = list.filter((h) => (h.title || "").toLowerCase().includes(q));

    if (habitsState.filter.priority !== "all") {
      list = list.filter((h) => h.priority === habitsState.filter.priority);
    }

    if (habitsState.filter.frequency !== "all") {
      list = list.filter((h) => h.frequency === habitsState.filter.frequency);
    }

    if (habitsState.filter.status !== "all") {
      list = list.filter((h) => {
        const done = !!completionMap?.[h.id]?.[tKey];
        return habitsState.filter.status === "done" ? done : !done;
      });
    }

    const withMeta = list.map((h) => {
      const streak = currentStreakForHabit(h.id, completionMap);
      return { h, streak };
    });

    const priorityRank = { high: 3, medium: 2, low: 1 };

    withMeta.sort((a, b) => {
      switch (habitsState.sort) {
        case "priority_desc":
          return (priorityRank[b.h.priority] || 0) - (priorityRank[a.h.priority] || 0);
        case "title_az":
          return (a.h.title || "").localeCompare(b.h.title || "");
        case "title_za":
          return (b.h.title || "").localeCompare(a.h.title || "");
        case "streak_desc":
        default:
          return (b.streak || 0) - (a.streak || 0);
      }
    });

    return withMeta;
  }, [
    habitsState.items,
    habitsState.search,
    habitsState.filter,
    habitsState.sort,
    completionMap,
    tKey,
  ]);

  const onToggle = async (habitId) => {
    const doneNow = !!completionMap?.[habitId]?.[tKey];
    dispatch(toggleTodayCompletion({ habitId, userId, done: !doneNow }));
  };

  // ✅ HabitDetail open (same stack)
  const goToHabitDetail = (habitId) => {
    navigation.navigate("HabitDetail", { habitId });
  };

  const goToHabitFormEdit = (habit) => {
    navigation.navigate("HabitForm", { mode: "edit", habit });
  };

  // ✅ open delete modal
  const openDeleteConfirm = (habit) => {
    setDeleteHabitItem(habit);
    setDeleteOpen(true);
  };

  // ✅ delete directly from list (no second confirm in detail)
  const confirmDelete = async () => {
    if (!deleteHabitItem?.id) {
      setDeleteOpen(false);
      return;
    }

    try {
      setDeleting(true);
      await dispatch(deleteHabit({ id: deleteHabitItem.id }));
      setDeleteOpen(false);
      setDeleteHabitItem(null);
    } finally {
      setDeleting(false);
    }
  };

  const header = (
    <SafeAreaView>
      <View style={{ marginBottom: 12 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <View>
            <Text style={{ color: Colors.muted, fontWeight: "900" }}>Hello</Text>
            <Text style={{ color: Colors.text, fontSize: 22, fontWeight: "900" }}>{name || "User"}</Text>
          </View>

          <TouchableOpacity
            onPress={() => navigation.navigate("HabitForm", { mode: "create" })}
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
              backgroundColor: "rgba(34,197,94,0.16)",
              borderWidth: 1,
              borderColor: "rgba(34,197,94,0.25)",
              paddingHorizontal: 12,
              height: 40,
              borderRadius: 999,
            }}
          >
            <Icon name="add-outline" size={18} color={Colors.primary} />
            <Text style={{ color: Colors.primary, fontWeight: "900" }}>New</Text>
          </TouchableOpacity>
        </View>

        <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
          <View style={{ flex: 1 }}>
            <AppTextInput
              label=""
              placeholder="Search habits..."
              value={habitsState.search}
              onChangeText={(t) => dispatch(setSearch(t))}
              rightIcon="filter-outline"
              onRightIconPress={() => setFilterOpen(true)}
            />
          </View>
        </View>

        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <Text style={{ color: Colors.muted, fontWeight: "800" }}>
            {filtered.length} habit{filtered.length === 1 ? "" : "s"}
          </Text>

          <TouchableOpacity onPress={() => dispatch(resetFilterSort())}>
            <Text style={{ color: "rgba(229,231,235,0.75)", fontWeight: "900" }}>Clear</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );

  return (
    <Screen>
      {header}

      <FlatList
        data={filtered}
        keyExtractor={(x) => String(x.h.id)}
        renderItem={({ item }) => {
          const habit = item.h;
          const todayDone = !!completionMap?.[habit.id]?.[tKey];
          return (
            <HabitCard
              habit={habit}
              todayDone={todayDone}
              streak={item.streak}
              onPress={() => goToHabitDetail(habit.id)}
              onToggle={() => onToggle(habit.id)}
              onEdit={() => goToHabitFormEdit(habit)}
              onDelete={() => openDeleteConfirm(habit)}
            />
          );
        }}
        ListEmptyComponent={
          <View
            style={{
              padding: 18,
              backgroundColor: Colors.card,
              borderRadius: 18,
              borderWidth: 1,
              borderColor: Colors.border,
            }}
          >
            <Text style={{ color: Colors.text, fontWeight: "900", fontSize: 16 }}>No habits yet</Text>
            <Text style={{ color: Colors.muted, marginTop: 6 }}>Create your first habit and start a streak.</Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />

      {/* ✅ Custom Delete Confirm Modal (Good UI) */}
      <Modal
        visible={deleteOpen}
        transparent
        animationType="fade"
        onRequestClose={() => {
          if (!deleting) {
            setDeleteOpen(false);
            setDeleteHabitItem(null);
          }
        }}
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
                {"\n"}
                {deleteHabitItem?.title ? `“${deleteHabitItem.title}”` : ""}
              </Text>
            </View>

            <View style={{ flexDirection: "row", gap: 10, marginTop: 18 }}>
              <TouchableOpacity
                onPress={() => {
                  if (deleting) return;
                  setDeleteOpen(false);
                  setDeleteHabitItem(null);
                }}
                activeOpacity={0.9}
                disabled={deleting}
                style={{
                  flex: 1,
                  height: 48,
                  borderRadius: 16,
                  alignItems: "center",
                  justifyContent: "center",
                  borderWidth: 1,
                  borderColor: Colors.border,
                  backgroundColor: Colors.card,
                  opacity: deleting ? 0.7 : 1,
                }}
              >
                <Text style={{ color: Colors.text, fontWeight: "900" }}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={confirmDelete}
                activeOpacity={0.9}
                disabled={deleting}
                style={{
                  flex: 1,
                  height: 48,
                  borderRadius: 16,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: Colors.danger,
                  opacity: deleting ? 0.7 : 1,
                }}
              >
                <Text style={{ color: "#fff", fontWeight: "900" }}>
                  {deleting ? "Deleting..." : "Delete"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <FilterModal
        visible={filterOpen}
        onClose={() => setFilterOpen(false)}
        value={filterDraft}
        onChange={setFilterDraft}
        onReset={() => {
          dispatch(resetFilterSort());
          setFilterOpen(false);
        }}
        onApply={() => {
          dispatch(
            setFilter({
              priority: filterDraft.priority,
              status: filterDraft.status,
              frequency: filterDraft.frequency,
            })
          );
          dispatch(setSort(filterDraft.sort));
          setFilterOpen(false);
        }}
      />
    </Screen>
  );
}
