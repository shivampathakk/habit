// import React, { useMemo, useState } from "react";
// import { View, Text, TouchableOpacity, Platform } from "react-native";
// import Icon from "react-native-vector-icons/Ionicons";
// import { Formik } from "formik";
// import DateTimePicker from "@react-native-community/datetimepicker";
// import Screen from "../../components/Screen";
// import AppTextInput from "../../components/AppTextInput";
// import PrimaryButton from "../../components/PrimaryButton";
// import { Colors } from "../../theme/colors";
// import { habitSchema } from "../../utils/validators";
// import { useDispatch, useSelector } from "react-redux";
// import { createHabit, patchHabit } from "../../store/slices/habitsSlice";

// const CATEGORIES = ["Health", "Study", "Fitness", "Work", "Mindfulness", "Lifestyle"];
// const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// function Chip({ label, active, onPress }) {
//   return (
//     <TouchableOpacity
//       onPress={onPress}
//       style={{
//         paddingHorizontal: 12,
//         paddingVertical: 10,
//         borderRadius: 999,
//         borderWidth: 1,
//         borderColor: active ? Colors.primary : Colors.border,
//         backgroundColor: active ? "rgba(34,197,94,0.12)" : "rgba(255,255,255,0.04)",
//         marginRight: 8,
//         marginBottom: 8,
//       }}
//     >
//       <Text style={{ color: Colors.text, fontWeight: "900" }}>{label}</Text>
//     </TouchableOpacity>
//   );
// }

// export default function HabitFormScreen({ navigation, route }) {
//   const dispatch = useDispatch();
//   const { userId } = useSelector((s) => s.auth);
//   const mode = route?.params?.mode || "create";
//   const editingHabit = route?.params?.habit;

//   const initialValues = useMemo(() => {
//     if (mode === "edit" && editingHabit) {
//       return {
//         title: editingHabit.title || "",
//         description: editingHabit.description || "",
//         category: editingHabit.category || "Health",
//         frequency: editingHabit.frequency || "daily",
//         customDays: editingHabit.customDays || [],
//         startDate: editingHabit.startDate || "",
//         reminderTime: editingHabit.reminderTime || "",
//         priority: editingHabit.priority || "medium",
//         active: editingHabit.active !== false,
//       };
//     }
//     return {
//       title: "",
//       description: "",
//       category: "Health",
//       frequency: "daily",
//       customDays: [],
//       startDate: "",
//       reminderTime: "",
//       priority: "medium",
//       active: true,
//     };
//   }, [mode, editingHabit]);

//   const [showDate, setShowDate] = useState(false);
//   const [showTime, setShowTime] = useState(false);

//   const onSubmit = async (values, { setSubmitting }) => {
//     try {
//       const payload = {
//         userId,
//         title: values.title.trim(),
//         description: values.description?.trim() || "",
//         category: values.category,
//         frequency: values.frequency,
//         customDays: values.frequency === "custom" ? values.customDays : [],
//         startDate: values.startDate,
//         reminderTime: values.reminderTime || "",
//         priority: values.priority,
//         active: values.active,
//         updatedAt: Date.now(),
//       };

//       if (mode === "edit" && editingHabit?.id) {
//         await dispatch(patchHabit({ id: editingHabit.id, patch: payload }));
//         navigation.goBack();
//       } else {
//         await dispatch(
//           createHabit({
//             payload: { ...payload, createdAt: Date.now() },
//           })
//         );
//         navigation.goBack();
//       }
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <Screen>
//       <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
//         <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 6 }}>
//           <Icon name="chevron-back" size={24} color={Colors.text} />
//         </TouchableOpacity>
//         <Text style={{ color: Colors.text, fontSize: 18, fontWeight: "900" }}>
//           {mode === "edit" ? "Edit Habit" : "Create Habit"}
//         </Text>
//         <View style={{ width: 24 }} />
//       </View>

//       <Formik initialValues={initialValues} validationSchema={habitSchema} onSubmit={onSubmit} enableReinitialize>
//         {({ values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting, setFieldValue }) => (
//           <View style={{ marginTop: 10 }}>
//             <AppTextInput
//               label="Habit Title"
//               value={values.title}
//               onChangeText={handleChange("title")}
//               onBlur={handleBlur("title")}
//               error={touched.title && errors.title}
//               placeholder="e.g. Read 20 minutes"
//             />

//             <AppTextInput
//               label="Description (optional)"
//               value={values.description}
//               onChangeText={handleChange("description")}
//               onBlur={handleBlur("description")}
//               placeholder="Anything to remember..."
//             />

//             <Text style={{ color: Colors.muted, fontWeight: "900", marginBottom: 8 }}>Category</Text>
//             <View style={{ flexDirection: "row", flexWrap: "wrap", marginBottom: 8 }}>
//               {CATEGORIES.map((c) => (
//                 <Chip key={c} label={c} active={values.category === c} onPress={() => setFieldValue("category", c)} />
//               ))}
//             </View>
//             {!!(touched.category && errors.category) && <Text style={{ color: Colors.danger }}>{errors.category}</Text>}

//             <Text style={{ color: Colors.muted, fontWeight: "900", marginVertical: 8 }}>Frequency</Text>
//             <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
//               {["daily", "weekly", "custom"].map((f) => (
//                 <Chip
//                   key={f}
//                   label={f.toUpperCase()}
//                   active={values.frequency === f}
//                   onPress={() => setFieldValue("frequency", f)}
//                 />
//               ))}
//             </View>

//             {values.frequency === "custom" && (
//               <>
//                 <Text style={{ color: Colors.muted, fontWeight: "900", marginVertical: 8 }}>Custom Days</Text>
//                 <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
//                   {DAYS.map((d) => (
//                     <Chip
//                       key={d}
//                       label={d}
//                       active={values.customDays.includes(d)}
//                       onPress={() => {
//                         const next = values.customDays.includes(d)
//                           ? values.customDays.filter((x) => x !== d)
//                           : [...values.customDays, d];
//                         setFieldValue("customDays", next);
//                       }}
//                     />
//                   ))}
//                 </View>
//               </>
//             )}

//             <Text style={{ color: Colors.muted, fontWeight: "900", marginVertical: 8 }}>Start Date</Text>
//             <TouchableOpacity
//               onPress={() => setShowDate(true)}
//               style={{
//                 height: 48,
//                 borderRadius: 14,
//                 borderWidth: 1,
//                 borderColor: touched.startDate && errors.startDate ? Colors.danger : Colors.border,
//                 backgroundColor: Colors.card,
//                 justifyContent: "center",
//                 paddingHorizontal: 12,
//                 marginBottom: 6,
//               }}
//             >
//               <Text style={{ color: values.startDate ? Colors.text : "rgba(229,231,235,0.45)", fontWeight: "700" }}>
//                 {values.startDate || "Select date"}
//               </Text>
//             </TouchableOpacity>
//             {!!(touched.startDate && errors.startDate) && <Text style={{ color: Colors.danger }}>{errors.startDate}</Text>}

//             {showDate && (
//               <DateTimePicker
//                 value={values.startDate ? new Date(values.startDate) : new Date()}
//                 mode="date"
//                 display={Platform.OS === "ios" ? "spinner" : "default"}
//                 onChange={(event, selectedDate) => {
//                   setShowDate(false);
//                   if (selectedDate) {
//                     const yyyy = selectedDate.getFullYear();
//                     const mm = String(selectedDate.getMonth() + 1).padStart(2, "0");
//                     const dd = String(selectedDate.getDate()).padStart(2, "0");
//                     setFieldValue("startDate", `${yyyy}-${mm}-${dd}`);
//                   }
//                 }}
//               />
//             )}

//             <Text style={{ color: Colors.muted, fontWeight: "900", marginVertical: 8 }}>Reminder Time (optional)</Text>
//             <TouchableOpacity
//               onPress={() => setShowTime(true)}
//               style={{
//                 height: 48,
//                 borderRadius: 14,
//                 borderWidth: 1,
//                 borderColor: Colors.border,
//                 backgroundColor: Colors.card,
//                 justifyContent: "center",
//                 paddingHorizontal: 12,
//                 marginBottom: 6,
//               }}
//             >
//               <Text style={{ color: values.reminderTime ? Colors.text : "rgba(229,231,235,0.45)", fontWeight: "700" }}>
//                 {values.reminderTime || "Select time"}
//               </Text>
//             </TouchableOpacity>

//             {showTime && (
//               <DateTimePicker
//                 value={values.reminderTime ? new Date(`1970-01-01T${values.reminderTime}:00`) : new Date()}
//                 mode="time"
//                 is24Hour
//                 display={Platform.OS === "ios" ? "spinner" : "default"}
//                 onChange={(event, selectedTime) => {
//                   setShowTime(false);
//                   if (selectedTime) {
//                     const hh = String(selectedTime.getHours()).padStart(2, "0");
//                     const min = String(selectedTime.getMinutes()).padStart(2, "0");
//                     setFieldValue("reminderTime", `${hh}:${min}`);
//                   }
//                 }}
//               />
//             )}

//             <Text style={{ color: Colors.muted, fontWeight: "900", marginVertical: 8 }}>Priority</Text>
//             <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
//               {["high", "medium", "low"].map((p) => (
//                 <Chip
//                   key={p}
//                   label={p.toUpperCase()}
//                   active={values.priority === p}
//                   onPress={() => setFieldValue("priority", p)}
//                 />
//               ))}
//             </View>

//             <View style={{ marginTop: 10 }}>
//               <PrimaryButton title={isSubmitting ? "Saving..." : mode === "edit" ? "Update Habit" : "Create Habit"} onPress={handleSubmit} disabled={isSubmitting} />
//             </View>
//           </View>
//         )}
//       </Formik>
//     </Screen>
//   );
// }




import React, { useMemo, useState, useRef, useCallback } from "react";
import { View, Text, TouchableOpacity, Platform } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { Formik } from "formik";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useFocusEffect } from "@react-navigation/native";

import Screen from "../../components/Screen";
import AppTextInput from "../../components/AppTextInput";
import PrimaryButton from "../../components/PrimaryButton";
import { Colors } from "../../theme/colors";
import { habitSchema } from "../../utils/validators";
import { useDispatch, useSelector } from "react-redux";
import { createHabit, patchHabit } from "../../store/slices/habitsSlice";
import {SafeAreaView} from 'react-native-safe-area-context'

const CATEGORIES = ["Health", "Study", "Fitness", "Work", "Mindfulness", "Lifestyle"];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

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

export default function HabitFormScreen({ navigation, route }) {
  const dispatch = useDispatch();
  const { userId } = useSelector((s) => s.auth);

  const mode = route?.params?.mode || "create";
  const editingHabit = route?.params?.habit;

  const formikRef = useRef(null);

  const initialValues = useMemo(() => {
    if (mode === "edit" && editingHabit) {
      return {
        title: editingHabit.title || "",
        description: editingHabit.description || "",
        category: editingHabit.category || "Health",
        frequency: editingHabit.frequency || "daily",
        customDays: editingHabit.customDays || [],
        startDate: editingHabit.startDate || "",
        reminderTime: editingHabit.reminderTime || "",
        priority: editingHabit.priority || "medium",
        active: editingHabit.active !== false,
      };
    }
    return {
      title: "",
      description: "",
      category: "Health",
      frequency: "daily",
      customDays: [],
      startDate: "",
      reminderTime: "",
      priority: "medium",
      active: true,
    };
  }, [mode, editingHabit]);

  const [showDate, setShowDate] = useState(false);
  const [showTime, setShowTime] = useState(false);

  // ✅ TAB CHANGE FIX:
  // Create mode me screen blur/focus pe reset -> wapas aane pe fields + errors clean
  useFocusEffect(
    useCallback(() => {
      if (mode === "create") {
        // focus pe clean start
        setShowDate(false);
        setShowTime(false);
        // small delay so Formik mount ho jaye
        setTimeout(() => formikRef.current?.resetForm(), 0);
      }

      return () => {
        // blur pe reset
        if (mode === "create") {
          setShowDate(false);
          setShowTime(false);
          formikRef.current?.resetForm();
        }
      };
    }, [mode])
  );

  const onSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      const payload = {
        userId,
        title: values.title.trim(),
        description: values.description?.trim() || "",
        category: values.category,
        frequency: values.frequency,
        customDays: values.frequency === "custom" ? values.customDays : [],
        startDate: values.startDate,
        reminderTime: values.reminderTime || "",
        priority: values.priority,
        active: values.active,
        updatedAt: Date.now(),
      };

      if (mode === "edit" && editingHabit?.id) {
        await dispatch(patchHabit({ id: editingHabit.id, patch: payload }));
        navigation.goBack();
      } else {
        await dispatch(createHabit({ payload: { ...payload, createdAt: Date.now() } }));
        // ✅ create ke baad bhi clean
        resetForm();
        navigation.goBack();
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={{flex:1}}>
    <Screen>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 6 }}>
          <Icon name="chevron-back" size={24} color={Colors.text} />
        </TouchableOpacity>

        <Text style={{ color: Colors.text, fontSize: 18, fontWeight: "900" }}>
          {mode === "edit" ? "Edit Habit" : "Create Habit"}
        </Text>

        <View style={{ width: 24 }} />
      </View>

      <Formik
        innerRef={formikRef}
        initialValues={initialValues}
        validationSchema={habitSchema}
        onSubmit={onSubmit}
        enableReinitialize

        // ✅ LIVE VALIDATION
        validateOnChange={true}
        validateOnBlur={true}
        validateOnMount={false}
      >
        {({
          values,
          errors,
          touched,
          handleBlur,
          handleSubmit,
          isSubmitting,
          setFieldValue,
          setFieldTouched,
          submitCount,
        }) => {
          // show error if touched OR after submit attempt (better UX)
          const showErr = (field) => (touched[field] || submitCount > 0) && errors[field];

          return (
            <View style={{ marginTop: 10 }}>
              <AppTextInput
                label="Habit Title"
                value={values.title}
                onChangeText={(t) => {
                  setFieldTouched("title", true, false);
                  setFieldValue("title", t);
                }}
                onBlur={() => handleBlur("title")}
                error={showErr("title")}
                placeholder="e.g. Read 20 minutes"
              />

              <AppTextInput
                label="Description (optional)"
                value={values.description}
                onChangeText={(t) => {
                  setFieldTouched("description", true, false);
                  setFieldValue("description", t);
                }}
                onBlur={() => handleBlur("description")}
                error={showErr("description")}
                placeholder="Anything to remember..."
              />

              <Text style={{ color: Colors.muted, fontWeight: "900", marginBottom: 8 }}>Category</Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap", marginBottom: 8 }}>
                {CATEGORIES.map((c) => (
                  <Chip
                    key={c}
                    label={c}
                    active={values.category === c}
                    onPress={() => {
                      setFieldTouched("category", true, false);
                      setFieldValue("category", c);
                    }}
                  />
                ))}
              </View>
              {!!showErr("category") && <Text style={{ color: Colors.danger }}>{showErr("category")}</Text>}

              <Text style={{ color: Colors.muted, fontWeight: "900", marginVertical: 8 }}>Frequency</Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                {["daily", "weekly", "custom"].map((f) => (
                  <Chip
                    key={f}
                    label={f.toUpperCase()}
                    active={values.frequency === f}
                    onPress={() => {
                      setFieldTouched("frequency", true, false);
                      setFieldValue("frequency", f);
                      // custom days reset if not custom
                      if (f !== "custom") setFieldValue("customDays", []);
                    }}
                  />
                ))}
              </View>
              {!!showErr("frequency") && <Text style={{ color: Colors.danger }}>{showErr("frequency")}</Text>}

              {values.frequency === "custom" && (
                <>
                  <Text style={{ color: Colors.muted, fontWeight: "900", marginVertical: 8 }}>Custom Days</Text>
                  <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                    {DAYS.map((d) => (
                      <Chip
                        key={d}
                        label={d}
                        active={values.customDays.includes(d)}
                        onPress={() => {
                          setFieldTouched("customDays", true, false);
                          const next = values.customDays.includes(d)
                            ? values.customDays.filter((x) => x !== d)
                            : [...values.customDays, d];
                          setFieldValue("customDays", next);
                        }}
                      />
                    ))}
                  </View>
                </>
              )}

              <Text style={{ color: Colors.muted, fontWeight: "900", marginVertical: 8 }}>Start Date</Text>
              <TouchableOpacity
                onPress={() => {
                  setFieldTouched("startDate", true, false);
                  setShowDate(true);
                }}
                style={{
                  height: 48,
                  borderRadius: 14,
                  borderWidth: 1,
                  borderColor: showErr("startDate") ? Colors.danger : Colors.border,
                  backgroundColor: Colors.card,
                  justifyContent: "center",
                  paddingHorizontal: 12,
                  marginBottom: 6,
                }}
              >
                <Text
                  style={{
                    color: values.startDate ? Colors.text : "rgba(229,231,235,0.45)",
                    fontWeight: "700",
                  }}
                >
                  {values.startDate || "Select date"}
                </Text>
              </TouchableOpacity>
              {!!showErr("startDate") && <Text style={{ color: Colors.danger }}>{showErr("startDate")}</Text>}

              {showDate && (
                <DateTimePicker
                  value={values.startDate ? new Date(values.startDate) : new Date()}
                  mode="date"
                  display={Platform.OS === "ios" ? "spinner" : "default"}
                  onChange={(event, selectedDate) => {
                    setShowDate(false);
                    if (selectedDate) {
                      const yyyy = selectedDate.getFullYear();
                      const mm = String(selectedDate.getMonth() + 1).padStart(2, "0");
                      const dd = String(selectedDate.getDate()).padStart(2, "0");
                      setFieldValue("startDate", `${yyyy}-${mm}-${dd}`);
                      setFieldTouched("startDate", true, false);
                    }
                  }}
                />
              )}

              <Text style={{ color: Colors.muted, fontWeight: "900", marginVertical: 8 }}>
                Reminder Time (optional)
              </Text>
              <TouchableOpacity
                onPress={() => setShowTime(true)}
                style={{
                  height: 48,
                  borderRadius: 14,
                  borderWidth: 1,
                  borderColor: Colors.border,
                  backgroundColor: Colors.card,
                  justifyContent: "center",
                  paddingHorizontal: 12,
                  marginBottom: 6,
                }}
              >
                <Text
                  style={{
                    color: values.reminderTime ? Colors.text : "rgba(229,231,235,0.45)",
                    fontWeight: "700",
                  }}
                >
                  {values.reminderTime || "Select time"}
                </Text>
              </TouchableOpacity>

              {showTime && (
                <DateTimePicker
                  value={values.reminderTime ? new Date(`1970-01-01T${values.reminderTime}:00`) : new Date()}
                  mode="time"
                  is24Hour
                  display={Platform.OS === "ios" ? "spinner" : "default"}
                  onChange={(event, selectedTime) => {
                    setShowTime(false);
                    if (selectedTime) {
                      const hh = String(selectedTime.getHours()).padStart(2, "0");
                      const min = String(selectedTime.getMinutes()).padStart(2, "0");
                      setFieldValue("reminderTime", `${hh}:${min}`);
                    }
                  }}
                />
              )}

              <Text style={{ color: Colors.muted, fontWeight: "900", marginVertical: 8 }}>Priority</Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                {["high", "medium", "low"].map((p) => (
                  <Chip
                    key={p}
                    label={p.toUpperCase()}
                    active={values.priority === p}
                    onPress={() => {
                      setFieldTouched("priority", true, false);
                      setFieldValue("priority", p);
                    }}
                  />
                ))}
              </View>
              {!!showErr("priority") && <Text style={{ color: Colors.danger }}>{showErr("priority")}</Text>}

              <View style={{ marginTop: 10 }}>
                <PrimaryButton
                  title={isSubmitting ? "Saving..." : mode === "edit" ? "Update Habit" : "Create Habit"}
                  onPress={handleSubmit}
                  disabled={isSubmitting}
                />
              </View>
            </View>
          );
        }}
      </Formik>
    </Screen>
    </SafeAreaView>
  );
}





