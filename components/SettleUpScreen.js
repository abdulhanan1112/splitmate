import { useRef, useState } from "react";
import {
  Alert,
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

export default function SettleUpScreen({ group, onBack, onSave, prefill }) {
  const [payer, setPayer] = useState(prefill ? prefill.from : "");
  const [receiver, setReceiver] = useState(prefill ? prefill.to : "");
  const [amount, setAmount] = useState(prefill ? Number(prefill.amount).toFixed(2) : "");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  const totalPaisa = parsePaisa(amount);

  const samePerson = payer !== "" && payer === receiver;
  const canSave =
    payer !== "" &&
    receiver !== "" &&
    !samePerson &&
    totalPaisa > 0 &&
    !saving;

  const handleSave = () => {
    if (!canSave) {
      return;
    }
    setSaving(true);
    onSave({
      from: payer,
      to: receiver,
      amountPaisa: totalPaisa,
      note: note.trim(),
    });
    setSaving(false);
  };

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
            <Text style={styles.title}>Settle Up</Text>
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
        <View style={styles.card}>
          <Text style={styles.fieldLabel}>Paid By</Text>
          <View style={styles.chips}>
            {MEMBERS.map((member) => {
              const selected = payer === member;
              const disabled = member === receiver;
              return (
                <Pressable
                  key={member}
                  disabled={disabled}
                  onPress={() => setPayer(member)}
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
          {payer === "" ? (
            <Text style={styles.errorText}>Select who paid.</Text>
          ) : null}

          <Text style={styles.fieldLabel}>Received By</Text>
          <View style={styles.chips}>
            {MEMBERS.map((member) => {
              const selected = receiver === member;
              const disabled = member === payer;
              return (
                <Pressable
                  key={member}
                  disabled={disabled}
                  onPress={() => setReceiver(member)}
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
          {receiver === "" ? (
            <Text style={styles.errorText}>Select who received.</Text>
          ) : null}
          {samePerson ? (
            <Text style={styles.errorText}>Payer and receiver must be different.</Text>
          ) : null}

          <Text style={styles.fieldLabel}>Amount</Text>
          <View style={styles.amountRow}>
            <Text style={styles.currency}>Rs.</Text>
            <TextInput
              style={styles.amountInput}
              value={amount}
              onChangeText={setAmount}
              placeholder="Enter amount"
              placeholderTextColor="#9AA4B2"
              keyboardType="decimal-pad"
            />
          </View>
          {totalPaisa <= 0 ? (
            <Text style={styles.errorText}>Enter an amount greater than zero.</Text>
          ) : null}

          <Text style={styles.fieldLabel}>Note (Optional)</Text>
          <TextInput
            style={styles.noteInput}
            value={note}
            onChangeText={setNote}
            placeholder="e.g. Payment for dinner expense"
            placeholderTextColor="#9AA4B2"
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>

        {payer && receiver && !samePerson && totalPaisa > 0 ? (
          <View style={styles.previewCard}>
            <Text style={styles.previewText}>
              {payer} pays {receiver} {formatPaisa(totalPaisa)}
            </Text>
          </View>
        ) : null}

        <Pressable
          disabled={!canSave}
          onPress={handleSave}
          style={[styles.saveButton, !canSave && styles.saveButtonDisabled]}
          android_ripple={{ color: "rgba(255, 255, 255, 0.2)" }}
        >
          <Text style={styles.saveText}>{saving ? "Saving..." : "Save Settlement"}</Text>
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
    marginTop: 6,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 6,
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
  errorText: {
    fontSize: 13,
    color: "#DC2626",
    marginTop: 4,
    marginBottom: 8,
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
  noteInput: {
    minHeight: 80,
    backgroundColor: "#F7F8FA",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E3E8EF",
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#0A2540",
  },
  previewCard: {
    backgroundColor: "#DCFCE7",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  previewText: {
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