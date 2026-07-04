import { StyleSheet, Text, View } from "react-native";
import { useAppSettings } from "@/contexts/AppSettingsContext";

export function SectionHeader({ title, detail }: { title: string; detail?: string }) {
  const { theme } = useAppSettings();

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
      {detail ? <Text style={[styles.detail, { color: theme.colors.muted }]}>{detail}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 3
  },
  title: {
    fontSize: 18,
    fontWeight: "800"
  },
  detail: {
    fontSize: 13,
    lineHeight: 18
  }
});
