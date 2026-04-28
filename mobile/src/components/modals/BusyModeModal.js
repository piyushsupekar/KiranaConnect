import { StyleSheet, View } from "react-native";
import { Modal, Portal, Text } from "react-native-paper";

import AppButton from "../common/AppButton";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";

const options = [
  { label: "15 min", minutes: 15 },
  { label: "30 min", minutes: 30 },
  { label: "1 hour", minutes: 60 }
];

export default function BusyModeModal({ visible, onDismiss, onSelect }) {
  return (
    <Portal>
      <Modal visible={visible} onDismiss={onDismiss} contentContainerStyle={styles.modal}>
        <Text variant="titleLarge" style={styles.title}>
          Set Busy Mode
        </Text>
        <Text style={styles.message}>Pause new orders and show customers an estimated wait.</Text>
        <View style={styles.options}>
          {options.map((option) => (
            <AppButton key={option.minutes} onPress={() => onSelect(option.minutes)}>
              {option.label}
            </AppButton>
          ))}
        </View>
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  modal: {
    margin: spacing.lg,
    padding: spacing.lg,
    borderRadius: 16,
    backgroundColor: colors.card,
    gap: spacing.md
  },
  title: {
    color: colors.textPrimary,
    fontWeight: "800"
  },
  message: {
    color: colors.textSecondary
  },
  options: {
    gap: spacing.sm
  }
});
