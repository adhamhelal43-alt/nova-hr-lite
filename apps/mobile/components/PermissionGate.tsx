import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useAppSettings } from "@/contexts/AppSettingsContext";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

type PermissionGateProps = {
  icon: IconName;
  title: string;
  message: string;
  granted: boolean;
  onRequest: () => void;
  children?: React.ReactNode;
};

export function PermissionGate({
  icon,
  title,
  message,
  granted,
  onRequest,
  children
}: PermissionGateProps) {
  const { theme } = useAppSettings();

  if (granted) {
    return <>{children}</>;
  }

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <View style={[styles.iconWrap, { backgroundColor: theme.colors.warningSoft }]}>
        <Ionicons name={icon} size={20} color={theme.colors.warning} />
      </View>
      <View style={styles.copy}>
        <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
        <Text style={[styles.message, { color: theme.colors.muted }]}>{message}</Text>
      </View>
      <PrimaryButton title="Allow" icon="shield-checkmark-outline" onPress={onRequest} variant="secondary" />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14,
    gap: 12
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center"
  },
  copy: {
    gap: 4
  },
  title: {
    fontSize: 16,
    fontWeight: "800"
  },
  message: {
    fontSize: 13,
    lineHeight: 19
  }
});
