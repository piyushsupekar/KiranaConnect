import { StyleSheet, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";

export default function EmptyState({ icon = "store-search", title, message }) {
  return (
    <View style={styles.container}>
      <MaterialCommunityIcons name={icon} size={56} color={colors.primary} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
    gap: spacing.sm
  },
  title: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: "800",
    textAlign: "center"
  },
  message: {
    color: colors.textSecondary,
    fontSize: 14,
    textAlign: "center"
  }
});
