import { Pressable, StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import AppButton from "../common/AppButton";
import Badge from "../common/Badge";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";
import { formatDistance } from "../../utils/formatters";

export default function StoreCard({ store, distanceMeters = 0, onPress, onOrder }) {
  const isBusy = store?.isBusy;
  const isOpen = store?.isOnline && !isBusy;

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: store.storePhotoUrl }} style={styles.image} contentFit="cover" />
      <View style={styles.content}>
        <View style={styles.titleRow}>
          <View style={{ flex: 1 }}>
            <View style={styles.nameRow}>
              <Text style={styles.name} numberOfLines={1}>
                {store.name}
              </Text>
              {store.isFeatured ? <Badge tone="warning">Featured</Badge> : null}
            </View>
            <Text style={styles.owner} numberOfLines={1}>
              {store.ownerName}
            </Text>
          </View>
          <Badge tone={isOpen ? "success" : isBusy ? "warning" : "muted"}>
            {isOpen ? "OPEN" : isBusy ? "BUSY" : "CLOSED"}
          </Badge>
        </View>

        <View style={styles.metaRow}>
          <MaterialCommunityIcons name="map-marker-distance" size={16} color={colors.textSecondary} />
          <Text style={styles.meta}>{formatDistance(distanceMeters)}</Text>
          <MaterialCommunityIcons name="star" size={16} color={colors.warning} />
          <Text style={styles.meta}>{Number(store.rating || 0).toFixed(1)}</Text>
        </View>

        <AppButton icon="cart" onPress={onOrder} disabled={!isOpen}>
          Order Now
        </AppButton>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: spacing.md,
    marginBottom: spacing.md,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 }
  },
  image: {
    width: 88,
    height: 112,
    borderRadius: 14,
    backgroundColor: colors.muted
  },
  content: {
    flex: 1,
    marginLeft: spacing.md,
    gap: spacing.sm
  },
  titleRow: {
    flexDirection: "row",
    gap: spacing.sm
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6
  },
  name: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 17,
    fontWeight: "800"
  },
  owner: {
    color: colors.textSecondary,
    fontSize: 13,
    marginTop: 2
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5
  },
  meta: {
    color: colors.textSecondary,
    marginRight: 8
  }
});
