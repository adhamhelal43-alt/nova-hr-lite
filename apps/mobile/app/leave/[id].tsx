import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { AppShell } from "@/components/AppShell";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { useAppSettings } from "@/contexts/AppSettingsContext";
import { cancelRequest, getRequestById } from "@/services/mockApi";
import type { HRRequest } from "@/types/hr";

export default function LeaveDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { theme } = useAppSettings();
  const [request, setRequest] = useState<HRRequest | null | undefined>();
  const [message, setMessage] = useState("");

  useEffect(() => {
    void getRequestById(id).then(setRequest);
  }, [id]);

  async function cancel() {
    try {
      const updated = await cancelRequest(id);
      setRequest(updated);
      setMessage("Request cancelled.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to cancel.");
    }
  }

  if (request === undefined) {
    return (
      <AppShell scroll={false} contentStyle={styles.loading}>
        <ActivityIndicator color={theme.colors.primary} />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <ScreenHeader
        title={request?.title ?? "Leave request"}
        subtitle="Approval status and request details"
        actions={[{ icon: "chevron-back", label: "Back", onPress: router.back }]}
      />
      {request ? (
        <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <StatusBadge status={request.status} />
          <Text style={[styles.title, { color: theme.colors.text }]}>{request.description}</Text>
          <Text style={[styles.meta, { color: theme.colors.muted }]}>
            {request.meta?.fromDate ?? "Date pending"} to {request.meta?.toDate ?? "Date pending"} - {request.meta?.days ?? 1} days
          </Text>
          {message ? <Text style={[styles.message, { color: theme.colors.primary }]}>{message}</Text> : null}
          <PrimaryButton title="Cancel pending request" icon="close-circle-outline" onPress={cancel} variant="danger" disabled={request.status !== "pending"} />
        </View>
      ) : (
        <Text style={[styles.title, { color: theme.colors.text }]}>Request was not found.</Text>
      )}
    </AppShell>
  );
}

const styles = StyleSheet.create({
  loading: {
    alignItems: "center",
    justifyContent: "center"
  },
  card: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 12,
    padding: 14
  },
  title: {
    fontSize: 18,
    fontWeight: "800",
    lineHeight: 25
  },
  meta: {
    fontSize: 13,
    fontWeight: "700"
  },
  message: {
    fontSize: 13,
    fontWeight: "800"
  }
});
