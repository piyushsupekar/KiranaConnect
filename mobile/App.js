import "react-native-gesture-handler";
import "./src/i18n";

import { useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import { PaperProvider } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import AppNavigator from "./src/navigation/AppNavigator";
import ErrorBoundary from "./src/components/common/ErrorBoundary";
import OfflineBanner from "./src/components/common/OfflineBanner";
import { paperTheme } from "./src/theme";
import { useAppStore } from "./src/store/useAppStore";
import { registerForPushNotificationsAsync } from "./src/services/notifications";

export default function App() {
  const setFontsLoaded = useAppStore((state) => state.setFontsLoaded);

  useEffect(() => {
    function boot() {
      setFontsLoaded(true);
      registerForPushNotificationsAsync();
    }

    boot();
  }, [setFontsLoaded]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <PaperProvider theme={paperTheme}>
          <ErrorBoundary>
            <StatusBar style="dark" />
            <OfflineBanner />
            <AppNavigator />
          </ErrorBoundary>
        </PaperProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
