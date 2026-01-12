// // import React, { useMemo, useState } from "react";
// // import { View, Text, TouchableOpacity, Image, Modal, Alert } from "react-native";
// // import Icon from "react-native-vector-icons/Ionicons";
// // import { Formik } from "formik";
// // import ImagePicker from "react-native-image-crop-picker";
// // import Screen from "../../components/Screen";
// // import AppTextInput from "../../components/AppTextInput";
// // import PrimaryButton from "../../components/PrimaryButton";
// // import StatCard from "../../components/StatCard";
// // import { Colors } from "../../theme/colors";
// // import { useDispatch, useSelector } from "react-redux";
// // import { logout, updateProfile } from "../../store/slices/authSlice";
// // import { profileSchema } from "../../utils/validators";
// // import { api, endpoints } from "../../services/api";
// // import { habitCompletionMap, bestStreakForHabit } from "../../utils/stats";
// // import { todayKey } from "../../utils/date";

// // export default function ProfileScreen() {
// //   const dispatch = useDispatch();
// //   const auth = useSelector((s) => s.auth);
// //   const habits = useSelector((s) => s.habits.items);
// //   const completions = useSelector((s) => s.completions.items);

// //   const [editOpen, setEditOpen] = useState(false);
// //   const [saving, setSaving] = useState(false);

// //   const stats = useMemo(() => {
// //     const activeHabits = habits.filter((h) => h.active !== false);
// //     const map = habitCompletionMap(completions);
// //     const tKey = todayKey();
// //     const doneToday = activeHabits.filter((h) => !!map?.[h.id]?.[tKey]).length;
// //     const pendingToday = Math.max(activeHabits.length - doneToday, 0);
// //     const bestOverall = activeHabits.reduce((mx, h) => Math.max(mx, bestStreakForHabit(h.id, map)), 0);
// //     return { total: activeHabits.length, doneToday, pendingToday, bestOverall };
// //   }, [habits, completions]);

// //   const doLogout = () => {
// //     Alert.alert("Logout?", "You will be returned to the login screen.", [
// //       { text: "Cancel", style: "cancel" },
// //       { text: "Logout", style: "destructive", onPress: () => dispatch(logout()) },
// //     ]);
// //   };

// //   const pickImage = async () => {
// //     try {
// //       const img = await ImagePicker.openPicker({
// //         width: 600,
// //         height: 600,
// //         cropping: true,
// //         mediaType: "photo",
// //       });
// //       return img.path;
// //     } catch {
// //       return null;
// //     }
// //   };

// //   const takePhoto = async () => {
// //     try {
// //       const img = await ImagePicker.openCamera({
// //         width: 600,
// //         height: 600,
// //         cropping: true,
// //         mediaType: "photo",
// //       });
// //       return img.path;
// //     } catch {
// //       return null;
// //     }
// //   };

// //   const updateOnServer = async ({ name, password, profileImage }) => {
// //     // PATCH /users/:id
// //     await api.patch(`${endpoints.users}/${auth.userId}`, {
// //       name,
// //       password,
// //       profileImage: profileImage || "",
// //       updatedAt: Date.now(),
// //     });
// //   };

// //   return (
// //     <Screen>
// //       <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
// //         <Text style={{ color: Colors.text, fontSize: 22, fontWeight: "900" }}>Profile</Text>
// //         <TouchableOpacity onPress={() => setEditOpen(true)} style={{ padding: 6 }}>
// //           <Icon name="create-outline" size={22} color={Colors.text} />
// //         </TouchableOpacity>
// //       </View>

// //       <View style={{ flexDirection: "row", alignItems: "center", marginTop: 14 }}>
// //         <View
// //           style={{
// //             width: 64,
// //             height: 64,
// //             borderRadius: 22,
// //             backgroundColor: "rgba(255,255,255,0.06)",
// //             borderWidth: 1,
// //             borderColor: Colors.border,
// //             overflow: "hidden",
// //             alignItems: "center",
// //             justifyContent: "center",
// //           }}
// //         >
// //           {auth.profileImage ? (
// //             <Image source={{ uri: auth.profileImage }} style={{ width: "100%", height: "100%" }} />
// //           ) : (
// //             <Icon name="person-outline" size={30} color={Colors.muted} />
// //           )}
// //         </View>

// //         <View style={{ marginLeft: 12, flex: 1 }}>
// //           <Text style={{ color: Colors.text, fontSize: 18, fontWeight: "900" }}>{auth.name || "User"}</Text>
// //           <Text style={{ color: Colors.muted, marginTop: 4 }}>{auth.email}</Text>
// //         </View>
// //       </View>

// //       <View style={{ flexDirection: "row", gap: 10, marginTop: 14 }}>
// //         <StatCard title="Habits" value={stats.total} />
// //         <StatCard title="Done Today" value={stats.doneToday} />
// //       </View>
// //       <View style={{ flexDirection: "row", gap: 10, marginTop: 10 }}>
// //         <StatCard title="Pending Today" value={stats.pendingToday} />
// //         <StatCard title="Best Streak" value={stats.bestOverall} />
// //       </View>

// //       <View style={{ marginTop: 16 }}>
// //         <PrimaryButton title="Logout" variant="danger" onPress={doLogout} />
// //       </View>

// //       {/* Edit Modal */}
// //       <Modal visible={editOpen} transparent animationType="fade">
// //         <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.65)", justifyContent: "center", padding: 16 }}>
// //           <View style={{ backgroundColor: Colors.card2, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: Colors.border }}>
// //             <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
// //               <Text style={{ color: Colors.text, fontSize: 18, fontWeight: "900" }}>Edit Profile</Text>
// //               <TouchableOpacity onPress={() => setEditOpen(false)}>
// //                 <Text style={{ color: Colors.muted, fontWeight: "900" }}>Close</Text>
// //               </TouchableOpacity>
// //             </View>

// //             <Formik
// //               initialValues={{ name: auth.name || "", email: auth.email || "", password: "123456", profileImage: auth.profileImage || "" }}
// //               validationSchema={profileSchema}
// //               onSubmit={async (values) => {
// //                 try {
// //                   setSaving(true);
// //                   await updateOnServer({ name: values.name.trim(), password: values.password, profileImage: values.profileImage });
// //                   dispatch(updateProfile({ name: values.name.trim(), profileImage: values.profileImage || "" }));
// //                   setEditOpen(false);
// //                 } catch {
// //                   Alert.alert("Error", "Unable to update profile. Check server/IP.");
// //                 } finally {
// //                   setSaving(false);
// //                 }
// //               }}
// //               enableReinitialize
// //             >
// //               {({ values, errors, touched, handleChange, handleBlur, handleSubmit, setFieldValue }) => (
// //                 <View style={{ marginTop: 12 }}>
// //                   <TouchableOpacity
// //                     onPress={() => {
// //                       Alert.alert("Profile Photo", "Choose an option", [
// //                         { text: "Cancel", style: "cancel" },
// //                         {
// //                           text: "Camera",
// //                           onPress: async () => {
// //                             const p = await takePhoto();
// //                             if (p) setFieldValue("profileImage", p);
// //                           },
// //                         },
// //                         {
// //                           text: "Gallery",
// //                           onPress: async () => {
// //                             const p = await pickImage();
// //                             if (p) setFieldValue("profileImage", p);
// //                           },
// //                         },
// //                       ]);
// //                     }}
// //                     style={{
// //                       flexDirection: "row",
// //                       alignItems: "center",
// //                       gap: 10,
// //                       padding: 12,
// //                       borderRadius: 16,
// //                       borderWidth: 1,
// //                       borderColor: Colors.border,
// //                       backgroundColor: Colors.card,
// //                       marginBottom: 12,
// //                     }}
// //                   >
// //                     <Icon name="image-outline" size={20} color={Colors.text} />
// //                     <Text style={{ color: Colors.text, fontWeight: "900" }}>
// //                       {values.profileImage ? "Change Profile Image" : "Add Profile Image"}
// //                     </Text>
// //                   </TouchableOpacity>

// //                   <AppTextInput
// //                     label="Name"
// //                     value={values.name}
// //                     onChangeText={handleChange("name")}
// //                     onBlur={handleBlur("name")}
// //                     error={touched.name && errors.name}
// //                     placeholder="Your name"
// //                   />

// //                   <AppTextInput
// //                     label="Email (not editable)"
// //                     value={values.email}
// //                     onChangeText={handleChange("email")}
// //                     onBlur={handleBlur("email")}
// //                     editable={false}
// //                     placeholder="Email"
// //                   />

// //                   <AppTextInput
// //                     label="Password"
// //                     isPassword
// //                     value={values.password}
// //                     onChangeText={handleChange("password")}
// //                     onBlur={handleBlur("password")}
// //                     error={touched.password && errors.password}
// //                     placeholder="Min 6 chars, 1 number"
// //                   />

// //                   <PrimaryButton title={saving ? "Saving..." : "Save"} onPress={handleSubmit} disabled={saving} />
// //                 </View>
// //               )}
// //             </Formik>
// //           </View>
// //         </View>
// //       </Modal>
// //     </Screen>
// //   );
// // }



// import React, { useMemo, useState, useEffect } from "react";
// import { View, Text, TouchableOpacity, Image, Modal, Alert } from "react-native";
// import Icon from "react-native-vector-icons/Ionicons";
// import { Formik } from "formik";
// import ImagePicker from "react-native-image-crop-picker";
// import Screen from "../../components/Screen";
// import AppTextInput from "../../components/AppTextInput";
// import PrimaryButton from "../../components/PrimaryButton";
// import StatCard from "../../components/StatCard";
// import { Colors } from "../../theme/colors";
// import { useDispatch, useSelector } from "react-redux";
// import { logout, updateProfile } from "../../store/slices/authSlice";
// import { profileEditSchema } from "../../utils/validators";
// import { api, endpoints } from "../../services/api";
// import { habitCompletionMap, bestStreakForHabit } from "../../utils/stats";
// import { todayKey } from "../../utils/date";
// import {SafeAreaView} from 'react-native-safe-area-context';
// export default function ProfileScreen() {
//   const dispatch = useDispatch();
//   const auth = useSelector((s) => s.auth);
//   const habits = useSelector((s) => s.habits.items);
//   const completions = useSelector((s) => s.completions.items);

//   const [editOpen, setEditOpen] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [currentUser, setCurrentUser] = useState(null);

//   const stats = useMemo(() => {
//     const activeHabits = habits.filter((h) => h.active !== false);
//     const map = habitCompletionMap(completions);
//     const tKey = todayKey();
//     const doneToday = activeHabits.filter((h) => !!map?.[h.id]?.[tKey]).length;
//     const pendingToday = Math.max(activeHabits.length - doneToday, 0);
//     const bestOverall = activeHabits.reduce(
//       (mx, h) => Math.max(mx, bestStreakForHabit(h.id, map)),
//       0
//     );
//     return { total: activeHabits.length, doneToday, pendingToday, bestOverall };
//   }, [habits, completions]);

//   useEffect(() => {
//     const loadUser = async () => {
//       try {
//         const res = await api.get(`${endpoints.users}/${auth.userId}`);
//         setCurrentUser(res.data);
//       } catch {
//         setCurrentUser(null);
//       }
//     };
//     if (editOpen) loadUser();
//   }, [editOpen, auth.userId]);

//   const doLogout = () => {
//     Alert.alert("Logout?", "You will be returned to the login screen.", [
//       { text: "Cancel", style: "cancel" },
//       { text: "Logout", style: "destructive", onPress: () => dispatch(logout()) },
//     ]);
//   };

//   const pickImage = async () => {
//     try {
//       const img = await ImagePicker.openPicker({
//         width: 600,
//         height: 600,
//         cropping: true,
//         mediaType: "photo",
//       });
//       return img.path;
//     } catch {
//       return null;
//     }
//   };

//   const takePhoto = async () => {
//     try {
//       const img = await ImagePicker.openCamera({
//         width: 600,
//         height: 600,
//         cropping: true,
//         mediaType: "photo",
//       });
//       return img.path;
//     } catch {
//       return null;
//     }
//   };

//   const updateOnServer = async ({ name, password, profileImage }) => {
//     // PATCH /users/:id
//     // If password is empty/null, keep existing password (do not overwrite)
//     const patch = {
//       name,
//       profileImage: profileImage || "",
//       updatedAt: Date.now(),
//     };
//     if (password) patch.password = password;
//     await api.patch(`${endpoints.users}/${auth.userId}`, patch);
//   };

//   return (
//     <SafeAreaView style={{flex:1}}>
//     <Screen>
//       <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
//         <Text style={{ color: Colors.text, fontSize: 22, fontWeight: "900" }}>Profile</Text>
//         <TouchableOpacity onPress={() => setEditOpen(true)} style={{ padding: 6 }}>
//           <Icon name="create-outline" size={22} color={Colors.text} />
//         </TouchableOpacity>
//       </View>

//       <View style={{ flexDirection: "row", alignItems: "center", marginTop: 14 }}>
//         <View
//           style={{
//             width: 64,
//             height: 64,
//             borderRadius: 22,
//             backgroundColor: "rgba(255,255,255,0.06)",
//             borderWidth: 1,
//             borderColor: Colors.border,
//             overflow: "hidden",
//             alignItems: "center",
//             justifyContent: "center",
//           }}
//         >
//           {auth.profileImage ? (
//             <Image source={{ uri: auth.profileImage }} style={{ width: "100%", height: "100%" }} />
//           ) : (
//             <Icon name="person-outline" size={30} color={Colors.muted} />
//           )}
//         </View>

//         <View style={{ marginLeft: 12, flex: 1 }}>
//           <Text style={{ color: Colors.text, fontSize: 18, fontWeight: "900" }}>
//             {auth.name || "User"}
//           </Text>
//           <Text style={{ color: Colors.muted, marginTop: 4 }}>{auth.email}</Text>
//         </View>
//       </View>

//       <View style={{ flexDirection: "row", gap: 10, marginTop: 14 }}>
//         <StatCard title="Habits" value={stats.total} />
//         <StatCard title="Done Today" value={stats.doneToday} />
//       </View>
//       <View style={{ flexDirection: "row", gap: 10, marginTop: 10 }}>
//         <StatCard title="Pending Today" value={stats.pendingToday} />
//         <StatCard title="Best Streak" value={stats.bestOverall} />
//       </View>

//       <View style={{ marginTop: 16 }}>
//         <PrimaryButton title="Logout" variant="danger" onPress={doLogout} />
//       </View>

//       {/* Edit Modal */}
//       <Modal visible={editOpen} transparent animationType="fade">
//         <View
//           style={{
//             flex: 1,
//             backgroundColor: "rgba(0,0,0,0.65)",
//             justifyContent: "center",
//             padding: 16,
//           }}
//         >
//           <View
//             style={{
//               backgroundColor: Colors.card2,
//               borderRadius: 20,
//               padding: 16,
//               borderWidth: 1,
//               borderColor: Colors.border,
//             }}
//           >
//             <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
//               <Text style={{ color: Colors.text, fontSize: 18, fontWeight: "900" }}>
//                 Edit Profile
//               </Text>
//               <TouchableOpacity onPress={() => setEditOpen(false)}>
//                 <Text style={{ color: Colors.muted, fontWeight: "900" }}>Close</Text>
//               </TouchableOpacity>
//             </View>

//             <Formik
//               initialValues={{
//                 name: auth.name || "",
//                 email: auth.email || "",
//                 password: "",
//                 profileImage: auth.profileImage || "",
//               }}
//               validationSchema={profileEditSchema}
//               onSubmit={async (values) => {
//                 try {
//                   setSaving(true);

//                   await updateOnServer({
//                     name: values.name.trim(),
//                     password: values.password || currentUser?.password || null,
//                     profileImage: values.profileImage,
//                   });

//                   dispatch(
//                     updateProfile({
//                       name: values.name.trim(),
//                       profileImage: values.profileImage || "",
//                     })
//                   );

//                   setEditOpen(false);
//                 } catch {
//                   Alert.alert("Error", "Unable to update profile. Check server/IP.");
//                 } finally {
//                   setSaving(false);
//                 }
//               }}
//               enableReinitialize
//             >
//               {({ values, errors, touched, handleChange, handleBlur, handleSubmit, setFieldValue }) => (
//                 <View style={{ marginTop: 12 }}>
//                   <TouchableOpacity
//                     onPress={() => {
//                       Alert.alert("Profile Photo", "Choose an option", [
//                         { text: "Cancel", style: "cancel" },
//                         {
//                           text: "Camera",
//                           onPress: async () => {
//                             const p = await takePhoto();
//                             if (p) setFieldValue("profileImage", p);
//                           },
//                         },
//                         {
//                           text: "Gallery",
//                           onPress: async () => {
//                             const p = await pickImage();
//                             if (p) setFieldValue("profileImage", p);
//                           },
//                         },
//                       ]);
//                     }}
//                     style={{
//                       flexDirection: "row",
//                       alignItems: "center",
//                       gap: 10,
//                       padding: 12,
//                       borderRadius: 16,
//                       borderWidth: 1,
//                       borderColor: Colors.border,
//                       backgroundColor: Colors.card,
//                       marginBottom: 12,
//                     }}
//                   >
//                     <Icon name="image-outline" size={20} color={Colors.text} />
//                     <Text style={{ color: Colors.text, fontWeight: "900" }}>
//                       {values.profileImage ? "Change Profile Image" : "Add Profile Image"}
//                     </Text>
//                   </TouchableOpacity>

//                   <AppTextInput
//                     label="Name"
//                     value={values.name}
//                     onChangeText={handleChange("name")}
//                     onBlur={handleBlur("name")}
//                     error={touched.name && errors.name}
//                     placeholder="Your name"
//                   />

//                   <AppTextInput
//                     label="Email (not editable)"
//                     value={values.email}
//                     onChangeText={handleChange("email")}
//                     onBlur={handleBlur("email")}
//                     editable={false}
//                     placeholder="Email"
//                   />

//                   <AppTextInput
//                     label="Password (optional)"
//                     isPassword
//                     value={values.password}
//                     onChangeText={handleChange("password")}
//                     onBlur={handleBlur("password")}
//                     error={touched.password && errors.password}
//                     placeholder="Leave blank to keep same"
//                   />

//                   <PrimaryButton
//                     title={saving ? "Saving..." : "Save"}
//                     onPress={handleSubmit}
//                     disabled={saving}
//                   />
//                 </View>
//               )}
//             </Formik>
//           </View>
//         </View>
//       </Modal>
//     </Screen>
//     </SafeAreaView>
//   );
// }




import React, { useMemo, useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Image, Modal, Alert } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { Formik } from "formik";
import ImagePicker from "react-native-image-crop-picker";
import Screen from "../../components/Screen";
import AppTextInput from "../../components/AppTextInput";
import PrimaryButton from "../../components/PrimaryButton";
import StatCard from "../../components/StatCard";
import { Colors } from "../../theme/colors";
import { useDispatch, useSelector } from "react-redux";
import { logout, updateProfile } from "../../store/slices/authSlice";
import { profileEditSchema } from "../../utils/validators";
import { api, endpoints } from "../../services/api";
import { habitCompletionMap, bestStreakForHabit } from "../../utils/stats";
import { todayKey } from "../../utils/date";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const dispatch = useDispatch();
  const auth = useSelector((s) => s.auth);
  const habits = useSelector((s) => s.habits.items);
  const completions = useSelector((s) => s.completions.items);

  const [editOpen, setEditOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // ✅ Custom logout modal state
  const [logoutOpen, setLogoutOpen] = useState(false);

  const stats = useMemo(() => {
    const activeHabits = habits.filter((h) => h.active !== false);
    const map = habitCompletionMap(completions);
    const tKey = todayKey();
    const doneToday = activeHabits.filter((h) => !!map?.[h.id]?.[tKey]).length;
    const pendingToday = Math.max(activeHabits.length - doneToday, 0);
    const bestOverall = activeHabits.reduce(
      (mx, h) => Math.max(mx, bestStreakForHabit(h.id, map)),
      0
    );
    return { total: activeHabits.length, doneToday, pendingToday, bestOverall };
  }, [habits, completions]);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const res = await api.get(`${endpoints.users}/${auth.userId}`);
        setCurrentUser(res.data);
      } catch {
        setCurrentUser(null);
      }
    };
    if (editOpen) loadUser();
  }, [editOpen, auth.userId]);

  // ✅ Open custom modal instead of Alert
  const doLogout = () => {
    setLogoutOpen(true);
  };

  const pickImage = async () => {
    try {
      const img = await ImagePicker.openPicker({
        width: 600,
        height: 600,
        cropping: true,
        mediaType: "photo",
      });
      return img.path;
    } catch {
      return null;
    }
  };

  const takePhoto = async () => {
    try {
      const img = await ImagePicker.openCamera({
        width: 600,
        height: 600,
        cropping: true,
        mediaType: "photo",
      });
      return img.path;
    } catch {
      return null;
    }
  };

  const updateOnServer = async ({ name, password, profileImage }) => {
    // PATCH /users/:id
    // If password is empty/null, keep existing password (do not overwrite)
    const patch = {
      name,
      profileImage: profileImage || "",
      updatedAt: Date.now(),
    };
    if (password) patch.password = password;
    await api.patch(`${endpoints.users}/${auth.userId}`, patch);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Screen>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <Text style={{ color: Colors.text, fontSize: 22, fontWeight: "900" }}>Profile</Text>
          <TouchableOpacity onPress={() => setEditOpen(true)} style={{ padding: 6 }}>
            <Icon name="create-outline" size={22} color={Colors.text} />
          </TouchableOpacity>
        </View>

        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 14 }}>
          <View
            style={{
              width: 64,
              height: 64,
              borderRadius: 22,
              backgroundColor: "rgba(255,255,255,0.06)",
              borderWidth: 1,
              borderColor: Colors.border,
              overflow: "hidden",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {auth.profileImage ? (
              <Image source={{ uri: auth.profileImage }} style={{ width: "100%", height: "100%" }} />
            ) : (
              <Icon name="person-outline" size={30} color={Colors.muted} />
            )}
          </View>

          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={{ color: Colors.text, fontSize: 18, fontWeight: "900" }}>
              {auth.name || "User"}
            </Text>
            <Text style={{ color: Colors.muted, marginTop: 4 }}>{auth.email}</Text>
          </View>
        </View>

        <View style={{ flexDirection: "row", gap: 10, marginTop: 14 }}>
          <StatCard title="Habits" value={stats.total} />
          <StatCard title="Done Today" value={stats.doneToday} />
        </View>
        <View style={{ flexDirection: "row", gap: 10, marginTop: 10 }}>
          <StatCard title="Pending Today" value={stats.pendingToday} />
          <StatCard title="Best Streak" value={stats.bestOverall} />
        </View>

        <View style={{ marginTop: 16 }}>
          <PrimaryButton title="Logout" variant="danger" onPress={doLogout} />
        </View>

        {/* ✅ Custom Logout Confirm Modal (good UI) */}
        <Modal
          visible={logoutOpen}
          transparent
          animationType="fade"
          onRequestClose={() => setLogoutOpen(false)}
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
                  <Icon name="log-out-outline" size={26} color={Colors.danger} />
                </View>

                <Text style={{ color: Colors.text, fontSize: 18, fontWeight: "900", marginTop: 12 }}>
                  Confirm Logout
                </Text>

                <Text style={{ color: Colors.muted, marginTop: 6, textAlign: "center", lineHeight: 20 }}>
                  Are you sure you want to logout?
                  {"\n"}You’ll be returned to the login screen.
                </Text>
              </View>

              <View style={{ flexDirection: "row", gap: 10, marginTop: 18 }}>
                <TouchableOpacity
                  onPress={() => setLogoutOpen(false)}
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
                >
                  <Text style={{ color: Colors.text, fontWeight: "900" }}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    setLogoutOpen(false);
                    dispatch(logout());
                  }}
                  activeOpacity={0.9}
                  style={{
                    flex: 1,
                    height: 48,
                    borderRadius: 16,
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: Colors.danger,
                  }}
                >
                  <Text style={{ color: "#fff", fontWeight: "900" }}>Logout</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Edit Modal */}
        <Modal visible={editOpen} transparent animationType="fade">
          <View
            style={{
              flex: 1,
              backgroundColor: "rgba(0,0,0,0.65)",
              justifyContent: "center",
              padding: 16,
            }}
          >
            <View
              style={{
                backgroundColor: Colors.card2,
                borderRadius: 20,
                padding: 16,
                borderWidth: 1,
                borderColor: Colors.border,
              }}
            >
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <Text style={{ color: Colors.text, fontSize: 18, fontWeight: "900" }}>
                  Edit Profile
                </Text>
                <TouchableOpacity onPress={() => setEditOpen(false)}>
                  <Text style={{ color: Colors.muted, fontWeight: "900" }}>Close</Text>
                </TouchableOpacity>
              </View>

              <Formik
                initialValues={{
                  name: auth.name || "",
                  email: auth.email || "",
                  password: "",
                  profileImage: auth.profileImage || "",
                }}
                validationSchema={profileEditSchema}
                onSubmit={async (values) => {
                  try {
                    setSaving(true);

                    await updateOnServer({
                      name: values.name.trim(),
                      password: values.password || currentUser?.password || null,
                      profileImage: values.profileImage,
                    });

                    dispatch(
                      updateProfile({
                        name: values.name.trim(),
                        profileImage: values.profileImage || "",
                      })
                    );

                    setEditOpen(false);
                  } catch {
                    Alert.alert("Error", "Unable to update profile. Check server/IP.");
                  } finally {
                    setSaving(false);
                  }
                }}
                enableReinitialize
              >
                {({ values, errors, touched, handleChange, handleBlur, handleSubmit, setFieldValue }) => (
                  <View style={{ marginTop: 12 }}>
                    <TouchableOpacity
                      onPress={() => {
                        Alert.alert("Profile Photo", "Choose an option", [
                          { text: "Cancel", style: "cancel" },
                          {
                            text: "Camera",
                            onPress: async () => {
                              const p = await takePhoto();
                              if (p) setFieldValue("profileImage", p);
                            },
                          },
                          {
                            text: "Gallery",
                            onPress: async () => {
                              const p = await pickImage();
                              if (p) setFieldValue("profileImage", p);
                            },
                          },
                        ]);
                      }}
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 10,
                        padding: 12,
                        borderRadius: 16,
                        borderWidth: 1,
                        borderColor: Colors.border,
                        backgroundColor: Colors.card,
                        marginBottom: 12,
                      }}
                    >
                      <Icon name="image-outline" size={20} color={Colors.text} />
                      <Text style={{ color: Colors.text, fontWeight: "900" }}>
                        {values.profileImage ? "Change Profile Image" : "Add Profile Image"}
                      </Text>
                    </TouchableOpacity>

                    <AppTextInput
                      label="Name"
                      value={values.name}
                      onChangeText={handleChange("name")}
                      onBlur={handleBlur("name")}
                      error={touched.name && errors.name}
                      placeholder="Your name"
                    />

                    <AppTextInput
                      label="Email (not editable)"
                      value={values.email}
                      onChangeText={handleChange("email")}
                      onBlur={handleBlur("email")}
                      editable={false}
                      placeholder="Email"
                    />

                    <AppTextInput
                      label="Password (optional)"
                      isPassword
                      value={values.password}
                      onChangeText={handleChange("password")}
                      onBlur={handleBlur("password")}
                      error={touched.password && errors.password}
                      placeholder="Leave blank to keep same"
                    />

                    <PrimaryButton
                      title={saving ? "Saving..." : "Save"}
                      onPress={handleSubmit}
                      disabled={saving}
                    />
                  </View>
                )}
              </Formik>
            </View>
          </View>
        </Modal>
      </Screen>
    </SafeAreaView>
  );
}
