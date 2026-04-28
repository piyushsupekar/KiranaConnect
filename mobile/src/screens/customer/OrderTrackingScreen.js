import { useMemo } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import * as Clipboard from "expo-clipboard";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import AppButton from "../../components/common/AppButton";
import EmptyState from "../../components/common/EmptyState";
import Screen from "../../components/common/Screen";
import { ORDER_STATUS } from "../../constants/roles";
import { useCustomerOrders, useOrder } from "../../hooks/useOrders";
import { updateOrder } from "../../services/orders";
import { useAppStore } from "../../store/useAppStore";
import { colors } from "../../theme/colors";
import { formatCurrency } from "../../utils/formatters";

const timeline = [
  { status: ORDER_STATUS.pending, label: "Order Sent" },
  { status: "reviewing", label: "Store Reviewing..." },
  { status: ORDER_STATUS.confirmed, label: "Order Confirmed" },
  { status: ORDER_STATUS.paymentPending, label: "Pay via UPI" },
  { status: ORDER_STATUS.outForDelivery, label: "Out for Delivery" },
  { status: ORDER_STATUS.delivered, label: "Delivered" }
];

export default function OrderTrackingScreen({ route }) {
  const user = useAppStore((state) => state.user);
  const selectedStore = useAppStore((state) => state.selectedStore);
  const { orders } = useCustomerOrders(user?.uid);
  const latestOrderId = route?.params?.orderId || orders[0]?.id;
  const order = useOrder(latestOrderId);

  const activeIndex = useMemo(() => {
    if (!order) return 0;
    if (order.status === ORDER_STATUS.pending) return 1;
    return Math.max(timeline.findIndex((item) => item.status === order.status), 0);
  }, [order]);

  if (!order) {
    return (
      <Screen>
        <EmptyState title="No active order" message="Send an order request to track it live here." />
      </Screen>
    );
  }

  const markPaid = () => updateOrder(order.id, { paymentConfirmedByCustomer: true, status: ORDER_STATUS.confirmed });

  return (
    <Screen padded={false}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Order Tracking</Text>
        {timeline.map((item, index) => {
          const done = index <= activeIndex;
          return (
            <View key={item.label} style={styles.timelineRow}>
              <MaterialCommunityIcons
                name={done ? "check-circle" : "circle-outline"}
                size={24}
                color={done ? colors.success : colors.textSecondary}
              />
              <Text style={[styles.timelineText, done && styles.timelineDone]}>{item.label}</Text>
            </View>
          );
        })}

        {order.status === ORDER_STATUS.paymentPending ? (
          <View style={styles.paymentBox}>
            <Text style={styles.paymentTitle}>{formatCurrency(order.totalAmount)}</Text>
            <Text style={styles.meta}>Pay to {selectedStore?.upiId || "store UPI ID"}</Text>
            <AppButton mode="outlined" icon="content-copy" onPress={() => Clipboard.setStringAsync(selectedStore?.upiId || "")}>
              Copy UPI ID
            </AppButton>
            <AppButton icon="check" onPress={markPaid}>
              I've Paid
            </AppButton>
          </View>
        ) : null}

        {order.status === ORDER_STATUS.delivered ? (
          <View style={styles.paymentBox}>
            <Text style={styles.paymentTitle}>Rate your experience</Text>
            <View style={styles.stars}>
              {[1, 2, 3, 4, 5].map((star) => (
                <MaterialCommunityIcons key={star} name="star" size={32} color={colors.warning} />
              ))}
            </View>
          </View>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    gap: 12
  },
  title: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: "900"
  },
  timelineRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10
  },
  timelineText: {
    color: colors.textSecondary,
    fontSize: 16,
    fontWeight: "700"
  },
  timelineDone: {
    color: colors.textPrimary
  },
  paymentBox: {
    padding: 18,
    borderRadius: 16,
    backgroundColor: colors.card,
    gap: 10,
    marginTop: 12
  },
  paymentTitle: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: "900"
  },
  meta: {
    color: colors.textSecondary
  },
  stars: {
    flexDirection: "row",
    gap: 8
  }
});
