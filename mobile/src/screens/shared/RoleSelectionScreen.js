import { Pressable, StyleSheet, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

import Screen from "../../components/common/Screen";
import { ROLES } from "../../constants/roles";
import { useAppStore } from "../../store/useAppStore";
import { colors } from "../../theme/colors";

export default function RoleSelectionScreen() {
  const { t } = useTranslation();
  const setRole = useAppStore((state) => state.setRole);

  return (
    <Screen>
      <Text style={styles.logo}>{t("appName")}</Text>
      <Text style={styles.title}>How will you use KiranaConnect?</Text>
      <View style={styles.cards}>
        <RoleCard
          icon="store"
          title={t("ownerRole")}
          hint={t("ownerRoleHint")}
          onPress={() => setRole(ROLES.owner)}
        />
        <RoleCard
          icon="account-heart"
          title={t("customerRole")}
          hint={t("customerRoleHint")}
          onPress={() => setRole(ROLES.customer)}
        />
      </View>
    </Screen>
  );
}

function RoleCard({ icon, title, hint, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <MaterialCommunityIcons name={icon} size={38} color={colors.primary} />
      <View>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.hint}>{hint}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  logo: {
    color: colors.primary,
    fontSize: 30,
    fontWeight: "900",
    marginTop: 32
  },
  title: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: "900",
    marginVertical: 24
  },
  cards: {
    gap: 16
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    minHeight: 132,
    padding: 18,
    borderRadius: 16,
    backgroundColor: colors.card,
    elevation: 2
  },
  cardTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: "900"
  },
  hint: {
    color: colors.textSecondary,
    marginTop: 4
  }
});
