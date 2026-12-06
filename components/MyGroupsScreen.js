import { useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import GroupCard from "./GroupCard";

const INITIAL_GROUPS = [
  { id: 1, name: "University Friends", members: 5, balance: 1200 },
  { id: 2, name: "Hostel Expenses", members: 4, balance: -450 },
  { id: 3, name: "Northern Trip", members: 6, balance: 0 },
];

export default function MyGroupsScreen({ onLogout, onOpenGroup }) {
  const [groups, setGroups] = useState(INITIAL_GROUPS);
  const [groupName, setGroupName] = useState("");
  const nextId = useRef(4);

  const addGroup = () => {
    const trimmed = groupName.trim();
    if (!trimmed) {
      return;
    }
    setGroups((current) => [
      ...current,
      { id: nextId.current++, name: trimmed, members: 1, balance: 0 },
    ]);
    setGroupName("");
  };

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
        <View style={styles.topBar}>
          <View style={styles.brandRow}>
            <View style={styles.logo}>
              <View style={styles.logoLeft} />
              <View style={styles.logoRight} />
            </View>
            <Text style={styles.brand}>SplitMate</Text>
          </View>
          <Pressable
            onPress={onLogout}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.logout}>Logout</Text>
          </Pressable>
        </View>

        <Text style={styles.greeting}>Hello, Hanan!</Text>
        <Text style={styles.subtitle}>Manage your shared expenses.</Text>

        <View style={styles.createCard}>
          <Text style={styles.sectionTitle}>Create a Group</Text>
          <View style={styles.createRow}>
            <TextInput
              style={styles.createInput}
              value={groupName}
              onChangeText={setGroupName}
              placeholder="Enter group name"
              placeholderTextColor="#9AA4B2"
              autoCapitalize="words"
              autoCorrect={false}
              returnKeyType="done"
              onSubmitEditing={addGroup}
            />
            <Pressable
              style={styles.createButton}
              onPress={addGroup}
              android_ripple={{ color: "rgba(255, 255, 255, 0.2)" }}
            >
              <Text style={styles.createButtonText}>New Group</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.sectionTitle}>My Groups</Text>

        {groups.length === 0 ? (
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <View style={styles.emptyDot} />
              <View style={[styles.emptyDot, styles.emptyDotSecond]} />
            </View>
            <Text style={styles.emptyTitle}>You are not in any group yet.</Text>
            <Text style={styles.emptyText}>Type a name above to start one.</Text>
          </View>
        ) : (
          groups.map((group) => (
            <GroupCard
              key={group.id}
              name={group.name}
              members={group.members}
              balance={group.balance}
              onPress={() => onOpenGroup(group)}
            />
          ))
        )}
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
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#0A2540",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    shadowColor: "#0A2540",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  logoLeft: {
    width: 9,
    height: 20,
    borderRadius: 3,
    backgroundColor: "#22C55E",
    transform: [{ rotate: "12deg" }],
  },
  logoRight: {
    width: 9,
    height: 20,
    borderRadius: 3,
    backgroundColor: "#FFFFFF",
    marginLeft: 4,
    transform: [{ rotate: "-12deg" }],
  },
  brand: {
    fontSize: 20,
    fontWeight: "800",
    color: "#0A2540",
    letterSpacing: 0.4,
  },
  logout: {
    fontSize: 15,
    fontWeight: "600",
    color: "#DC2626",
  },
  greeting: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0A2540",
    marginTop: 28,
  },
  subtitle: {
    fontSize: 15,
    color: "#64748B",
    marginTop: 6,
  },
  createCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginTop: 24,
    borderWidth: 1,
    borderColor: "#EEF1F5",
    shadowColor: "#0A2540",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0A2540",
    marginBottom: 12,
  },
  createRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F7F8FA",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E3E8EF",
    paddingLeft: 14,
    paddingRight: 4,
  },
  createInput: {
    flex: 1,
    height: 50,
    fontSize: 15,
    color: "#0A2540",
    paddingVertical: 0,
  },
  createButton: {
    height: 42,
    paddingHorizontal: 16,
    borderRadius: 11,
    backgroundColor: "#16A34A",
    alignItems: "center",
    justifyContent: "center",
  },
  createButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  empty: {
    alignItems: "center",
    paddingVertical: 40,
    paddingHorizontal: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#EEF1F5",
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: "#F1F5F9",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  emptyDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#94A3B8",
  },
  emptyDotSecond: {
    marginLeft: -5,
    marginTop: 16,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0A2540",
    textAlign: "center",
  },
  emptyText: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 6,
    textAlign: "center",
  },
});