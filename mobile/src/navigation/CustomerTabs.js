import { MaterialCommunityIcons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import CustomerHomeScreen from "../screens/customer/CustomerHomeScreen";
import CustomerOrderHistoryScreen from "../screens/customer/CustomerOrderHistoryScreen";
import CustomerProfileScreen from "../screens/customer/CustomerProfileScreen";
import CustomOrderEntryScreen from "../screens/customer/CustomOrderEntryScreen";
import OrderTrackingScreen from "../screens/customer/OrderTrackingScreen";
import StoreDetailScreen from "../screens/customer/StoreDetailScreen";
import { colors } from "../theme/colors";

const Tab = createBottomTabNavigator();

export default function CustomerTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Home: "home-search",
            Store: "storefront",
            Order: "playlist-plus",
            Tracking: "truck-delivery",
            History: "history",
            Profile: "account"
          };
          return <MaterialCommunityIcons name={icons[route.name]} color={color} size={size} />;
        }
      })}
    >
      <Tab.Screen name="Home" component={CustomerHomeScreen} />
      <Tab.Screen name="Store" component={StoreDetailScreen} />
      <Tab.Screen name="Order" component={CustomOrderEntryScreen} />
      <Tab.Screen name="Tracking" component={OrderTrackingScreen} />
      <Tab.Screen name="History" component={CustomerOrderHistoryScreen} />
      <Tab.Screen name="Profile" component={CustomerProfileScreen} />
    </Tab.Navigator>
  );
}
