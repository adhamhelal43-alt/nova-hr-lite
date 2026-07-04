import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { AppShell } from "@/components/AppShell";
import { FormField } from "@/components/FormField";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useAppSettings } from "@/contexts/AppSettingsContext";
import { createRequest } from "@/services/mockApi";

export default function NewLeaveScreen() {
  const router = useRouter();
  const { theme } = useAppSettings();
  const [title, setTitle] = useState("Annual leave");
  const [days, setDays] = useState("1");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit() {
    setLoading(true);
    setMessage("");
    try {
      await createRequest({
        type: "leave",
        title,
        description: reason || "Leave request",
        meta: { days: Number(days) || 1 }
      });
      router.replace("/(tabs)/requests");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to submit leave.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell keyboardAware>
      <ScreenHeader
        title="Request leave"
        subtitle="Annual, sick, or unpaid leave with date range and attachment support."
        actions={[{ icon: "chevron-back", label: "Back", onPress: router.back }]}
      />
      <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <FormField label="Leave type" onChangeText={setTitle} value={title} />
        <FormField keyboardType="numeric" label="Days" onChangeText={setDays} value={days} />
        <FormField label="Date range" placeholder="Jul 8 to Jul 10" />
        <FormField label="Reason" multiline onChangeText={setReason} placeholder="Add a short reason" value={reason} />
        <PrimaryButton title="Add attachment" icon="attach-outline" onPress={() => setMessage("Attachment upload is ready.")} variant="secondary" />
        {message ? <Text style={[styles.message, { color: theme.colors.primary }]}>{message}</Text> : null}
        <PrimaryButton title="Submit leave" icon="send-outline" loading={loading} onPress={submit} />
      </View>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 14,
    padding: 14
  },
  message: {
    fontSize: 13,
    fontWeight: "800"
  }
});
