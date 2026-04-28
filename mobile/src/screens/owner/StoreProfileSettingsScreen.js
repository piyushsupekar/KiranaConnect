import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Switch } from "react-native-paper";

import AppButton from "../../components/common/AppButton";
import AppInput from "../../components/common/AppInput";
import EmptyState from "../../components/common/EmptyState";
import Screen from "../../components/common/Screen";
import { updateStore } from "../../services/stores";
import { useAppStore } from "../../store/useAppStore";
import { colors } from "../../theme/colors";

export default function StoreProfileSettingsScreen() {
  const store = useAppStore((state) => state.store);
  const setStore = useAppStore((state) => state.setStore);
  const [form, setForm] = useState(store || {});

  if (!store) {
    return (
      <Screen>
        <EmptyState title="No store profile" message="Register your store before changing settings." />
      </Screen>
    );
  }

  const updateField = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const save = async () => {
    await updateStore(store.id, form);
    setStore({ ...store, ...form });
  };

  return (
    <Screen padded={false}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Store Settings</Text>
        <AppInput label="Store name" value={form.name} onChangeText={(value) => updateField("name", value)} />
        <AppInput label="Owner name" value={form.ownerName} onChangeText={(value) => updateField("ownerName", value)} />
        <AppInput label="UPI ID" value={form.upiId} onChangeText={(value) => updateField("upiId", value)} />
        <AppInput
          label="Delivery radius meters"
          value={String(form.deliveryRadiusMeters || 500)}
          onChangeText={(value) => updateField("deliveryRadiusMeters", Math.min(Number(value || 500), 1000))}
          keyboardType="numeric"
        />
        <View style={styles.row}>
          <Text style={styles.rowText}>Notifications</Text>
          <Switch
            value={form.notificationsEnabled !== false}
            onValueChange={(value) => updateField("notificationsEnabled", value)}
          />
        </View>
        <Text style={styles.sectionTitle}>Promotions</Text>
        <View style={styles.promoBox}>
          <Text style={styles.rowText}>Active ad placements will appear here.</Text>
        </View>
        <AppButton onPress={save}>Save changes</AppButton>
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
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.card
  },
  rowText: {
    color: colors.textPrimary,
    fontWeight: "700"
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: "900",
    marginTop: 12
  },
  promoBox: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.card
  }
});
