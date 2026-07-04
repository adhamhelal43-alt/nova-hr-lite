import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";
import { getRequestTypeLabel } from "@/services/mockApi";
import { StatusBadge } from "@/components/StatusBadge";
import { useAppSettings } from "@/contexts/AppSettingsContext";
import type { HRRequest } from "@/types/hr";

export function RequestCard({ request }: { request: HRRequest }) {
  const { theme } = useAppSettings();

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <View style={styles.header}>
        <View style={styles.typeRow}>
          <Ionicons name="document-text-outline" size={18} color={theme.colors.primary} />
          <Text style={[styles.type, { color: theme.colors.primary }]}>
            {getRequestTypeLabel(request.type)}
          </Text>
        </View>
        <StatusBadge status={request.status} />
      </View>
      <Text style={[styles.title, { color: theme.colors.text }]}>{request.title}</Text>
      <Text style={[styles.description, { color: theme.colors.muted }]}>{request.description}</Text>
      <View style={styles.metaRow}>
        <Text style={[styles.meta, { color: theme.colors.muted }]}>{request.createdAt}</Text>
        {request.meta?.days ? (
          <Text style={[styles.meta, { color: theme.colors.muted }]}>{request.meta.days} days</Text>
        ) : null}
        {request.meta?.amount ? (
          <Text style={[styles.meta, { color: theme.colors.muted }]}>${request.meta.amount}</Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14,
    gap: 9
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12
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
  title: {
    fontSize: 17,
    fontWeight: "800"
  },
  description: {
    fontSize: 13,
    lineHeight: 19
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10
  },
  meta: {
    fontSize: 12,
    fontWeight: "700"
  }
});
