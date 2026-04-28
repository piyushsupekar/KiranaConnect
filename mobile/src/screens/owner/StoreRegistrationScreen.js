import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Switch } from "react-native-paper";
import { useTranslation } from "react-i18next";

import AppButton from "../../components/common/AppButton";
import AppInput from "../../components/common/AppInput";
import Screen from "../../components/common/Screen";
import { createStore } from "../../services/stores";
import { pickImage, uploadImageAsync } from "../../services/storage";
import { useLocation } from "../../hooks/useLocation";
import { useAppStore } from "../../store/useAppStore";
import { colors } from "../../theme/colors";
import { required, validatePhone, validateUpi } from "../../utils/validators";

export default function StoreRegistrationScreen() {
  const { t } = useTranslation();
  const { location, refreshLocation } = useLocation();
  const user = useAppStore((state) => state.user);
  const language = useAppStore((state) => state.language);
  const setStore = useAppStore((state) => state.setStore);
  const [form, setForm] = useState({
    name: "",
    ownerName: "",
    phone: user?.phoneNumber || "",
    address: "",
    upiId: "",
    hasDeliveryPerson: false,
    deliveryPersonName: "",
    deliveryPersonPhone: ""
  });
  const [storePhoto, setStorePhoto] = useState(null);
  const [qrCode, setQrCode] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const updateField = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const detectAddress = async () => {
    const nextLocation = await refreshLocation();
    if (nextLocation?.address) updateField("address", nextLocation.address);
  };

  const validate = () => {
    const nextErrors = {};
    if (!required(form.name)) nextErrors.name = "Store name is required.";
    if (!required(form.ownerName)) nextErrors.ownerName = "Owner name is required.";
    if (!required(form.address)) nextErrors.address = "Address is required.";
    if (!validateUpi(form.upiId)) nextErrors.upiId = "Enter a valid UPI ID.";
    if (form.hasDeliveryPerson && !validatePhone(form.deliveryPersonPhone)) {
      nextErrors.deliveryPersonPhone = "Enter a valid delivery phone number.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const storePhotoUrl = storePhoto
        ? await uploadImageAsync(storePhoto.uri, `stores/${user.uid}/store-photo.jpg`)
        : "";
      const qrCodeUrl = qrCode ? await uploadImageAsync(qrCode.uri, `stores/${user.uid}/upi-qr.jpg`) : "";
      const storeId = await createStore({
        ...form,
        ownerId: user.uid,
        language,
        lat: location?.lat || 0,
        lng: location?.lng || 0,
        storePhotoUrl,
        qrCodeUrl,
        workingHours: defaultWorkingHours()
      });
      setStore({ id: storeId, ...form, storePhotoUrl, qrCodeUrl });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen padded={false}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{t("storeRegistration")}</Text>
        <AppInput label={t("storeName")} value={form.name} onChangeText={(value) => updateField("name", value)} errorText={errors.name} />
        <AppInput label={t("ownerName")} value={form.ownerName} onChangeText={(value) => updateField("ownerName", value)} errorText={errors.ownerName} />
        <AppInput label={t("phoneNumber")} value={form.phone} editable={false} />
        <AppButton mode="contained-tonal" icon="camera" onPress={async () => setStorePhoto(await pickImage())}>
          {storePhoto ? "Store photo selected" : "Upload store photo"}
        </AppButton>
        <AppInput
          label={t("address")}
          value={form.address}
          onChangeText={(value) => updateField("address", value)}
          multiline
          errorText={errors.address}
        />
        <AppButton mode="outlined" icon="crosshairs-gps" onPress={detectAddress}>
          Auto-detect address
        </AppButton>
        <AppInput label={t("upiId")} value={form.upiId} onChangeText={(value) => updateField("upiId", value)} errorText={errors.upiId} />
        <AppButton mode="contained-tonal" icon="qrcode" onPress={async () => setQrCode(await pickImage())}>
          {qrCode ? "QR code selected" : "Upload UPI QR code"}
        </AppButton>
        <View style={styles.toggleRow}>
          <Text style={styles.toggleText}>I have a delivery person</Text>
          <Switch value={form.hasDeliveryPerson} onValueChange={(value) => updateField("hasDeliveryPerson", value)} />
        </View>
        {form.hasDeliveryPerson ? (
          <>
            <AppInput
              label="Delivery person's name"
              value={form.deliveryPersonName}
              onChangeText={(value) => updateField("deliveryPersonName", value)}
            />
            <AppInput
              label="Delivery person's phone"
              value={form.deliveryPersonPhone}
              onChangeText={(value) => updateField("deliveryPersonPhone", value)}
              keyboardType="phone-pad"
              errorText={errors.deliveryPersonPhone}
            />
          </>
        ) : null}
        <AppButton loading={loading} onPress={submit}>
          {t("submit")}
        </AppButton>
      </ScrollView>
    </Screen>
  );
}

function defaultWorkingHours() {
  return ["mon", "tue", "wed", "thu", "fri", "sat", "sun"].reduce((hours, day) => {
    hours[day] = { open: "08:00", close: "22:00" };
    return hours;
  }, {});
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    gap: 8
  },
  title: {
    color: colors.textPrimary,
    fontSize: 26,
    fontWeight: "900",
    marginBottom: 8
  },
  toggleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.card
  },
  toggleText: {
    color: colors.textPrimary,
    fontWeight: "800"
  }
});
