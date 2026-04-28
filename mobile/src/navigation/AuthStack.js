import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LanguageSelectionScreen from "../screens/shared/LanguageSelectionScreen";
import PhoneLoginScreen from "../screens/shared/PhoneLoginScreen";
import RoleSelectionScreen from "../screens/shared/RoleSelectionScreen";
import { useAppStore } from "../store/useAppStore";

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  const language = useAppStore((state) => state.language);
  const role = useAppStore((state) => state.role);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!language ? (
        <Stack.Screen name="LanguageSelection" component={LanguageSelectionScreen} />
      ) : !role ? (
        <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
      ) : (
        <Stack.Screen name="PhoneLogin" component={PhoneLoginScreen} />
      )}
    </Stack.Navigator>
  );
}
