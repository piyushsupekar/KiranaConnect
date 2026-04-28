import { HelperText, TextInput } from "react-native-paper";

export default function AppInput({ errorText, style, ...props }) {
  return (
    <>
      <TextInput
        mode="outlined"
        outlineStyle={{ borderRadius: 8 }}
        error={Boolean(errorText)}
        style={[{ backgroundColor: "white" }, style]}
        {...props}
      />
      <HelperText type="error" visible={Boolean(errorText)}>
        {errorText}
      </HelperText>
    </>
  );
}
