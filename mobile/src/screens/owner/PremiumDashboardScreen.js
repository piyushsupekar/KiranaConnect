import { StyleSheet, Text, View } from "react-native";
import { VictoryBar, VictoryChart, VictoryTheme } from "victory-native";

import AppButton from "../../components/common/AppButton";
import Screen from "../../components/common/Screen";
import { useAppStore } from "../../store/useAppStore";
import { colors } from "../../theme/colors";

const sampleData = [
  { day: "Mon", orders: 8 },
  { day: "Tue", orders: 13 },
  { day: "Wed", orders: 9 },
  { day: "Thu", orders: 15 },
  { day: "Fri", orders: 18 },
  { day: "Sat", orders: 22 },
  { day: "Sun", orders: 16 }
];

export default function PremiumDashboardScreen() {
  const store = useAppStore((state) => state.store);
  const isPremium = store?.isPremium;

  return (
    <Screen>
      <Text style={styles.title}>Premium Dashboard</Text>
      {!isPremium ? (
        <View style={styles.locked}>
          <Text style={styles.lockedTitle}>Upgrade to Premium</Text>
          <Text style={styles.lockedText}>Weekly analytics, top ordered items, and customer retention stats.</Text>
          <AppButton icon="crown">Upgrade to Premium - ₹299/month</AppButton>
        </View>
      ) : (
        <>
          <VictoryChart theme={VictoryTheme.material} height={260}>
            <VictoryBar data={sampleData} x="day" y="orders" style={{ data: { fill: colors.primary } }} />
          </VictoryChart>
          <Text style={styles.sectionTitle}>Top ordered items</Text>
          {["Aashirvaad Atta", "Amul Butter", "Parle-G", "Tata Salt"].map((item) => (
            <Text key={item} style={styles.item}>
              {item}
            </Text>
          ))}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: "900"
  },
  locked: {
    marginTop: 24,
    padding: 20,
    borderRadius: 16,
    backgroundColor: colors.card,
    gap: 10
  },
  lockedTitle: {
    color: colors.textPrimary,
    fontSize: 22,
    fontWeight: "900"
  },
  lockedText: {
    color: colors.textSecondary
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 12
  },
  item: {
    padding: 14,
    borderRadius: 12,
    backgroundColor: colors.card,
    marginBottom: 8,
    color: colors.textPrimary,
    fontWeight: "700"
  }
});
