import React, { useState } from "react";
import { View, Text, Modal, TouchableOpacity } from "react-native";
import { Formik } from "formik";
import Screen from "../../components/Screen";
import AppTextInput from "../../components/AppTextInput";
import PrimaryButton from "../../components/PrimaryButton";
import { Colors } from "../../theme/colors";
import { signupSchema } from "../../utils/validators";
import { api, endpoints } from "../../services/api";

export default function SignupScreen({ navigation }) {
  const [successOpen, setSuccessOpen] = useState(false);
  const [serverError, setServerError] = useState("");

  const onSignup = async (values, { setSubmitting }) => {
    setServerError("");
    try {
      const existsRes = await api.get(`${endpoints.users}?email=${encodeURIComponent(values.email)}`);
      if (existsRes.data?.length) {
        setServerError("Email already exists");
        return;
      }

      await api.post(endpoints.users, {
        name: values.name,
        email: values.email,
        password: values.password,
        role: "user",
        status: "active",
        profileImage: "",
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });

      setSuccessOpen(true);
    } catch (e) {
      setServerError("Unable to signup. Check server/IP and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Screen style={{ justifyContent: "center" }}>
      <Text style={{ color: Colors.text, fontSize: 28, fontWeight: "900" }}>Create account</Text>
      <Text style={{ color: Colors.muted, marginTop: 6, marginBottom: 18 }}>Start building better routines.</Text>

      <Formik
        initialValues={{ name: "", email: "", password: "", confirmPassword: "" }}
        validationSchema={signupSchema}
        onSubmit={onSignup}
      >
        {({ values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting }) => (
          <>
            <AppTextInput
              label="Name"
              value={values.name}
              onChangeText={handleChange("name")}
              onBlur={handleBlur("name")}
              error={touched.name && errors.name}
              placeholder="Your name"
            />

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
              placeholder="Min 6 chars, 1 number"
            />

            <AppTextInput
              label="Confirm Password"
              isPassword
              value={values.confirmPassword}
              onChangeText={handleChange("confirmPassword")}
              onBlur={handleBlur("confirmPassword")}
              error={touched.confirmPassword && errors.confirmPassword}
              placeholder="Re-enter password"
            />

            {!!serverError && <Text style={{ color: Colors.danger, marginBottom: 10 }}>{serverError}</Text>}

            <PrimaryButton title={isSubmitting ? "Creating..." : "Sign up"} onPress={handleSubmit} disabled={isSubmitting} />

            <TouchableOpacity onPress={() => navigation.replace("Login")} style={{ marginTop: 14 }}>
              <Text style={{ color: Colors.muted }}>
                Already have an account? <Text style={{ color: Colors.text, fontWeight: "900" }}>Login</Text>
              </Text>
            </TouchableOpacity>
          </>
        )}
      </Formik>

      <Modal visible={successOpen} transparent animationType="fade">
        <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.65)", justifyContent: "center", padding: 20 }}>
          <View style={{ backgroundColor: Colors.card2, borderRadius: 20, padding: 18, borderWidth: 1, borderColor: Colors.border }}>
            <Text style={{ color: Colors.text, fontSize: 18, fontWeight: "900", marginBottom: 6 }}>
              Signup successful ✅
            </Text>
            <Text style={{ color: Colors.muted, marginBottom: 14 }}>
              Now login with your email and password.
            </Text>
            <PrimaryButton
              title="Go to Login"
              onPress={() => {
                setSuccessOpen(false);
                navigation.replace("Login");
              }}
            />
          </View>
        </View>
      </Modal>
    </Screen>
  );
}
