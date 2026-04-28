import { StyleSheet, View } from "react-native";

import { colors } from "../../theme/colors";

export default function Skeleton({ height = 96 }) {
  return <View style={[styles.skeleton, { height }]} />;
}

const styles = StyleSheet.create({
  skeleton: {
    width: "100%",
    borderRadius: 16,
    backgroundColor: colors.muted,
    marginBottom: 12
  }
});
