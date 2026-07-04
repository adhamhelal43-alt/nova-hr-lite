import { useCallback, useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { ApprovalCard } from "@/components/ApprovalCard";
import { AppShell } from "@/components/AppShell";
import { EmptyState } from "@/components/EmptyState";
import { FormField } from "@/components/FormField";
import { ScreenHeader } from "@/components/ScreenHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { useAppSettings } from "@/contexts/AppSettingsContext";
import { decideApproval, getApprovals, requestTypeOptions } from "@/services/mockApi";
import type { ApprovalItem, RequestStatus, RequestType } from "@/types/hr";

type StatusFilter = "all" | RequestStatus;
type TypeFilter = "all" | RequestType;

export default function ApprovalsScreen() {
  const { theme } = useAppSettings();
  const [approvals, setApprovals] = useState<ApprovalItem[] | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("pending");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [comment, setComment] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setApprovals(await getApprovals());
  }, []);

  useEffect(() => {
    void getApprovals().then(setApprovals);
  }, []);

  async function makeDecision(approvalId: string, status: Exclude<RequestStatus, "pending">) {
    setBusyId(approvalId);
    await decideApproval(approvalId, status, comment);
    setComment("");
    await refresh();
    setBusyId(null);
  }

  const filteredApprovals = useMemo(() => {
    if (!approvals) {
      return [];
    }

    return approvals.filter((approval) => {
      const statusMatches = statusFilter === "all" || approval.status === statusFilter;
      const typeMatches = typeFilter === "all" || approval.type === typeFilter;
      return statusMatches && typeMatches;
    });
  }, [approvals, statusFilter, typeFilter]);

  if (!approvals) {
    return (
      <AppShell scroll={false} contentStyle={styles.loading}>
        <ActivityIndicator color={theme.colors.primary} />
      </AppShell>
    );
  }

  return (
    <AppShell keyboardAware>
      <ScreenHeader title="Approvals" subtitle="Review manager tasks, add a note, and approve or reject in place." />

      <View style={styles.summaryRow}>
        <View style={[styles.summary, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.summaryValue, { color: theme.colors.primary }]}>
            {approvals.filter((approval) => approval.status === "pending").length}
          </Text>
          <Text style={[styles.summaryLabel, { color: theme.colors.muted }]}>Pending</Text>
        </View>
        <View style={[styles.summary, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.summaryValue, { color: theme.colors.success }]}>
            {approvals.filter((approval) => approval.status === "approved").length}
          </Text>
          <Text style={[styles.summaryLabel, { color: theme.colors.muted }]}>Approved</Text>
        </View>
        <View style={[styles.summary, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.summaryValue, { color: theme.colors.danger }]}>
            {approvals.filter((approval) => approval.status === "rejected").length}
          </Text>
          <Text style={[styles.summaryLabel, { color: theme.colors.muted }]}>Rejected</Text>
        </View>
      </View>

      <FormField
        label="Manager comment"
        multiline
        onChangeText={setComment}
        placeholder="Optional note for the employee"
        value={comment}
      />

      <SectionHeader title="Filters" />
      <View style={styles.filterStack}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          {(["all", "pending", "approved", "rejected"] as const).map((status) => {
            const active = statusFilter === status;
            return (
              <Pressable
                accessibilityRole="button"
                key={status}
                onPress={() => setStatusFilter(status)}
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
        </ScrollView>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          {[{ label: "All types", value: "all" as const }, ...requestTypeOptions].map((option) => {
            const active = typeFilter === option.value;
            return (
              <Pressable
                accessibilityRole="button"
                key={option.value}
                onPress={() => setTypeFilter(option.value)}
                style={[
                  styles.filter,
                  {
                    backgroundColor: active ? theme.colors.accentSoft : theme.colors.card,
                    borderColor: active ? theme.colors.accent : theme.colors.border
                  }
                ]}
              >
                <Text style={[styles.filterText, { color: active ? theme.colors.warning : theme.colors.muted }]}>
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {filteredApprovals.length ? (
        filteredApprovals.map((approval) => (
          <ApprovalCard
            approval={approval}
            busy={busyId === approval.id}
            key={approval.id}
            onApprove={() => void makeDecision(approval.id, "approved")}
            onReject={() => void makeDecision(approval.id, "rejected")}
          />
        ))
      ) : (
        <EmptyState icon="checkmark-done-outline" title="Nothing to review" message="No approvals match this view." />
      )}
    </AppShell>
  );
}

const styles = StyleSheet.create({
  loading: {
    alignItems: "center",
    justifyContent: "center"
  },
  summaryRow: {
    flexDirection: "row",
    gap: 10
  },
  summary: {
    flex: 1,
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 12,
    gap: 3
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: "900"
  },
  summaryLabel: {
    fontSize: 12,
    fontWeight: "800"
  },
  filterStack: {
    gap: 8
  },
  filterRow: {
    gap: 8,
    paddingRight: 4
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
