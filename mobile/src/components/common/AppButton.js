import * as Haptics from "expo-haptics";
import { Button } from "react-native-paper";

export default function AppButton({ children, mode = "contained", onPress, ...props }) {
  const handlePress = async () => {
    await Haptics.selectionAsync().catch(() => null);
    onPress?.();
  };

  return (
    <Button
      mode={mode}
      onPress={handlePress}
      contentStyle={{ minHeight: 48 }}
      labelStyle={{ fontSize: 15, fontWeight: "700" }}
      {...props}
    >
      {children}
    </Button>
  );
}
