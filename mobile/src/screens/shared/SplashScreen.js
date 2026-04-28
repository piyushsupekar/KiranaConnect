import { StyleSheet, Text, View } from "react-native";
import { ActivityIndicator } from "react-native-paper";

import { colors } from "../../theme/colors";

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>KiranaConnect</Text>
      <ActivityIndicator color={colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    backgroundColor: colors.background
  },
  logo: {
    color: colors.primary,
    fontSize: 30,
    fontWeight: "900"
  }
});
