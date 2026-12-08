import { Alert } from "react-native";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

function formatAmount(value) {
  return `Rs. ${Math.abs(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function ExpenseDetailsScreen({ expense, group, onBack, onEdit, onDelete }) {
  const payers = expense.payers || [];
  const shares = expense.shares || [];

  const payerTotal = payers.reduce((sum, payer) => sum + payer.amount, 0);
  const shareTotal = shares.reduce((sum, item) => sum + item.share, 0);

  const handleDelete = () => {
    Alert.alert("Delete this expense?", "", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          onDelete(expense.id);
          onBack();
        },
      },
    ]);
  };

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
            <Text style={styles.title}>Expense Details</Text>
            <Text style={styles.groupName}>{group.name}</Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.summaryCard}>
          <View style={styles.summaryIcon}>
            <View style={styles.summaryIconBar} />
          </View>
          <Text style={styles.description}>{expense.description}</Text>
          <Text style={styles.amount}>{formatAmount(expense.amount)}</Text>
          <Text style={styles.date}>{expense.date}</Text>
        </View>

        <Text style={styles.sectionTitle}>Paid By</Text>
        <View style={styles.card}>
          {payers.map((payer) => (
            <View key={payer.member} style={styles.row}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{payer.member.charAt(0)}</Text>
              </View>
              <Text style={styles.rowName}>{payer.member}</Text>
              <Text style={styles.rowValue}>{formatAmount(payer.amount)}</Text>
            </View>
          ))}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Paid</Text>
            <Text style={styles.totalValue}>{formatAmount(payerTotal)}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Shared Between</Text>
        <View style={styles.card}>
          {shares.map((item) => (
            <View key={item.name} style={styles.row}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
              </View>
              <Text style={styles.rowName}>{item.name}</Text>
              <Text style={styles.rowValue}>{formatAmount(item.share)}</Text>
            </View>
          ))}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Shares</Text>
            <Text style={styles.totalValue}>{formatAmount(shareTotal)}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Expense Added By</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{expense.enteredBy.charAt(0)}</Text>
            </View>
            <Text style={styles.rowName}>{expense.enteredBy}</Text>
          </View>
        </View>

        <Pressable
          style={styles.editButton}
          onPress={onEdit}
          android_ripple={{ color: "rgba(255, 255, 255, 0.2)" }}
        >
          <Text style={styles.editText}>Edit Expense</Text>
        </Pressable>

        <Pressable
          style={styles.deleteButton}
          onPress={handleDelete}
          android_ripple={{ color: "rgba(255, 255, 255, 0.2)" }}
        >
          <Text style={styles.deleteText}>Delete Expense</Text>
        </Pressable>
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
  summaryCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#EEF1F5",
    padding: 24,
    alignItems: "center",
    shadowColor: "#0A2540",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  summaryIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#0A2540",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  summaryIconBar: {
    width: 22,
    height: 22,
    borderRadius: 7,
    backgroundColor: "#22C55E",
  },
  description: {
    fontSize: 22,
    fontWeight: "800",
    color: "#0A2540",
  },
  amount: {
    fontSize: 30,
    fontWeight: "800",
    color: "#16A34A",
    marginTop: 8,
  },
  date: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 6,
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
    paddingHorizontal: 16,
    paddingVertical: 6,
    shadowColor: "#0A2540",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  row: {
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
  rowName: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    color: "#0A2540",
  },
  rowValue: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0A2540",
  },
  totalRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0A2540",
  },
  totalValue: {
    fontSize: 15,
    fontWeight: "800",
    color: "#16A34A",
  },
  editButton: {
    height: 56,
    borderRadius: 16,
    backgroundColor: "#0A2540",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 28,
    shadowColor: "#0A2540",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  editText: {
    fontSize: 17,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 0.3,
  },
  deleteButton: {
    height: 56,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#FECACA",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
  },
  deleteText: {
    fontSize: 17,
    fontWeight: "800",
    color: "#DC2626",
    letterSpacing: 0.3,
  },
});