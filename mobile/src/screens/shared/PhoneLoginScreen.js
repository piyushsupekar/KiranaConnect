import { useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { FirebaseRecaptchaVerifierModal } from "expo-firebase-recaptcha";
import { TextInput } from "react-native-paper";
import { useTranslation } from "react-i18next";

import AppButton from "../../components/common/AppButton";
import AppInput from "../../components/common/AppInput";
import Screen from "../../components/common/Screen";
import { firebaseConfig } from "../../services/firebase";
import { sendOtp, verifyOtp } from "../../services/auth";
import { upsertUser } from "../../services/users";
import { useAppStore } from "../../store/useAppStore";
import { colors } from "../../theme/colors";
import { validatePhone } from "../../utils/validators";

export default function PhoneLoginScreen() {
  const recaptchaVerifier = useRef(null);
  const { t } = useTranslation();
  const role = useAppStore((state) => state.role);
  const language = useAppStore((state) => state.language);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [verificationId, setVerificationId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async () => {
    setError("");
    if (!validatePhone(phone)) {
      setError("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    setLoading(true);
    try {
      const id = await sendOtp(phone, recaptchaVerifier.current);
      setVerificationId(id);
    } catch (currentError) {
      setError(currentError.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    setError("");
    setLoading(true);
    try {
      const credential = await verifyOtp(verificationId, otp);
      await upsertUser(credential.user.uid, {
        phone,
        role,
        language,
        name: ""
      });
    } catch (currentError) {
      setError(currentError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <FirebaseRecaptchaVerifierModal ref={recaptchaVerifier} firebaseConfig={firebaseConfig} />
      <View style={styles.header}>
        <Text style={styles.title}>Login with Phone OTP</Text>
        <Text style={styles.subtitle}>We only use phone verification. No email or password needed.</Text>
      </View>
      <AppInput
        label={t("phoneNumber")}
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        left={<TextInput.Affix text="+91" />}
        errorText={error && !verificationId ? error : ""}
      />
      {verificationId ? (
        <AppInput label="OTP" value={otp} onChangeText={setOtp} keyboardType="number-pad" errorText={error} />
      ) : null}
      <AppButton loading={loading} onPress={verificationId ? handleVerifyOtp : handleSendOtp}>
        {verificationId ? t("verifyOtp") : t("sendOtp")}
      </AppButton>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    marginTop: 48,
    marginBottom: 24,
    gap: 8
  },
  title: {
    color: colors.textPrimary,
    fontSize: 26,
    fontWeight: "900"
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 15
  }
});
