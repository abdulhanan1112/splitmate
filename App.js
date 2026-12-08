import { useRef, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView, StyleSheet } from "react-native";
import AuthScreen from "./components/AuthScreen";
import MyGroupsScreen from "./components/MyGroupsScreen";
import GroupScreen, { INITIAL_EXPENSES, BALANCES } from "./components/GroupScreen";
import ExpenseScreen from "./components/ExpenseScreen";
import ExpenseDetailsScreen from "./components/ExpenseDetailsScreen";
import SettleUpScreen from "./components/SettleUpScreen";

export default function App() {
  const [screen, setScreen] = useState("auth");
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [balances, setBalances] = useState(BALANCES);
  const [expenseMode, setExpenseMode] = useState("add");
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [settlePrefill, setSettlePrefill] = useState(null);
  const nextExpenseId = useRef(100);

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
    setSelectedExpense(null);
    setScreen("expense");
  };

  const openExpenseDetails = (expense) => {
    setSelectedExpense(expense);
    setScreen("expenseDetails");
  };

  const openEditExpense = (expense) => {
    setExpenseMode("edit");
    setSelectedExpense(expense);
    setScreen("expense");
  };

  const closeExpense = () => {
    setScreen("group");
  };

  const closeExpenseDetails = () => {
    setSelectedExpense(null);
    setScreen("group");
  };

  const deleteExpense = (id) => {
    setExpenses((current) => current.filter((item) => item.id !== id));
  };

  const openSettleUp = (prefill) => {
    setSettlePrefill(prefill || null);
    setScreen("settle");
  };

  const closeSettleUp = () => {
    setSettlePrefill(null);
    setScreen("group");
  };

  const saveSettlement = ({ from, to, amountPaisa, note }) => {
    const amount = amountPaisa / 100;
    const settlement = {
      id: nextExpenseId.current++,
      type: "settlement",
      description: "Settlement",
      amount,
      date: new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      from,
      to,
      note,
      payers: [],
      participants: [],
      shares: [],
      enteredBy: "Hanan",
    };
    setExpenses((current) => [settlement, ...current]);
    setBalances((current) =>
      current.map((member) => {
        if (member.name === from) {
          return { ...member, balance: member.balance + amount };
        }
        if (member.name === to) {
          return { ...member, balance: member.balance - amount };
        }
        return member;
      })
    );
    closeSettleUp();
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
          onOpenExpenseDetails={openExpenseDetails}
          onOpenSettleUp={openSettleUp}
          expenses={expenses}
          balances={balances}
        />
      ) : null}
      {screen === "expenseDetails" && selectedGroup && selectedExpense ? (
        <ExpenseDetailsScreen
          expense={selectedExpense}
          group={selectedGroup}
          onBack={closeExpenseDetails}
          onEdit={() => openEditExpense(selectedExpense)}
          onDelete={deleteExpense}
        />
      ) : null}
      {screen === "expense" && selectedGroup ? (
        <ExpenseScreen
          mode={expenseMode}
          group={selectedGroup}
          onBack={closeExpense}
          expense={selectedExpense}
        />
      ) : null}
      {screen === "settle" && selectedGroup ? (
        <SettleUpScreen
          group={selectedGroup}
          onBack={closeSettleUp}
          onSave={saveSettlement}
          prefill={settlePrefill}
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