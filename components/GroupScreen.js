import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export const INITIAL_EXPENSES = [
  {
    id: 1,
    type: "expense",
    description: "Dinner",
    amount: 500,
    date: "5 December 2026",
    payers: [
      { member: "Ali", amount: 200 },
      { member: "Ahmed", amount: 300 },
    ],
    participants: ["Ali", "Ahmed", "Hamza"],
    shares: [
      { name: "Ali", share: 166.67 },
      { name: "Ahmed", share: 166.67 },
      { name: "Hamza", share: 166.66 },
    ],
    enteredBy: "Hanan",
  },
  {
    id: 2,
    type: "expense",
    description: "Petrol",
    amount: 2000,
    date: "4 December 2026",
    payers: [{ member: "Ahmed", amount: 2000 }],
    participants: ["Ali", "Ahmed", "Hamza", "Hanan", "Usman"],
    shares: [
      { name: "Ali", share: 400 },
      { name: "Ahmed", share: 400 },
      { name: "Hamza", share: 400 },
      { name: "Hanan", share: 400 },
      { name: "Usman", share: 400 },
    ],
    enteredBy: "Hanan",
  },
  {
    id: 3,
    type: "expense",
    description: "Movie Tickets",
    amount: 1200,
    date: "3 December 2026",
    payers: [{ member: "Hamza", amount: 1200 }],
    participants: ["Ali", "Ahmed", "Hamza", "Hanan", "Usman"],
    shares: [
      { name: "Ali", share: 240 },
      { name: "Ahmed", share: 240 },
      { name: "Hamza", share: 240 },
      { name: "Hanan", share: 240 },
      { name: "Usman", share: 240 },
    ],
    enteredBy: "Hanan",
  },
  {
    id: 4,
    type: "settlement",
    description: "Settlement",
    amount: 300,
    date: "2 December 2026",
    from: "Ali",
    to: "Ahmed",
    payers: [],
    participants: [],
    shares: [],
    enteredBy: "Hanan",
  },
];

export const BALANCES = [
  { name: "Ali", balance: 800 },
  { name: "Ahmed", balance: -450 },
  { name: "Hamza", balance: -250 },
  { name: "Hanan", balance: 300 },
  { name: "Usman", balance: -400 },
];

const SUGGESTED = [
  { from: "Ahmed", to: "Ali", amount: 450 },
  { from: "Hamza", to: "Ali", amount: 250 },
  { from: "Usman", to: "Hanan", amount: 300 },
  { from: "Usman", to: "Ali", amount: 100 },
];

const INITIAL_MEMBERS = [
  { name: "Ali", email: "ali@example.com" },
  { name: "Ahmed", email: "ahmed@example.com" },
  { name: "Hamza", email: "hamza@example.com" },
  { name: "Hanan", email: "hanan@example.com" },
  { name: "Usman", email: "usman@example.com" },
];

const TABS = [
  { key: "history", label: "History" },
  { key: "balances", label: "Balances" },
  { key: "members", label: "Members" },
];

function formatAmount(value) {
  return `Rs. ${Math.abs(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function balanceColor(value) {
  if (value > 0) {
    return "#16A34A";
  }
  if (value < 0) {
    return "#DC2626";
  }
  return "#64748B";
}

function HistoryRow({ item, onOpen }) {
  const isSettlement = item.type === "settlement";
  const payerLabel = isSettlement
    ? `${item.from} paid ${item.to}`
    : `Paid by ${item.payers.map((payer) => payer.member).join(", ")}`;
  return (
    <Pressable
      style={styles.historyRow}
      onPress={() => {
        if (!isSettlement) {
          onOpen(item);
        }
      }}
      android_ripple={{ color: "rgba(10, 37, 64, 0.06)" }}
    >
      <View style={[styles.historyIcon, isSettlement && styles.historyIconSettlement]}>
        <View style={isSettlement ? styles.settlementArrow : styles.expenseBar} />
      </View>
      <View style={styles.historyBody}>
        <Text style={styles.historyTitle}>{item.description}</Text>
        <Text style={styles.historyMeta}>{payerLabel}</Text>
        <Text style={styles.historyDate}>{item.date}</Text>
      </View>
      <Text style={[styles.historyAmount, { color: isSettlement ? "#16A34A" : "#0A2540" }]}>
        {formatAmount(item.amount)}
      </Text>
    </Pressable>
  );
}

function HistoryTab({ expenses, onOpen }) {
  if (expenses.length === 0) {
    return (
      <View style={styles.tabEmpty}>
        <Text style={styles.tabEmptyText}>No expenses yet. Tap Add expense.</Text>
      </View>
    );
  }
  return (
    <View>
      {expenses.map((item) => (
        <HistoryRow key={item.id} item={item} onOpen={onOpen} />
      ))}
    </View>
  );
}

function BalancesTab({ balances, onSettle }) {
  const hasBalance = balances.some((member) => member.balance !== 0);
  return (
    <View>
      <View style={styles.card}>
        {balances.map((member) => (
          <View key={member.name} style={styles.balanceRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{member.name.charAt(0)}</Text>
            </View>
            <Text style={styles.memberName}>{member.name}</Text>
            <Text style={[styles.balanceValue, { color: balanceColor(member.balance) }]}>
              {member.balance > 0 ? "+" : member.balance < 0 ? "-" : ""}
              {formatAmount(member.balance)}
            </Text>
          </View>
        ))}
      </View>

      <Text style={styles.subSectionTitle}>Who pays whom</Text>
      {!hasBalance ? (
        <View style={styles.tabEmpty}>
          <Text style={styles.tabEmptyText}>Everyone is settled up.</Text>
        </View>
      ) : (
        <View style={styles.card}>
          {SUGGESTED.map((payment, index) => (
            <Pressable
              key={`${payment.from}-${payment.to}-${index}`}
              style={styles.suggestedRow}
              onPress={() => onSettle({ from: payment.from, to: payment.to, amount: payment.amount })}
              android_ripple={{ color: "rgba(10, 37, 64, 0.06)" }}
            >
              <View style={styles.transferIcon}>
                <View style={styles.transferArrow} />
              </View>
              <Text style={styles.suggestedText}>
                <Text style={styles.suggestedName}>{payment.from}</Text> pays{" "}
                <Text style={styles.suggestedName}>{payment.to}</Text>
              </Text>
              <Text style={styles.suggestedAmount}>{formatAmount(payment.amount)}</Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

function MembersTab() {
  const [members, setMembers] = useState(INITIAL_MEMBERS);
  const [email, setEmail] = useState("");

  const addMember = () => {
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!valid) {
      return;
    }
    if (members.some((member) => member.email === trimmed)) {
      setEmail("");
      return;
    }
    const name = trimmed.split("@")[0];
    setMembers((current) => [...current, { name, email: trimmed }]);
    setEmail("");
  };

  return (
    <View>
      <View style={styles.addMemberRow}>
        <TextInput
          style={styles.addMemberInput}
          value={email}
          onChangeText={setEmail}
          placeholder="Enter friend's email"
          placeholderTextColor="#9AA4B2"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="done"
          onSubmitEditing={addMember}
        />
        <Pressable
          style={styles.addMemberButton}
          onPress={addMember}
          android_ripple={{ color: "rgba(255, 255, 255, 0.2)" }}
        >
          <Text style={styles.addMemberButtonText}>Add</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        {members.map((member) => (
          <View key={member.email} style={styles.memberRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{member.name.charAt(0).toUpperCase()}</Text>
            </View>
            <View style={styles.memberInfo}>
              <Text style={styles.memberName}>{member.name}</Text>
              <Text style={styles.memberEmail}>{member.email}</Text>
            </View>
            <Pressable
              style={styles.removeButton}
              onPress={() => {}}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Text style={styles.removeText}>Remove</Text>
            </Pressable>
          </View>
        ))}
      </View>
    </View>
  );
}

export default function GroupScreen({ group, onBack, onAddExpense, onOpenExpenseDetails, expenses, balances, onOpenSettleUp }) {
  const [activeTab, setActiveTab] = useState("history");

  return (
    <View style={styles.flex}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Pressable
            style={styles.backButton}
            onPress={onBack}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.backText}>‹</Text>
          </Pressable>
          <View style={styles.headerTitles}>
            <Text style={styles.groupName}>{group.name}</Text>
            <Text style={styles.groupMembers}>
              {group.members} {group.members === 1 ? "member" : "members"}
            </Text>
          </View>
        </View>

        <View style={styles.balanceBox}>
          <Text style={styles.balanceLabel}>Your balance</Text>
          <Text style={[styles.balanceAmount, { color: balanceColor(group.balance) }]}>
            {group.balance > 0 ? "+" : group.balance < 0 ? "-" : ""}
            {formatAmount(group.balance)}
          </Text>
        </View>

        <View style={styles.actions}>
          <Pressable
            style={styles.addExpenseButton}
            onPress={onAddExpense}
            android_ripple={{ color: "rgba(255, 255, 255, 0.2)" }}
          >
            <Text style={styles.addExpenseText}>Add Expense</Text>
          </Pressable>
          <Pressable
            style={styles.settleButton}
            onPress={() => onOpenSettleUp(null)}
            android_ripple={{ color: "rgba(10, 37, 64, 0.08)" }}
          >
            <Text style={styles.settleText}>Settle Up</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.tabBar}>
        {TABS.map((tab) => {
          const selected = activeTab === tab.key;
          return (
            <Pressable
              key={tab.key}
              style={styles.tab}
              onPress={() => setActiveTab(tab.key)}
            >
              <Text style={[styles.tabText, selected && styles.tabTextSelected]}>
                {tab.label}
              </Text>
              <View style={[styles.tabIndicator, selected && styles.tabIndicatorSelected]} />
            </Pressable>
          );
        })}
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {activeTab === "history" ? (
          <HistoryTab expenses={expenses} onOpen={onOpenExpenseDetails} />
        ) : null}
        {activeTab === "balances" ? (
          <BalancesTab balances={balances} onSettle={onOpenSettleUp} />
        ) : null}
        {activeTab === "members" ? <MembersTab /> : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: "#F7F8FA",
  },
  header: {
    backgroundColor: "#0A2540",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(255, 255, 255, 0.12)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  backText: {
    fontSize: 30,
    fontWeight: "700",
    color: "#FFFFFF",
    marginTop: -4,
  },
  headerTitles: {
    flex: 1,
  },
  groupName: {
    fontSize: 20,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  groupMembers: {
    fontSize: 13,
    color: "#94A3B8",
    marginTop: 2,
  },
  balanceBox: {
    marginTop: 18,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  balanceLabel: {
    fontSize: 13,
    color: "#94A3B8",
  },
  balanceAmount: {
    fontSize: 26,
    fontWeight: "800",
    marginTop: 4,
  },
  actions: {
    flexDirection: "row",
    marginTop: 16,
  },
  addExpenseButton: {
    flex: 1,
    height: 50,
    borderRadius: 14,
    backgroundColor: "#16A34A",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  addExpenseText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  settleButton: {
    flex: 1,
    height: 50,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  settleText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0A2540",
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#EEF1F5",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 14,
  },
  tabText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#64748B",
  },
  tabTextSelected: {
    color: "#0A2540",
    fontWeight: "800",
  },
  tabIndicator: {
    marginTop: 8,
    width: 0,
    height: 3,
    borderRadius: 2,
    backgroundColor: "transparent",
  },
  tabIndicatorSelected: {
    width: 28,
    backgroundColor: "#16A34A",
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#EEF1F5",
    paddingHorizontal: 16,
    paddingVertical: 6,
    shadowColor: "#0A2540",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  historyRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#EEF1F5",
    padding: 14,
    marginBottom: 12,
    shadowColor: "#0A2540",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  historyIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: "#E8F0FE",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  historyIconSettlement: {
    backgroundColor: "#DCFCE7",
  },
  expenseBar: {
    width: 16,
    height: 16,
    borderRadius: 5,
    backgroundColor: "#0A2540",
  },
  settlementArrow: {
    width: 18,
    height: 18,
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderColor: "#16A34A",
    transform: [{ rotate: "45deg" }],
    marginTop: -4,
  },
  historyBody: {
    flex: 1,
  },
  historyTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0A2540",
  },
  historyMeta: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 3,
  },
  historyDate: {
    fontSize: 12,
    color: "#94A3B8",
    marginTop: 2,
  },
  historyAmount: {
    fontSize: 15,
    fontWeight: "800",
    marginLeft: 8,
  },
  balanceRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#0A2540",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  avatarText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  memberName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0A2540",
  },
  balanceValue: {
    marginLeft: "auto",
    fontSize: 15,
    fontWeight: "800",
  },
  subSectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0A2540",
    marginTop: 26,
    marginBottom: 12,
  },
  suggestedRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  transferIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#DCFCE7",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  transferArrow: {
    width: 16,
    height: 16,
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderColor: "#16A34A",
    transform: [{ rotate: "45deg" }],
    marginTop: -4,
  },
  suggestedText: {
    flex: 1,
    fontSize: 14,
    color: "#64748B",
  },
  suggestedName: {
    fontWeight: "700",
    color: "#0A2540",
  },
  suggestedAmount: {
    fontSize: 15,
    fontWeight: "800",
    color: "#0A2540",
    marginLeft: 8,
  },
  addMemberRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E3E8EF",
    paddingLeft: 14,
    paddingRight: 6,
    marginBottom: 16,
  },
  addMemberInput: {
    flex: 1,
    height: 50,
    fontSize: 15,
    color: "#0A2540",
    paddingVertical: 0,
  },
  addMemberButton: {
    height: 40,
    paddingHorizontal: 18,
    borderRadius: 11,
    backgroundColor: "#16A34A",
    alignItems: "center",
    justifyContent: "center",
  },
  addMemberButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  memberRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  memberInfo: {
    flex: 1,
  },
  memberEmail: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 2,
  },
  removeButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: "#FEF2F2",
  },
  removeText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#DC2626",
  },
  tabEmpty: {
    alignItems: "center",
    paddingVertical: 48,
  },
  tabEmptyText: {
    fontSize: 15,
    color: "#64748B",
    textAlign: "center",
  },
});