import { useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { Searchbar, SegmentedButtons } from "react-native-paper";

import AdCard from "../../components/cards/AdCard";
import StoreCard from "../../components/cards/StoreCard";
import EmptyState from "../../components/common/EmptyState";
import Screen from "../../components/common/Screen";
import Skeleton from "../../components/common/Skeleton";
import { useLocation } from "../../hooks/useLocation";
import { useNearbyStores } from "../../hooks/useStore";
import { useAppStore } from "../../store/useAppStore";
import { colors } from "../../theme/colors";
import { distanceBetweenMeters } from "../../utils/location";

export default function CustomerHomeScreen({ navigation }) {
  const { location } = useLocation();
  const { stores, loading } = useNearbyStores();
  const setSelectedStore = useAppStore((state) => state.setSelectedStore);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("distance");

  const visibleStores = useMemo(() => {
    const current = stores
      .map((store) => ({
        ...store,
        distanceMeters: distanceBetweenMeters(location, { lat: store.lat, lng: store.lng })
      }))
      .filter((store) => store.name?.toLowerCase().includes(search.toLowerCase()))
      .filter((store) => (filter === "open" ? store.isOnline && !store.isBusy : true));

    return current.sort((a, b) => {
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
      if (filter === "rating") return (b.rating || 0) - (a.rating || 0);
      return a.distanceMeters - b.distanceMeters;
    });
  }, [filter, location, search, stores]);

  const openStore = (store, destination = "Store") => {
    setSelectedStore(store);
    navigation.navigate(destination);
  };

  return (
    <Screen>
      <Text style={styles.title}>Nearby Kirana Stores</Text>
      <Searchbar
        placeholder="Search store or product"
        value={search}
        onChangeText={setSearch}
        style={styles.search}
        inputStyle={{ minHeight: 0 }}
      />
      <SegmentedButtons
        value={filter}
        onValueChange={setFilter}
        buttons={[
          { value: "distance", label: "Distance" },
          { value: "rating", label: "Rating" },
          { value: "open", label: "Open" }
        ]}
        style={styles.filters}
      />
      {loading ? (
        <>
          <Skeleton height={128} />
          <Skeleton height={128} />
        </>
      ) : (
        <FlatList
          data={visibleStores}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={<AdCard ad={{ title: "Fresh local offers near you" }} />}
          renderItem={({ item }) => (
            <StoreCard
              store={item}
              distanceMeters={item.distanceMeters}
              onPress={() => openStore(item)}
              onOrder={() => openStore(item, "Order")}
            />
          )}
          ListEmptyComponent={<EmptyState title="No stores nearby" message="Try increasing your delivery radius or checking again later." />}
          refreshing={loading}
          onRefresh={() => null}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: "900"
  },
  search: {
    marginVertical: 12,
    backgroundColor: colors.card
  },
  filters: {
    marginBottom: 14
  }
});
