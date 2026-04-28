import { FlatList, StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import AppButton from "../../components/common/AppButton";
import Badge from "../../components/common/Badge";
import EmptyState from "../../components/common/EmptyState";
import Screen from "../../components/common/Screen";
import { useAppStore } from "../../store/useAppStore";
import { colors } from "../../theme/colors";

export default function StoreDetailScreen({ navigation }) {
  const store = useAppStore((state) => state.selectedStore);
  const products = store?.products || [];

  if (!store) {
    return (
      <Screen>
        <EmptyState title="Choose a store" message="Pick a nearby store from Home to view details." />
      </Screen>
    );
  }

  return (
    <Screen padded={false}>
      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={(item, index) => `${item.name}-${index}`}
        ListHeaderComponent={
          <>
            <Image source={{ uri: store.storePhotoUrl }} style={styles.banner} contentFit="cover" />
            <View style={styles.content}>
              <View style={styles.titleRow}>
                <Text style={styles.title}>{store.name}</Text>
                <Badge tone={store.isOnline ? "success" : "muted"}>{store.isOnline ? "OPEN" : "CLOSED"}</Badge>
              </View>
              <Text style={styles.meta}>{store.address}</Text>
              <View style={styles.ratingRow}>
                <MaterialCommunityIcons name="star" size={18} color={colors.warning} />
                <Text style={styles.meta}>{Number(store.rating || 0).toFixed(1)} from {store.totalRatings || 0} ratings</Text>
              </View>
              <AppButton icon="playlist-plus" onPress={() => navigation.navigate("Order")}>
                Send a Custom Order List
              </AppButton>
              <Text style={styles.sectionTitle}>Listed products</Text>
            </View>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.productCard}>
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.meta}>₹{item.price}</Text>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.content}>
            <EmptyState title="No listed products" message="You can still send a custom order list." />
          </View>
        }
        ListFooterComponent={
          <View style={styles.content}>
            <Text style={styles.sectionTitle}>Reviews</Text>
            <Text style={styles.meta}>Customer reviews will appear here after delivery.</Text>
          </View>
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  banner: {
    height: 220,
    backgroundColor: colors.muted
  },
  content: {
    padding: 16,
    gap: 8
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12
  },
  title: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 26,
    fontWeight: "900"
  },
  meta: {
    color: colors.textSecondary
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: "900",
    marginTop: 16
  },
  productCard: {
    flex: 1,
    margin: 8,
    padding: 14,
    minHeight: 96,
    borderRadius: 16,
    backgroundColor: colors.card
  },
  productName: {
    color: colors.textPrimary,
    fontWeight: "800"
  }
});
