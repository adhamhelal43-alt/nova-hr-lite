import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAppSettings } from "@/contexts/AppSettingsContext";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

type HeaderAction = {
  icon: IconName;
  label: string;
  onPress: () => void;
};

type ScreenHeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actions?: HeaderAction[];
};

export function ScreenHeader({ eyebrow, title, subtitle, actions = [] }: ScreenHeaderProps) {
  const { theme } = useAppSettings();

  return (
    <View style={styles.container}>
      <View style={styles.copy}>
        {eyebrow ? <Text style={[styles.eyebrow, { color: theme.colors.primary }]}>{eyebrow}</Text> : null}
        <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
        {subtitle ? <Text style={[styles.subtitle, { color: theme.colors.muted }]}>{subtitle}</Text> : null}
      </View>
      {actions.length > 0 ? (
        <View style={styles.actions}>
          {actions.map((action) => (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={action.label}
              key={action.label}
              onPress={action.onPress}
              style={({ pressed }) => [
                styles.action,
                {
                  backgroundColor: theme.colors.card,
                  borderColor: theme.colors.border,
                  opacity: pressed ? 0.72 : 1
                }
              ]}
            >
              <Ionicons name={action.icon} size={20} color={theme.colors.text} />
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12
  },
  copy: {
    flex: 1,
    gap: 3
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase"
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: 0
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20
  },
  actions: {
    flexDirection: "row",
    gap: 8
  },
  action: {
    width: 42,
    height: 42,
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: "center",
    justifyContent: "center"
  }
});
