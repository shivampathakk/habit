import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Formik } from "formik";
import { loginSchema } from "../../utils/validators";
import Screen from "../../components/Screen";
import AppTextInput from "../../components/AppTextInput";
import PrimaryButton from "../../components/PrimaryButton";
import { Colors } from "../../theme/colors";
import { api, endpoints } from "../../services/api";
import { useDispatch } from "react-redux";
import { setAuth } from "../../store/slices/authSlice";

export default function LoginScreen({ navigation }) {
  const [serverError, setServerError] = useState("");
  const dispatch = useDispatch();

  const onLogin = async (values, { setSubmitting }) => {
    setServerError("");
    try {
      const res = await api.get(
        `${endpoints.users}?email=${encodeURIComponent(values.email)}&password=${encodeURIComponent(values.password)}`
      );
      const user = res.data?.[0];
      if (!user) {
        setServerError("Invalid email or password");
        return;
      }
      if (user.status === "blocked") {
        setServerError("Your account is blocked. Contact admin.");
        return;
      }
      dispatch(
        setAuth({
          userId: user.id,
          role: user.role,
          name: user.name,
          email: user.email,
          profileImage: user.profileImage,
        })
      );
    } catch (e) {
      setServerError("Unable to login. Check server/IP and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Screen style={{ justifyContent: "center" }}>
      <Text style={{ color: Colors.text, fontSize: 28, fontWeight: "900" }}>Welcome back</Text>
      <Text style={{ color: Colors.muted, marginTop: 6, marginBottom: 18 }}>
        Track habits. Build streaks. Stay consistent.
      </Text>

      <Formik initialValues={{ email: "", password: "" }} validationSchema={loginSchema} onSubmit={onLogin}>
        {({ values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting }) => (
          <>
            <AppTextInput
              label="Email"
              value={values.email}
              onChangeText={handleChange("email")}
              onBlur={handleBlur("email")}
              error={touched.email && errors.email}
              placeholder="you@email.com"
              keyboardType="email-address"
            />

            <AppTextInput
              label="Password"
              isPassword
              value={values.password}
              onChangeText={handleChange("password")}
              onBlur={handleBlur("password")}
              error={touched.password && errors.password}
              placeholder="Your password"
            />

            {!!serverError && <Text style={{ color: Colors.danger, marginBottom: 10 }}>{serverError}</Text>}

            <PrimaryButton title={isSubmitting ? "Logging in..." : "Login"} onPress={handleSubmit} disabled={isSubmitting} />

            <TouchableOpacity onPress={() => navigation.navigate("Signup")} style={{ marginTop: 14 }}>
              <Text style={{ color: Colors.muted }}>
                New here? <Text style={{ color: Colors.text, fontWeight: "900" }}>Create account</Text>
              </Text>
            </TouchableOpacity>

            <View style={{ marginTop: 18, padding: 12, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, backgroundColor: "rgba(255,255,255,0.04)" }}>
              <Text style={{ color: Colors.muted, fontWeight: "900" }}>Seeded Admin</Text>
              <Text style={{ color: Colors.text, marginTop: 6 }}>admin@habit.com / admin123</Text>
            </View>
          </>
        )}
      </Formik>
    </Screen>
  );
}
