import { useCallback, useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { AppShell } from "@/components/AppShell";
import { EmptyState } from "@/components/EmptyState";
import { FormField } from "@/components/FormField";
import { PrimaryButton } from "@/components/PrimaryButton";
import { RequestCard } from "@/components/RequestCard";
import { ScreenHeader } from "@/components/ScreenHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { useAppSettings } from "@/contexts/AppSettingsContext";
import { createRequest, getRequests, requestTypeOptions } from "@/services/mockApi";
import type { HRRequest, RequestType } from "@/types/hr";

export default function RequestsScreen() {
  const { theme } = useAppSettings();
  const [requests, setRequests] = useState<HRRequest[] | null>(null);
  const [type, setType] = useState<RequestType>("leave");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [extra, setExtra] = useState("");
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "rejected">("all");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    setRequests(await getRequests());
  }, []);

  useEffect(() => {
    void getRequests().then(setRequests);
  }, []);

  async function submitRequest() {
    setBusy(true);
    setMessage("");
    try {
      const numeric = Number(extra);
      const meta =
        type === "leave"
          ? { days: Number.isFinite(numeric) && numeric > 0 ? numeric : 1 }
          : type === "expense"
            ? { amount: Number.isFinite(numeric) && numeric > 0 ? numeric : 0 }
            : undefined;
      await createRequest({ type, title, description, meta });
      setTitle("");
      setDescription("");
      setExtra("");
      setMessage("Request submitted.");
      await refresh();
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : "Unable to submit request.");
    } finally {
      setBusy(false);
    }
  }

  const filteredRequests = useMemo(() => {
    if (!requests) {
      return [];
    }
    if (filter === "all") {
      return requests;
    }
    return requests.filter((request) => request.status === filter);
  }, [filter, requests]);

  if (!requests) {
    return (
      <AppShell scroll={false} contentStyle={styles.loading}>
        <ActivityIndicator color={theme.colors.primary} />
      </AppShell>
    );
  }

  return (
    <AppShell keyboardAware>
      <ScreenHeader title="Requests" subtitle="Create and track HR, leave, expense, overtime, and WFH requests." />

      <SectionHeader title="New request" />
      <View style={[styles.formCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.typeRow}>
          {requestTypeOptions.map((option) => {
            const active = option.value === type;
            return (
              <Pressable
                accessibilityRole="button"
                key={option.value}
                onPress={() => setType(option.value)}
                style={[
                  styles.typeChip,
                  {
                    backgroundColor: active ? theme.colors.primary : theme.colors.cardMuted,
                    borderColor: active ? theme.colors.primary : theme.colors.border
                  }
                ]}
              >
                <Text style={[styles.typeText, { color: active ? theme.colors.card : theme.colors.text }]}>
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
        <FormField label="Title" onChangeText={setTitle} placeholder="Short request title" value={title} />
        <FormField
          label="Details"
          multiline
          onChangeText={setDescription}
          placeholder="Add the reason, dates, or notes"
          value={description}
        />
        {type === "leave" || type === "expense" ? (
          <FormField
            keyboardType="numeric"
            label={type === "leave" ? "Days" : "Amount"}
            onChangeText={setExtra}
            placeholder={type === "leave" ? "3" : "125"}
            value={extra}
          />
        ) : null}
        {message ? <Text style={[styles.message, { color: theme.colors.primary }]}>{message}</Text> : null}
        <PrimaryButton title="Submit request" icon="send-outline" loading={busy} onPress={submitRequest} />
      </View>

      <SectionHeader title="My requests" />
      <View style={styles.filterRow}>
        {(["all", "pending", "approved", "rejected"] as const).map((status) => {
          const active = status === filter;
          return (
            <Pressable
              accessibilityRole="button"
              key={status}
              onPress={() => setFilter(status)}
              style={[
                styles.filter,
                {
                  backgroundColor: active ? theme.colors.primarySoft : theme.colors.card,
                  borderColor: active ? theme.colors.primary : theme.colors.border
                }
              ]}
            >
              <Text style={[styles.filterText, { color: active ? theme.colors.primary : theme.colors.muted }]}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </Text>
            </Pressable>
          );
        })}
      </View>
      {filteredRequests.length ? (
        filteredRequests.map((request) => <RequestCard key={request.id} request={request} />)
      ) : (
        <EmptyState
          icon="file-tray-outline"
          title="No matching requests"
          message="Try another filter or create a new request."
        />
      )}
    </AppShell>
  );
}

const styles = StyleSheet.create({
  loading: {
    alignItems: "center",
    justifyContent: "center"
  },
  formCard: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14,
    gap: 14
  },
  typeRow: {
    gap: 8,
    paddingRight: 4
  },
  typeChip: {
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 12,
    paddingVertical: 9
  },
  typeText: {
    fontSize: 13,
    fontWeight: "800"
  },
  message: {
    fontSize: 13,
    fontWeight: "800"
  },
  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8
  },
  filter: {
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  filterText: {
    fontSize: 13,
    fontWeight: "800"
  }
});
