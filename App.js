import { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView, StyleSheet } from "react-native";
import AuthScreen from "./components/AuthScreen";
import MyGroupsScreen from "./components/MyGroupsScreen";

export default function App() {
  const [screen, setScreen] = useState("auth");

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="dark" />
      {screen === "auth" ? (
        <AuthScreen onAuthenticated={() => setScreen("groups")} />
      ) : (
        <MyGroupsScreen onLogout={() => setScreen("auth")} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#F7F8FA",
  },
});