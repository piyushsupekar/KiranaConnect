import { FlatList, StyleSheet, Text } from "react-native";

import OrderCard from "../../components/cards/OrderCard";
import EmptyState from "../../components/common/EmptyState";
import Screen from "../../components/common/Screen";
import { useCustomerOrders } from "../../hooks/useOrders";
import { useAppStore } from "../../store/useAppStore";
import { colors } from "../../theme/colors";

export default function CustomerOrderHistoryScreen({ navigation }) {
  const user = useAppStore((state) => state.user);
  const { orders, loading } = useCustomerOrders(user?.uid);

  return (
    <Screen>
      <Text style={styles.title}>Order History</Text>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <OrderCard order={item} onPress={() => navigation.navigate("Tracking", { orderId: item.id })} />}
        refreshing={loading}
        onRefresh={() => null}
        ListEmptyComponent={<EmptyState title="No orders yet" message="Your past kirana orders will appear here." />}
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
