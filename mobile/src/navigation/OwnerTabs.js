import { MaterialCommunityIcons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import IncomingOrderDetailScreen from "../screens/owner/IncomingOrderDetailScreen";
import OrderHistoryScreen from "../screens/owner/OrderHistoryScreen";
import OwnerDashboardScreen from "../screens/owner/OwnerDashboardScreen";
import PremiumDashboardScreen from "../screens/owner/PremiumDashboardScreen";
import StoreProfileSettingsScreen from "../screens/owner/StoreProfileSettingsScreen";
import StoreRegistrationScreen from "../screens/owner/StoreRegistrationScreen";
import { colors } from "../theme/colors";

const Tab = createBottomTabNavigator();

export default function OwnerTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Register: "store-plus",
            Dashboard: "view-dashboard",
            Incoming: "clipboard-list",
            History: "history",
            Premium: "chart-bar",
            Settings: "cog"
          };
          return <MaterialCommunityIcons name={icons[route.name]} color={color} size={size} />;
        }
      })}
    >
      <Tab.Screen name="Register" component={StoreRegistrationScreen} />
      <Tab.Screen name="Dashboard" component={OwnerDashboardScreen} />
      <Tab.Screen name="Incoming" component={IncomingOrderDetailScreen} />
      <Tab.Screen name="History" component={OrderHistoryScreen} />
      <Tab.Screen name="Premium" component={PremiumDashboardScreen} />
      <Tab.Screen name="Settings" component={StoreProfileSettingsScreen} />
    </Tab.Navigator>
  );
}
