import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Modal, Portal } from "react-native-paper";

import AppButton from "../common/AppButton";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";

export default function OrderDetailModal({ order, visible, onDismiss, onAccept, onReject }) {
  if (!order) return null;

  return (
    <Portal>
      <Modal visible={visible} onDismiss={onDismiss} contentContainerStyle={styles.modal}>
        <Text style={styles.title}>Order Details</Text>
        <Text style={styles.meta}>{order.customerName || "Customer"}</Text>
        <ScrollView style={styles.items}>
          {(order.items?.length ? order.items : [{ name: order.orderText }]).map((item, index) => (
            <View key={`${item.name}-${index}`} style={styles.itemRow}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.price}>₹{item.price || 0}</Text>
            </View>
          ))}
        </ScrollView>
        <View style={styles.actions}>
          <AppButton buttonColor={colors.error} onPress={onReject}>
            Reject
          </AppButton>
          <AppButton buttonColor={colors.success} onPress={onAccept}>
            Accept
          </AppButton>
        </View>
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  modal: {
    margin: spacing.lg,
    padding: spacing.lg,
    maxHeight: "80%",
    borderRadius: 16,
    backgroundColor: colors.card
  },
  title: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: "900"
  },
  meta: {
    color: colors.textSecondary,
    marginBottom: spacing.md
  },
  items: {
    maxHeight: 260
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border
  },
  itemName: {
    flex: 1,
    color: colors.textPrimary
  },
  price: {
    color: colors.textPrimary,
    fontWeight: "800"
  },
  actions: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.md
  }
});
