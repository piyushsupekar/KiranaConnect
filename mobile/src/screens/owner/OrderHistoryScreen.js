import { FlatList, StyleSheet, Text } from "react-native";

import OrderCard from "../../components/cards/OrderCard";
import EmptyState from "../../components/common/EmptyState";
import Screen from "../../components/common/Screen";
import { useStoreOrders } from "../../hooks/useOrders";
import { useAppStore } from "../../store/useAppStore";
import { colors } from "../../theme/colors";

export default function OrderHistoryScreen() {
  const store = useAppStore((state) => state.store);
  const { orders, loading } = useStoreOrders(store?.id);

  return (
    <Screen>
      <Text style={styles.title}>Order History</Text>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <OrderCard order={item} />}
        refreshing={loading}
        onRefresh={() => null}
        ListEmptyComponent={<EmptyState title="No history yet" message="Completed and cancelled orders will collect here." />}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: "900",
    marginBottom: 16
  }
});
