import { useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { Switch } from "react-native-paper";

import OrderCard from "../../components/cards/OrderCard";
import AppButton from "../../components/common/AppButton";
import EmptyState from "../../components/common/EmptyState";
import Screen from "../../components/common/Screen";
import Skeleton from "../../components/common/Skeleton";
import BusyModeModal from "../../components/modals/BusyModeModal";
import { ORDER_STATUS } from "../../constants/roles";
import { useStoreOrders } from "../../hooks/useOrders";
import { updateStore } from "../../services/stores";
import { useAppStore } from "../../store/useAppStore";
import { colors } from "../../theme/colors";

export default function OwnerDashboardScreen() {
  const store = useAppStore((state) => state.store);
  const setStore = useAppStore((state) => state.setStore);
  const [busyVisible, setBusyVisible] = useState(false);
  const { orders, loading } = useStoreOrders(store?.id);

  const stats = useMemo(() => {
    const today = new Date().toDateString();
    return {
      today: orders.filter((order) => new Date(order.createdAt?.toMillis?.() || Date.now()).toDateString() === today).length,
      pending: orders.filter((order) => order.status === ORDER_STATUS.pending).length,
      completed: orders.filter((order) => order.status === ORDER_STATUS.delivered).length
    };
  }, [orders]);

  if (!store) {
    return (
      <Screen>
        <EmptyState title="Register your store" message="Complete store registration to start receiving nearby orders." />
      </Screen>
    );
  }

  const toggleOnline = async (value) => {
    setStore({ ...store, isOnline: value });
    await updateStore(store.id, { isOnline: value });
  };

  const setBusyMode = async (minutes) => {
    const busyUntil = new Date(Date.now() + minutes * 60 * 1000).toISOString();
    setBusyVisible(false);
    setStore({ ...store, isBusy: true, busyUntil });
    await updateStore(store.id, { isBusy: true, busyUntil });
  };

  return (
    <Screen>
      <View style={styles.header}>
        <View>
          <Text style={styles.storeName}>{store.name}</Text>
          <Text style={styles.subtitle}>{store.isOnline ? "Ready for orders" : "Store is offline"}</Text>
        </View>
        <Switch value={store.isOnline} onValueChange={toggleOnline} />
      </View>

      <View style={styles.stats}>
        <StatCard label="Today's Orders" value={stats.today} />
        <StatCard label="Pending" value={stats.pending} highlight={stats.pending > 0} />
        <StatCard label="Completed" value={stats.completed} />
      </View>

      <AppButton icon="clock-alert" mode="contained-tonal" onPress={() => setBusyVisible(true)}>
        Busy Mode
      </AppButton>

      <Text style={styles.sectionTitle}>Recent orders</Text>
      {loading ? (
        <>
          <Skeleton />
          <Skeleton />
        </>
      ) : (
        <FlatList
          data={orders.slice(0, 5)}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <OrderCard order={item} />}
          ListEmptyComponent={<EmptyState title="No orders yet" message="New customer requests will show up here." />}
          refreshing={loading}
          onRefresh={() => null}
        />
      )}
      <BusyModeModal visible={busyVisible} onDismiss={() => setBusyVisible(false)} onSelect={setBusyMode} />
    </Screen>
  );
}

function StatCard({ label, value, highlight }) {
  return (
    <View style={[styles.statCard, highlight && styles.highlightCard]}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18
  },
  storeName: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: "900"
  },
  subtitle: {
    color: colors.textSecondary
  },
  stats: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 14
  },
  statCard: {
    flex: 1,
    padding: 14,
    borderRadius: 16,
    backgroundColor: colors.card
  },
  highlightCard: {
    backgroundColor: "#FFF0EA"
  },
  statValue: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: "900"
  },
  statLabel: {
    color: colors.textSecondary,
    fontSize: 12
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: "900",
    marginVertical: 16
  }
});
