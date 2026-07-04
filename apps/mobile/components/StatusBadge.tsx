import { StyleSheet, Text, View } from "react-native";
import { useAppSettings } from "@/contexts/AppSettingsContext";
type StatusBadgeProps = {
  status: string;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const { theme } = useAppSettings();
  const tone =
    status === "approved" || status === "complete" || status === "checked_out"
      ? "success"
      : status === "rejected" || status === "missed"
        ? "danger"
        : status === "pending" || status === "active" || status === "checked_in"
          ? "warning"
          : "info";

  const label = status
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

  const backgroundColor =
    tone === "success"
      ? theme.colors.successSoft
      : tone === "danger"
        ? theme.colors.dangerSoft
        : tone === "warning"
          ? theme.colors.warningSoft
          : theme.colors.infoSoft;
  const color =
    tone === "success"
      ? theme.colors.success
      : tone === "danger"
        ? theme.colors.danger
        : tone === "warning"
          ? theme.colors.warning
          : theme.colors.info;

  return (
    <View style={[styles.badge, { backgroundColor }]}>
      <Text style={[styles.text, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  text: {
    fontSize: 12,
    fontWeight: "800"
  }
});
