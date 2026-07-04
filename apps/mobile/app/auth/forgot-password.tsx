import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { AppShell } from "@/components/AppShell";
import { FormField } from "@/components/FormField";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useAppSettings } from "@/contexts/AppSettingsContext";
import { requestPasswordReset } from "@/services/mockApi";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { theme } = useAppSettings();
  const [email, setEmail] = useState("maya.ellis@novahr.example");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleReset() {
    setLoading(true);
    setMessage("");
    setError("");
    try {
      await requestPasswordReset(email);
      setMessage("Reset instructions are ready to send from the connected backend.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to start reset.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell keyboardAware>
      <ScreenHeader
        title="Reset password"
        subtitle="Enter your work email to start the password reset flow."
        actions={[{ icon: "chevron-back", label: "Back", onPress: router.back }]}
      />
      <View style={styles.form}>
        <FormField
          autoCapitalize="none"
          keyboardType="email-address"
          label="Work email"
          onChangeText={setEmail}
          placeholder="name@company.com"
          value={email}
        />
        {error ? <Text style={[styles.feedback, { color: theme.colors.danger }]}>{error}</Text> : null}
        {message ? <Text style={[styles.feedback, { color: theme.colors.success }]}>{message}</Text> : null}
        <PrimaryButton title="Send reset link" icon="mail-outline" loading={loading} onPress={handleReset} />
      </View>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: 14
  },
  feedback: {
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 19
  }
});
