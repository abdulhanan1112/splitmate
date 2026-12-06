import { Pressable, StyleSheet, Text, View } from "react-native";

function formatBalance(value) {
  if (value === 0) {
    return "Rs. 0.00";
  }
  const sign = value > 0 ? "+" : "-";
  const amount = Math.abs(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${sign}Rs. ${amount}`;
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

export default function GroupCard({ name, members, balance, onPress }) {
  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      android_ripple={{ color: "rgba(10, 37, 64, 0.06)" }}
    >
      <View style={styles.icon}>
        <View style={styles.iconDot} />
        <View style={[styles.iconDot, styles.iconDotSecond]} />
      </View>

      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>
        <Text style={styles.members}>
          {members} {members === 1 ? "member" : "members"}
        </Text>
      </View>

      <View style={styles.trailing}>
        <Text style={[styles.balance, { color: balanceColor(balance) }]}>
          {formatBalance(balance)}
        </Text>
        <Text style={styles.chevron}>›</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#EEF1F5",
    shadowColor: "#0A2540",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  icon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: "#0A2540",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  iconDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#22C55E",
  },
  iconDotSecond: {
    marginLeft: -4,
    marginTop: 14,
    backgroundColor: "#FFFFFF",
  },
  body: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0A2540",
  },
  members: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 4,
  },
  trailing: {
    alignItems: "flex-end",
    marginLeft: 8,
  },
  balance: {
    fontSize: 15,
    fontWeight: "700",
  },
  chevron: {
    fontSize: 26,
    fontWeight: "600",
    color: "#94A3B8",
    marginTop: 2,
    lineHeight: 24,
  },
});