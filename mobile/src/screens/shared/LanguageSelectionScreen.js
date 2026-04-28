import { StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";

import AppButton from "../../components/common/AppButton";
import Screen from "../../components/common/Screen";
import i18n from "../../i18n";
import { useAppStore } from "../../store/useAppStore";
import { colors } from "../../theme/colors";

const languages = [
  { label: "English", value: "en" },
  { label: "हिंदी", value: "hi" },
  { label: "मराठी", value: "mr" }
];

export default function LanguageSelectionScreen() {
  const { t } = useTranslation();
  const setLanguage = useAppStore((state) => state.setLanguage);

  const chooseLanguage = (value) => {
    i18n.changeLanguage(value);
    setLanguage(value);
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.logo}>{t("appName")}</Text>
        <Text style={styles.title}>{t("selectLanguage")}</Text>
      </View>
      <View style={styles.list}>
        {languages.map((language) => (
          <AppButton key={language.value} mode="contained-tonal" onPress={() => chooseLanguage(language.value)}>
            {language.label}
          </AppButton>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flex: 1,
    justifyContent: "center",
    gap: 10
  },
  logo: {
    color: colors.primary,
    fontSize: 34,
    fontWeight: "900"
  },
  title: {
    color: colors.textPrimary,
    fontSize: 22,
    fontWeight: "800"
  },
  list: {
    gap: 12,
    paddingBottom: 32
  }
});
