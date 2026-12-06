import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import FormField from "./FormField";
import PrimaryButton from "./PrimaryButton";

export default function AuthScreen({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isLogin = mode === "login";

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.logo}>
            <View style={styles.logoLeft} />
            <View style={styles.logoRight} />
          </View>
          <Text style={styles.brand}>SplitMate</Text>
          <Text style={styles.heading}>{isLogin ? "Welcome Back!" : "Create Account"}</Text>
          <Text style={styles.subtitle}>
            {isLogin
              ? "Manage your shared expenses with ease."
              : "Start managing shared expenses with your friends."}
          </Text>
        </View>

        <View style={styles.form}>
          {!isLogin ? (
            <FormField
              label="Full Name"
              value={fullName}
              onChangeText={setFullName}
              placeholder="Enter your full name"
              autoCapitalize="words"
            />
          ) : null}

          <FormField
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            keyboardType="email-address"
          />

          <FormField
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            secureTextEntry
            toggleable
          />

          <PrimaryButton
            label={isLogin ? "Login" : "Register"}
            onPress={onAuthenticated}
          />

          <View style={styles.switchRow}>
            <Text style={styles.switchText}>
              {isLogin ? "Don't have an account?" : "Already have an account?"}
            </Text>
            <Pressable
              onPress={() => setMode(isLogin ? "register" : "login")}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text style={styles.switchLink}>{isLogin ? " Register" : " Login"}</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: "#F7F8FA",
  },
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 28,
    paddingVertical: 48,
  },
  header: {
    alignItems: "center",
    marginBottom: 36,
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: "#0A2540",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
    shadowColor: "#0A2540",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },
  logoLeft: {
    width: 14,
    height: 30,
    borderRadius: 4,
    backgroundColor: "#22C55E",
    transform: [{ rotate: "12deg" }],
  },
  logoRight: {
    width: 14,
    height: 30,
    borderRadius: 4,
    backgroundColor: "#FFFFFF",
    marginLeft: 6,
    transform: [{ rotate: "-12deg" }],
  },
  brand: {
    fontSize: 30,
    fontWeight: "800",
    color: "#0A2540",
    letterSpacing: 0.5,
  },
  heading: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0A2540",
    marginTop: 22,
  },
  subtitle: {
    fontSize: 15,
    color: "#64748B",
    marginTop: 8,
    textAlign: "center",
    paddingHorizontal: 12,
  },
  form: {
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 26,
  },
  switchText: {
    fontSize: 15,
    color: "#64748B",
  },
  switchLink: {
    fontSize: 15,
    fontWeight: "700",
    color: "#16A34A",
  },
});