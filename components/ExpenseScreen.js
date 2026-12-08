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

const MEMBERS = ["Ali", "Ahmed", "Hamza", "Hanan", "Usman"];

const EDIT_SAMPLE = {
  description: "Dinner",
  amount: "500.00",
  date: "5 December 2026",
  payers: [
    { member: "Ali", amount: "200.00" },
    { member: "Ahmed", amount: "300.00" },
  ],
  participants: ["Ali", "Ahmed", "Hamza"],
};

function todayLabel() {
  return new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function parsePaisa(input) {
  const cleaned = String(input).replace(/[^0-9.]/g, "");
  if (!cleaned) {
    return 0;
  }
  const [intPart, fracPart = ""] = cleaned.split(".");
  const rupees = parseInt(intPart || "0", 10);
  const paise = parseInt((fracPart + "00").slice(0, 2), 10);
  return rupees * 100 + paise;
}

function formatPaisa(paisa) {
  const sign = paisa < 0 ? "-" : "";
  const abs = Math.abs(paisa);
  const rupees = Math.floor(abs / 100);
  const paise = abs % 100;
  return `${sign}Rs. ${rupees.toLocaleString("en-US")}.${String(paise).padStart(2, "0")}`;
}

function computeShares(totalPaisa, count) {
  if (count === 0) {
    return [];
  }
  const base = Math.floor(totalPaisa / count);
  const remainder = totalPaisa - base * count;
  return Array.from({ length: count }, (_, index) => base + (index < remainder ? 1 : 0));
}

export default function ExpenseScreen({ mode, group, onBack, expense }) {
  const isEdit = mode === "edit";
  const nextPayerId = useRef(1);

  const source = isEdit ? expense || EDIT_SAMPLE : null;

  const initialPayers = isEdit
    ? (source.payers || []).map((payer) => ({
        id: nextPayerId.current++,
        member: payer.member,
        amount: Number(payer.amount).toFixed(2),
      }))
    : [{ id: nextPayerId.current++, member: "", amount: "" }];

  const [description, setDescription] = useState(isEdit ? source.description : "");
  const [amount, setAmount] = useState(isEdit ? Number(source.amount).toFixed(2) : "");
  const [date, setDate] = useState(isEdit ? source.date : todayLabel());
  const [payers, setPayers] = useState(initialPayers);
  const [participants, setParticipants] = useState(isEdit ? source.participants || [] : []);
  const [saved, setSaved] = useState(false);

  const totalPaisa = parsePaisa(amount);
  const payerTotalPaisa = payers.reduce((sum, payer) => sum + parsePaisa(payer.amount), 0);
  const differencePaisa = totalPaisa - payerTotalPaisa;

  const payersValid =
    payers.length > 0 &&
    payers.every((payer) => payer.member !== "" && parsePaisa(payer.amount) > 0);

  const selectedMembers = MEMBERS.filter((member) => participants.includes(member));
  const shares = computeShares(totalPaisa, selectedMembers.length);

  const canSave =
    description.trim().length > 0 &&
    totalPaisa > 0 &&
    payersValid &&
    selectedMembers.length > 0 &&
    differencePaisa === 0;

  const updatePayer = (id, patch) => {
    setSaved(false);
    setPayers((current) =>
      current.map((payer) => (payer.id === id ? { ...payer, ...patch } : payer))
    );
  };

  const addPayer = () => {
    setSaved(false);
    setPayers((current) => [
      ...current,
      { id: nextPayerId.current++, member: "", amount: "" },
    ]);
  };

  const removePayer = (id) => {
    setSaved(false);
    setPayers((current) => current.filter((payer) => payer.id !== id));
  };

  const toggleParticipant = (member) => {
    setSaved(false);
    setParticipants((current) =>
      current.includes(member)
        ? current.filter((item) => item !== member)
        : [...current, member]
    );
  };

  const memberTaken = (id, member) =>
    payers.some((payer) => payer.id !== id && payer.member === member);

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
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
            <Text style={styles.title}>{isEdit ? "Edit Expense" : "Add Expense"}</Text>
            <Text style={styles.groupName}>{group.name}</Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>Expense Details</Text>
        <View style={styles.card}>
          <Text style={styles.fieldLabel}>Description</Text>
          <TextInput
            style={styles.input}
            value={description}
            onChangeText={(text) => {
              setSaved(false);
              setDescription(text);
            }}
            placeholder="e.g. Dinner, Petrol, Shopping"
            placeholderTextColor="#9AA4B2"
            autoCapitalize="sentences"
          />
          {description.trim().length === 0 ? (
            <Text style={styles.errorText}>Description is required.</Text>
          ) : null}

          <Text style={styles.fieldLabel}>Total Amount</Text>
          <View style={styles.amountRow}>
            <Text style={styles.currency}>Rs.</Text>
            <TextInput
              style={styles.amountInput}
              value={amount}
              onChangeText={(text) => {
                setSaved(false);
                setAmount(text);
              }}
              placeholder="Enter total amount"
              placeholderTextColor="#9AA4B2"
              keyboardType="decimal-pad"
            />
          </View>
          {totalPaisa <= 0 ? (
            <Text style={styles.errorText}>Enter an amount greater than zero.</Text>
          ) : null}

          <Text style={styles.fieldLabel}>Date</Text>
          <View style={styles.dateRow}>
            <Text style={styles.dateText}>{date}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Who Paid?</Text>
        {payers.map((payer) => (
          <View key={payer.id} style={styles.card}>
            <View style={styles.payerHeader}>
              <Text style={styles.fieldLabel}>Payer</Text>
              {payers.length > 1 ? (
                <Pressable
                  onPress={() => removePayer(payer.id)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Text style={styles.removeText}>Remove</Text>
                </Pressable>
              ) : null}
            </View>
            <View style={styles.chips}>
              {MEMBERS.map((member) => {
                const selected = payer.member === member;
                const disabled = memberTaken(payer.id, member);
                return (
                  <Pressable
                    key={member}
                    disabled={disabled}
                    onPress={() => updatePayer(payer.id, { member })}
                    style={[
                      styles.chip,
                      selected && styles.chipSelected,
                      disabled && styles.chipDisabled,
                    ]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        selected && styles.chipTextSelected,
                        disabled && styles.chipTextDisabled,
                      ]}
                    >
                      {member}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <View style={styles.amountRow}>
              <Text style={styles.currency}>Rs.</Text>
              <TextInput
                style={styles.amountInput}
                value={payer.amount}
                onChangeText={(text) => updatePayer(payer.id, { amount: text })}
                placeholder="Amount paid"
                placeholderTextColor="#9AA4B2"
                keyboardType="decimal-pad"
              />
            </View>
          </View>
        ))}

        <Pressable
          style={styles.addPayer}
          onPress={addPayer}
          android_ripple={{ color: "rgba(10, 37, 64, 0.06)" }}
        >
          <Text style={styles.addPayerText}>+ Add another payer</Text>
        </Pressable>

        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total expense</Text>
            <Text style={styles.summaryValue}>{formatPaisa(totalPaisa)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total paid</Text>
            <Text style={styles.summaryValue}>{formatPaisa(payerTotalPaisa)}</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Remaining</Text>
            <Text
              style={[
                styles.summaryValue,
                { color: differencePaisa === 0 ? "#16A34A" : "#DC2626" },
              ]}
            >
              {formatPaisa(differencePaisa)}
            </Text>
          </View>
          {differencePaisa !== 0 ? (
            <Text style={styles.errorText}>
              {differencePaisa > 0
                ? `Missing ${formatPaisa(differencePaisa)}`
                : `Extra ${formatPaisa(-differencePaisa)}`}
            </Text>
          ) : null}
        </View>

        <Text style={styles.sectionTitle}>Who Shared This Expense?</Text>
        <View style={styles.card}>
          {MEMBERS.map((member) => {
            const checked = participants.includes(member);
            return (
              <Pressable
                key={member}
                style={styles.participantRow}
                onPress={() => toggleParticipant(member)}
              >
                <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
                  {checked ? <Text style={styles.checkmark}>✓</Text> : null}
                </View>
                <Text style={styles.participantName}>{member}</Text>
              </Pressable>
            );
          })}
          <Text style={styles.participantCount}>
            {selectedMembers.length} participant
            {selectedMembers.length === 1 ? "" : "s"} selected
          </Text>
          {selectedMembers.length === 0 ? (
            <Text style={styles.errorText}>Select at least one participant.</Text>
          ) : null}
        </View>

        <Text style={styles.sectionTitle}>Each Person's Share</Text>
        <View style={styles.card}>
          {selectedMembers.length === 0 ? (
            <Text style={styles.shareEmpty}>Select participants to see shares.</Text>
          ) : (
            selectedMembers.map((member, index) => (
              <View key={member} style={styles.shareRow}>
                <Text style={styles.shareName}>{member}</Text>
                <Text style={styles.shareValue}>{formatPaisa(shares[index])}</Text>
              </View>
            ))
          )}
        </View>

        {saved ? (
          <View style={styles.successBanner}>
            <Text style={styles.successText}>Expense saved successfully.</Text>
          </View>
        ) : null}

        <Pressable
          disabled={!canSave}
          onPress={() => {
            if (canSave) {
              setSaved(true);
            }
          }}
          style={[styles.saveButton, !canSave && styles.saveButtonDisabled]}
          android_ripple={{ color: "rgba(255, 255, 255, 0.2)" }}
        >
          <Text style={styles.saveText}>Save Expense</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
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
    paddingBottom: 18,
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
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  groupName: {
    fontSize: 13,
    color: "#94A3B8",
    marginTop: 2,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 48,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0A2540",
    marginTop: 24,
    marginBottom: 12,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#EEF1F5",
    padding: 16,
    marginBottom: 12,
    shadowColor: "#0A2540",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0A2540",
    marginBottom: 8,
  },
  input: {
    height: 50,
    backgroundColor: "#F7F8FA",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E3E8EF",
    paddingHorizontal: 14,
    fontSize: 15,
    color: "#0A2540",
    marginBottom: 6,
  },
  amountRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F7F8FA",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E3E8EF",
    paddingHorizontal: 14,
    marginBottom: 6,
  },
  currency: {
    fontSize: 15,
    fontWeight: "700",
    color: "#64748B",
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    height: 50,
    fontSize: 15,
    color: "#0A2540",
    paddingVertical: 0,
  },
  dateRow: {
    height: 50,
    backgroundColor: "#F7F8FA",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E3E8EF",
    paddingHorizontal: 14,
    justifyContent: "center",
  },
  dateText: {
    fontSize: 15,
    color: "#0A2540",
  },
  errorText: {
    fontSize: 13,
    color: "#DC2626",
    marginTop: 4,
  },
  payerHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  removeText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#DC2626",
    marginBottom: 8,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 12,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: "#F1F5F9",
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "transparent",
  },
  chipSelected: {
    backgroundColor: "#0A2540",
    borderColor: "#0A2540",
  },
  chipDisabled: {
    opacity: 0.4,
  },
  chipText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0A2540",
  },
  chipTextSelected: {
    color: "#FFFFFF",
  },
  chipTextDisabled: {
    color: "#94A3B8",
  },
  addPayer: {
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#CBD5E1",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  addPayerText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#16A34A",
  },
  summaryCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#EEF1F5",
    padding: 16,
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  summaryLabel: {
    fontSize: 15,
    color: "#64748B",
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0A2540",
  },
  summaryDivider: {
    height: 1,
    backgroundColor: "#EEF1F5",
    marginVertical: 6,
  },
  participantRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: "#CBD5E1",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  checkboxChecked: {
    backgroundColor: "#16A34A",
    borderColor: "#16A34A",
  },
  checkmark: {
    fontSize: 15,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  participantName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0A2540",
  },
  participantCount: {
    fontSize: 13,
    fontWeight: "700",
    color: "#16A34A",
    marginTop: 12,
  },
  shareEmpty: {
    fontSize: 14,
    color: "#64748B",
  },
  shareRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  shareName: {
    fontSize: 15,
    color: "#0A2540",
  },
  shareValue: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0A2540",
  },
  successBanner: {
    backgroundColor: "#DCFCE7",
    borderRadius: 14,
    padding: 16,
    marginTop: 8,
    marginBottom: 12,
  },
  successText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#16A34A",
    textAlign: "center",
  },
  saveButton: {
    height: 56,
    borderRadius: 16,
    backgroundColor: "#16A34A",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    shadowColor: "#16A34A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  saveButtonDisabled: {
    backgroundColor: "#CBD5E1",
    shadowOpacity: 0,
    elevation: 0,
  },
  saveText: {
    fontSize: 17,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 0.3,
  },
});