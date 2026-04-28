import { Pressable, StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";

import Badge from "../common/Badge";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";

export default function AdCard({ ad, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: ad?.imageUrl }} style={styles.image} contentFit="cover" />
      <View style={styles.overlay}>
        <Badge tone="warning">Sponsored</Badge>
        <Text style={styles.title}>{ad?.title || "Local deals near you"}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 132,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: spacing.md,
    backgroundColor: colors.secondary
  },
  image: {
    ...StyleSheet.absoluteFillObject
  },
  overlay: {
    flex: 1,
    justifyContent: "space-between",
    padding: spacing.md,
    backgroundColor: "rgba(26, 26, 46, 0.30)"
  },
  title: {
    color: "white",
    fontSize: 20,
    fontWeight: "900"
  }
});
