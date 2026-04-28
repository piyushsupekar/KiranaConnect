import { StyleSheet, Text, View } from "react-native";

import { colors } from "../../theme/colors";

const toneMap = {
  success: colors.success,
  warning: colors.warning,
  error: colors.error,
  muted: colors.textSecondary,
  primary: colors.primary
};

export default function Badge({ children, tone = "primary" }) {
  const backgroundColor = toneMap[tone] || colors.primary;

  return (
    <View style={[styles.badge, { backgroundColor }]}>
      <Text style={styles.text}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4
  },
  text: {
    color: "white",
    fontSize: 12,
    fontWeight: "700"
  }
});
