import { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView, StyleSheet } from "react-native";
import AuthScreen from "./components/AuthScreen";
import MyGroupsScreen from "./components/MyGroupsScreen";
import GroupScreen from "./components/GroupScreen";

export default function App() {
  const [screen, setScreen] = useState("auth");
  const [selectedGroup, setSelectedGroup] = useState(null);

  const openGroup = (group) => {
    setSelectedGroup(group);
    setScreen("group");
  };

  const closeGroup = () => {
    setSelectedGroup(null);
    setScreen("groups");
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="light" />
      {screen === "auth" ? (
        <AuthScreen onAuthenticated={() => setScreen("groups")} />
      ) : null}
      {screen === "groups" ? (
        <MyGroupsScreen
          onLogout={() => setScreen("auth")}
          onOpenGroup={openGroup}
        />
      ) : null}
      {screen === "group" && selectedGroup ? (
        <GroupScreen group={selectedGroup} onBack={closeGroup} />
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#F7F8FA",
  },
});