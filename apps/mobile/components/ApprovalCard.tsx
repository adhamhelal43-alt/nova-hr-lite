import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";
import { getRequestTypeLabel } from "@/services/mockApi";
import { PrimaryButton } from "@/components/PrimaryButton";
import { StatusBadge } from "@/components/StatusBadge";
import { useAppSettings } from "@/contexts/AppSettingsContext";
import type { ApprovalItem } from "@/types/hr";

type ApprovalCardProps = {
  approval: ApprovalItem;
  onApprove: () => void;
  onReject: () => void;
  busy?: boolean;
};

export function ApprovalCard({ approval, onApprove, onReject, busy = false }: ApprovalCardProps) {
  const { theme } = useAppSettings();
  const isPending = approval.status === "pending";

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <View style={styles.header}>
        <View style={styles.employeeBlock}>
          <View style={[styles.avatar, { backgroundColor: theme.colors.primarySoft }]}>
            <Text style={[styles.avatarText, { color: theme.colors.primary }]}>
              {approval.employeeName
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2)}
            </Text>
          </View>
          <View style={styles.copy}>
            <Text style={[styles.name, { color: theme.colors.text }]}>{approval.employeeName}</Text>
            <Text style={[styles.department, { color: theme.colors.muted }]}>{approval.department}</Text>
          </View>
        </View>
        <StatusBadge status={approval.status} />
      </View>
      <View style={styles.typeRow}>
        <Ionicons name="file-tray-full-outline" size={16} color={theme.colors.primary} />
        <Text style={[styles.type, { color: theme.colors.primary }]}>
          {getRequestTypeLabel(approval.type)} - {approval.submittedAt}
        </Text>
      </View>
      <Text style={[styles.summary, { color: theme.colors.text }]}>{approval.summary}</Text>
      {approval.managerComment ? (
        <Text style={[styles.comment, { color: theme.colors.muted }]}>Comment: {approval.managerComment}</Text>
      ) : null}
      {isPending ? (
        <View style={styles.actions}>
          <PrimaryButton title="Approve" icon="checkmark" onPress={onApprove} loading={busy} style={styles.action} />
          <PrimaryButton
            title="Reject"
            icon="close"
            onPress={onReject}
            variant="danger"
            loading={busy}
            style={styles.action}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14,
    gap: 10
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10
  },
  employeeBlock: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center"
  },
  avatarText: {
    fontSize: 14,
    fontWeight: "900"
  },
  copy: {
    flex: 1,
    gap: 2
  },
  name: {
    fontSize: 16,
    fontWeight: "800"
  },
  department: {
    fontSize: 12,
    fontWeight: "600"
  },
  typeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6
  },
  type: {
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase"
  },
  summary: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "600"
  },
  comment: {
    fontSize: 13,
    lineHeight: 19
  },
  actions: {
    flexDirection: "row",
    gap: 10
  },
  action: {
    flex: 1
  }
});
