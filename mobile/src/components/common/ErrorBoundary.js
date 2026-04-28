import React from "react";
import { StyleSheet, Text, View } from "react-native";

import AppButton from "./AppButton";
import { colors } from "../../theme/colors";

export default class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <View style={styles.container}>
        <Text style={styles.title}>Something went wrong</Text>
        <Text style={styles.message}>Please try again.</Text>
        <AppButton onPress={() => this.setState({ hasError: false })}>Retry</AppButton>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: colors.background,
    gap: 10
  },
  title: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: "800"
  },
  message: {
    color: colors.textSecondary,
    marginBottom: 8
  }
});
