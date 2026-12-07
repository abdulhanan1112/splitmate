import { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView, StyleSheet } from "react-native";
import AuthScreen from "./components/AuthScreen";
import MyGroupsScreen from "./components/MyGroupsScreen";
import GroupScreen from "./components/GroupScreen";
import ExpenseScreen from "./components/ExpenseScreen";

export default function App() {
  const [screen, setScreen] = useState("auth");
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [expenseMode, setExpenseMode] = useState("add");

  const openGroup = (group) => {
    setSelectedGroup(group);
    setScreen("group");
  };

  const closeGroup = () => {
    setSelectedGroup(null);
    setScreen("groups");
  };

  const openAddExpense = () => {
    setExpenseMode("add");
    setScreen("expense");
  };

  const openEditExpense = () => {
    setExpenseMode("edit");
    setScreen("expense");
  };

  const closeExpense = () => {
    setScreen("group");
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
        <GroupScreen
          group={selectedGroup}
          onBack={closeGroup}
          onAddExpense={openAddExpense}
          onEditExpense={openEditExpense}
        />
      ) : null}
      {screen === "expense" && selectedGroup ? (
        <ExpenseScreen
          mode={expenseMode}
          group={selectedGroup}
          onBack={closeExpense}
        />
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