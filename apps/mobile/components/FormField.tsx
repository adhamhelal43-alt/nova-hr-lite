import { StyleSheet, Text, TextInput, type TextInputProps } from "react-native";
import { useAppSettings } from "@/contexts/AppSettingsContext";

type FormFieldProps = TextInputProps & {
  label: string;
  error?: string;
};

export function FormField({ label, error, style, ...props }: FormFieldProps) {
  const { theme } = useAppSettings();

  return (
    <>
      <Text style={[styles.label, { color: theme.colors.text }]}>{label}</Text>
      <TextInput
        placeholderTextColor={theme.colors.muted}
        style={[
          styles.input,
          {
            backgroundColor: theme.colors.card,
            borderColor: error ? theme.colors.danger : theme.colors.border,
            color: theme.colors.text
          },
          props.multiline ? styles.multiline : null,
          style
        ]}
        {...props}
      />
      {error ? <Text style={[styles.error, { color: theme.colors.danger }]}>{error}</Text> : null}
    </>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 13,
    fontWeight: "800",
    marginBottom: -8
  },
  input: {
    minHeight: 50,
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 14,
    fontSize: 15
  },
  multiline: {
    minHeight: 94,
    paddingTop: 12,
    textAlignVertical: "top"
  },
  error: {
    fontSize: 12,
    fontWeight: "700",
    marginTop: -8
  }
});
