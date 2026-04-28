import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Chip } from "react-native-paper";
import * as Speech from "expo-speech";

import AppButton from "../../components/common/AppButton";
import AppInput from "../../components/common/AppInput";
import EmptyState from "../../components/common/EmptyState";
import Screen from "../../components/common/Screen";
import { createOrder } from "../../services/orders";
import { useLocation } from "../../hooks/useLocation";
import { useAppStore } from "../../store/useAppStore";
import { colors } from "../../theme/colors";
import { parseOrderItems, required } from "../../utils/validators";

const recentItems = ["1kg Aashirvaad Atta", "2 Amul Butter", "Parle-G biscuits", "Tata Salt"];

export default function CustomOrderEntryScreen({ navigation }) {
  const store = useAppStore((state) => state.selectedStore);
  const user = useAppStore((state) => state.user);
  const { location } = useLocation();
  const [orderText, setOrderText] = useState("");
  const [note, setNote] = useState("");
  const [address, setAddress] = useState(location?.address || "");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!store) {
    return (
      <Screen>
        <EmptyState title="Select a store first" message="Choose a nearby kirana store before sending your list." />
      </Screen>
    );
  }

  const addChip = (item) => setOrderText((current) => (current ? `${current}, ${item}` : item));

  const startVoiceInput = () => {
    Speech.speak("Voice order input will be connected in the AI and speech milestone.");
  };

  const sendOrder = async () => {
    setError("");
    if (!required(orderText)) {
      setError("Please type at least one item.");
      return;
    }
    setLoading(true);
    try {
      const orderId = await createOrder({
        storeId: store.id,
        customerId: user.uid,
        customerName: user.displayName || "",
        orderText,
        items: parseOrderItems(orderText),
        customerLocation: {
          lat: location?.lat || 0,
          lng: location?.lng || 0,
          address,
          flatNumber: note
        }
      });
      navigation.navigate("Tracking", { orderId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen padded={false}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Custom Order List</Text>
        <AppInput
          label="Type anything you need..."
          placeholder="e.g. 1kg Aashirvaad Atta, 2 Amul Butter, Parle-G biscuits..."
          value={orderText}
          onChangeText={setOrderText}
          multiline
          numberOfLines={7}
          errorText={error}
          style={styles.textArea}
        />
        <AppButton mode="contained-tonal" icon="microphone" onPress={startVoiceInput}>
          Voice input
        </AppButton>
        <Text style={styles.sectionTitle}>Recently ordered</Text>
        <View style={styles.chips}>
          {recentItems.map((item) => (
            <Chip key={item} onPress={() => addChip(item)}>
              {item}
            </Chip>
          ))}
        </View>
        <AppInput label="Delivery instructions or flat number" value={note} onChangeText={setNote} />
        <AppInput label="Your location" value={address} onChangeText={setAddress} multiline />
        <AppButton loading={loading} icon="send" onPress={sendOrder}>
          Send Order Request
        </AppButton>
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
  textArea: {
    minHeight: 152
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontWeight: "900",
    marginTop: 8
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8
  }
});
