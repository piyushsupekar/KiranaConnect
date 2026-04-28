import { MD3LightTheme } from "react-native-paper";

import { colors } from "./colors";
import { typography } from "./typography";

export const paperTheme = {
  ...MD3LightTheme,
  roundness: 12,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    secondary: colors.secondary,
    background: colors.background,
    surface: colors.card,
    error: colors.error,
    onSurface: colors.textPrimary,
    outline: colors.border
  },
  fonts: {
    ...MD3LightTheme.fonts,
    default: {
      fontFamily: typography.bodyFont
    }
  }
};

export { colors, typography };
