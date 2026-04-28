import { Pressable, StyleSheet, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import Badge from "../common/Badge";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";
import { formatCurrency, getTimestampMillis } from "../../utils/formatters";

const statusTone = {
  pending: "warning",
  confirmed: "primary",
  payment_pending: "warning",
  out_for_delivery: "primary",
  delivered: "success",
  cancelled: "error"
};

export default function OrderCard({ order, title, onPress }) {
  const createdAt = new Date(getTimestampMillis(order.createdAt));

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.row}>
        <View style={styles.iconCircle}>
          <MaterialCommunityIcons name="basket-outline" size={22} color={colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.title} numberOfLines={1}>
            {title || order.customerName || "Order"}
          </Text>
          <Text style={styles.meta}>
            {(order.items?.length || 0) || order.orderText?.split(",").length || 1} items ·{" "}
            {createdAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </Text>
        </View>
        <View style={styles.amountBlock}>
          <Text style={styles.amount}>{formatCurrency(order.totalAmount)}</Text>
          <Badge tone={statusTone[order.status] || "muted"}>{order.status}</Badge>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: spacing.md,
    marginBottom: spacing.md,
    elevation: 1
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF0EA"
  },
  title: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: "800"
  },
  meta: {
    color: colors.textSecondary,
    marginTop: 3
  },
  amountBlock: {
    alignItems: "flex-end",
    gap: 6
  },
  amount: {
    color: colors.textPrimary,
    fontWeight: "800"
  }
});
