import { LinearGradient } from "expo-linear-gradient";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppSettings } from "@/contexts/AppSettingsContext";

type AppShellProps = {
  children: React.ReactNode;
  scroll?: boolean;
  keyboardAware?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  footer?: React.ReactNode;
};

export function AppShell({
  children,
  scroll = true,
  keyboardAware = false,
  contentStyle,
  footer
}: AppShellProps) {
  const { theme } = useAppSettings();
  const Body = scroll ? ScrollView : View;
  const bodyProps = scroll
    ? {
        showsVerticalScrollIndicator: false,
        contentContainerStyle: [styles.content, contentStyle]
      }
    : {
        style: [styles.content, styles.flex, contentStyle]
      };

  const content = (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <Body {...bodyProps}>{children}</Body>
      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </SafeAreaView>
  );

  return (
    <LinearGradient
      colors={[theme.colors.background, theme.colors.backgroundAlt, theme.colors.background]}
      style={styles.container}
    >
      {keyboardAware ? (
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.flex}
        >
          {content}
        </KeyboardAvoidingView>
      ) : (
        content
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  flex: {
    flex: 1
  },
  safeArea: {
    flex: 1
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
    gap: 16
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16
  }
});
