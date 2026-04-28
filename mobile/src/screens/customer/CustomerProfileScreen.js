import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Switch } from "react-native-paper";

import AppInput from "../../components/common/AppInput";
import Screen from "../../components/common/Screen";
import { useAppStore } from "../../store/useAppStore";
import { colors } from "../../theme/colors";
import { displayIndianPhone } from "../../utils/formatters";

export default function CustomerProfileScreen() {
  const user = useAppStore((state) => state.user);

  return (
    <Screen padded={false}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Profile</Text>
        <AppInput label="Name" value={user?.displayName || ""} />
        <AppInput label="Phone" value={displayIndianPhone(user?.phoneNumber || "")} editable={false} />
        <Text style={styles.sectionTitle}>Saved addresses</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Home</Text>
          <Text style={styles.meta}>Add your saved home address.</Text>
        </View>
        <Text style={styles.sectionTitle}>Preferred stores</Text>
        <View style={styles.card}>
          <Text style={styles.meta}>Bookmarked stores will appear here.</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.cardTitle}>Notifications</Text>
          <Switch value />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    gap: 8
  },
  title: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: "900"
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: "900",
    marginTop: 10
  },
  card: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.card
  },
  cardTitle: {
    color: colors.textPrimary,
    fontWeight: "800"
  },
  meta: {
    color: colors.textSecondary
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.card
  }
});
