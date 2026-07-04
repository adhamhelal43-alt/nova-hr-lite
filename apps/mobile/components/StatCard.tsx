import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";
import { useAppSettings } from "@/contexts/AppSettingsContext";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

type StatCardProps = {
  label: string;
  value: string;
  detail?: string;
  icon: IconName;
  tone?: "primary" | "accent" | "info" | "success" | "warning";
};

export function StatCard({ label, value, detail, icon, tone = "primary" }: StatCardProps) {
  const { theme } = useAppSettings();
  const color =
    tone === "accent"
      ? theme.colors.accent
      : tone === "info"
        ? theme.colors.info
        : tone === "success"
          ? theme.colors.success
          : tone === "warning"
            ? theme.colors.warning
            : theme.colors.primary;
  const backgroundColor =
    tone === "accent"
      ? theme.colors.accentSoft
      : tone === "info"
        ? theme.colors.infoSoft
        : tone === "success"
          ? theme.colors.successSoft
          : tone === "warning"
            ? theme.colors.warningSoft
            : theme.colors.primarySoft;

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <View style={[styles.iconWrap, { backgroundColor }]}>
        <Ionicons name={icon} size={18} color={color} />
      </View>
      <Text style={[styles.value, { color: theme.colors.text }]}>{value}</Text>
      <Text style={[styles.label, { color: theme.colors.muted }]}>{label}</Text>
      {detail ? <Text style={[styles.detail, { color }]}>{detail}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 146,
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14,
    gap: 7
  },
  iconWrap: {
    width: 34,
    height: 34,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center"
  },
  value: {
    fontSize: 22,
    fontWeight: "800"
  },
  label: {
    fontSize: 13,
    fontWeight: "600"
  },
  detail: {
    fontSize: 12,
    fontWeight: "700"
  }
});
