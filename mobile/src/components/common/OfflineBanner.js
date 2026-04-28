import { StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";

import { useNetworkStatus } from "../../hooks/useNetworkStatus";
import { colors } from "../../theme/colors";

export default function OfflineBanner() {
  const isOffline = useNetworkStatus();
  const { t } = useTranslation();

  if (!isOffline) return null;

  return (
    <View style={styles.banner}>
      <Text style={styles.text}>{t("offlineBanner")}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: colors.warning,
    paddingVertical: 8,
    paddingHorizontal: 16
  },
  text: {
    color: "white",
    fontWeight: "700",
    textAlign: "center"
  }
});
