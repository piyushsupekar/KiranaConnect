import { NavigationContainer } from "@react-navigation/native";
import * as Linking from "expo-linking";

import AuthStack from "./AuthStack";
import CustomerTabs from "./CustomerTabs";
import OwnerTabs from "./OwnerTabs";
import { useAuth } from "../hooks/useAuth";
import SplashScreen from "../screens/shared/SplashScreen";
import { ROLES } from "../constants/roles";
import { useAppStore } from "../store/useAppStore";

const linking = {
  prefixes: [Linking.createURL("/"), "kiranaconnect://"],
  config: {
    screens: {
      CustomerTabs: {
        screens: {
          StoreDetail: "store/:storeId"
        }
      }
    }
  }
};

export default function AppNavigator() {
  const { user, initializing } = useAuth();
  const language = useAppStore((state) => state.language);
  const role = useAppStore((state) => state.role);

  if (initializing) return <SplashScreen />;

  return (
    <NavigationContainer linking={linking}>
      {!language || !role || !user ? (
        <AuthStack />
      ) : role === ROLES.owner ? (
        <OwnerTabs />
      ) : (
        <CustomerTabs />
      )}
    </NavigationContainer>
  );
}
