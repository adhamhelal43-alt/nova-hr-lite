import Ionicons from "@expo/vector-icons/Ionicons";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { useAppSettings } from "@/contexts/AppSettingsContext";
import type { Employee } from "@/types/hr";

export function EmployeeCard({ employee }: { employee: Employee }) {
  const { theme } = useAppSettings();

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <View style={[styles.avatar, { backgroundColor: employee.avatarColor }]}>
        <Text style={styles.avatarText}>
          {employee.name
            .split(" ")
            .map((part) => part[0])
            .join("")
            .slice(0, 2)}
        </Text>
      </View>
      <View style={styles.copy}>
        <Text style={[styles.name, { color: theme.colors.text }]}>{employee.name}</Text>
        <Text style={[styles.role, { color: theme.colors.muted }]}>{employee.role}</Text>
        <Text style={[styles.department, { color: theme.colors.primary }]}>{employee.department}</Text>
      </View>
      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Email ${employee.name}`}
          onPress={() => void Linking.openURL(`mailto:${employee.email}`)}
          style={[styles.action, { backgroundColor: theme.colors.primarySoft }]}
        >
          <Ionicons name="mail-outline" size={18} color={theme.colors.primary} />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Call ${employee.name}`}
          onPress={() => void Linking.openURL(`tel:${employee.phone}`)}
          style={[styles.action, { backgroundColor: theme.colors.accentSoft }]}
        >
          <Ionicons name="call-outline" size={18} color={theme.colors.warning} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 86,
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center"
  },
  avatarText: {
    color: "#FFFFFF",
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
  role: {
    fontSize: 13,
    fontWeight: "600"
  },
  department: {
    fontSize: 12,
    fontWeight: "800"
  },
  actions: {
    flexDirection: "row",
    gap: 8
  },
  action: {
    width: 38,
    height: 38,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center"
  }
});
