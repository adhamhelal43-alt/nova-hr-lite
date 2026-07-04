import Ionicons from "@expo/vector-icons/Ionicons";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type ViewStyle
} from "react-native";
import { useAppSettings } from "@/contexts/AppSettingsContext";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

type PrimaryButtonProps = PressableProps & {
  title: string;
  icon?: IconName;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function PrimaryButton({
  title,
  icon,
  variant = "primary",
  loading = false,
  disabled,
  style,
  ...props
}: PrimaryButtonProps) {
  const { theme } = useAppSettings();
  const isDisabled = disabled || loading;

  const backgroundColor =
    variant === "primary"
      ? theme.colors.primary
      : variant === "danger"
        ? theme.colors.danger
        : variant === "secondary"
          ? theme.colors.primarySoft
          : "transparent";

  const color =
    variant === "primary" || variant === "danger"
      ? theme.colors.card
      : variant === "ghost"
        ? theme.colors.primary
        : theme.colors.primaryDark;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor,
          borderColor: variant === "ghost" ? "transparent" : theme.colors.border,
          opacity: isDisabled ? 0.55 : pressed ? 0.82 : 1
        },
        style
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={color} size="small" />
      ) : (
        <>
          {icon ? <Ionicons name={icon} color={color} size={18} /> : null}
          <Text style={[styles.title, { color }]} numberOfLines={1}>
            {title}
          </Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 16
  },
  title: {
    fontSize: 15,
    fontWeight: "700"
  }
});
