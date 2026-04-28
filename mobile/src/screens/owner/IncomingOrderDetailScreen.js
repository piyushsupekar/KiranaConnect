import { useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { Checkbox, TextInput } from "react-native-paper";

import OrderCard from "../../components/cards/OrderCard";
import AppButton from "../../components/common/AppButton";
import EmptyState from "../../components/common/EmptyState";
import Screen from "../../components/common/Screen";
import { ORDER_STATUS } from "../../constants/roles";
import { useStoreOrders } from "../../hooks/useOrders";
import { updateOrder } from "../../services/orders";
import { useAppStore } from "../../store/useAppStore";
import { colors } from "../../theme/colors";
import { formatCurrency } from "../../utils/formatters";
import { parseOrderItems } from "../../utils/validators";

export default function IncomingOrderDetailScreen() {
  const store = useAppStore((state) => state.store);
  const { orders } = useStoreOrders(store?.id);
  const pendingOrders = orders.filter((order) => order.status === ORDER_STATUS.pending);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [items, setItems] = useState([]);

  const total = useMemo(() => items.reduce((sum, item) => sum + Number(item.available ? item.price || 0 : 0), 0), [items]);

  const openOrder = (order) => {
    setSelectedOrder(order);
    setItems(order.items?.length ? order.items : parseOrderItems(order.orderText));
  };

  const updateItem = (index, patch) => {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...patch } : item)));
  };

  const acceptOrder = async () => {
    await updateOrder(selectedOrder.id, {
      items,
      totalAmount: total,
      status: ORDER_STATUS.paymentPending
    });
    setSelectedOrder(null);
  };

  const rejectOrder = async () => {
    await updateOrder(selectedOrder.id, { status: ORDER_STATUS.cancelled });
    setSelectedOrder(null);
  };

  if (!selectedOrder) {
    return (
      <Screen>
        <Text style={styles.title}>Incoming Orders</Text>
        <FlatList
          data={pendingOrders}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <OrderCard order={item} title={item.customerName || "Customer"} onPress={() => openOrder(item)} />}
          ListEmptyComponent={<EmptyState title="No pending orders" message="Fresh order requests will appear here in real time." />}
        />
      </Screen>
    );
  }

  return (
    <Screen>
      <Text style={styles.title}>{selectedOrder.customerName || "Customer"}</Text>
      <Text style={styles.subtitle}>{selectedOrder.customerLocation?.address || "Nearby customer"}</Text>
      <FlatList
        data={items}
        keyExtractor={(item, index) => `${item.name}-${index}`}
        renderItem={({ item, index }) => (
          <View style={styles.itemRow}>
            <Checkbox
              status={item.available ? "checked" : "unchecked"}
              onPress={() => updateItem(index, { available: !item.available })}
            />
            <Text style={styles.itemName}>{item.name}</Text>
            <TextInput
              mode="outlined"
              dense
              keyboardType="numeric"
              value={String(item.price || "")}
              onChangeText={(value) => updateItem(index, { price: value })}
              style={styles.priceInput}
              outlineStyle={{ borderRadius: 8 }}
            />
          </View>
        )}
      />
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.total}>{formatCurrency(total)}</Text>
      </View>
      <View style={styles.actions}>
        <AppButton buttonColor={colors.error} onPress={rejectOrder}>
          Reject Order
        </AppButton>
        <AppButton buttonColor={colors.success} onPress={acceptOrder}>
          Accept Order
        </AppButton>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: "900"
  },
  subtitle: {
    color: colors.textSecondary,
    marginBottom: 16
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 8
  },
  itemName: {
    flex: 1,
    color: colors.textPrimary,
    fontWeight: "700"
  },
  priceInput: {
    width: 92,
    backgroundColor: colors.card
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 16
  },
  totalLabel: {
    color: colors.textSecondary,
    fontSize: 16
  },
  total: {
    color: colors.textPrimary,
    fontSize: 22,
    fontWeight: "900"
  },
  actions: {
    flexDirection: "row",
    gap: 10
  }
});
