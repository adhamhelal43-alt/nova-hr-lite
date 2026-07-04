import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { AppShell } from "@/components/AppShell";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useAppSettings } from "@/contexts/AppSettingsContext";

export default function OnboardingScreen() {
  const router = useRouter();
  const { theme } = useAppSettings();

  return (
    <AppShell scroll={false} contentStyle={styles.content}>
      <View style={[styles.logo, { backgroundColor: theme.colors.primary }]}>
        <Text style={styles.logoText}>N</Text>
      </View>
      <Text style={[styles.title, { color: theme.colors.text }]}>NOVA HR Lite</Text>
      <Text style={[styles.subtitle, { color: theme.colors.muted }]}>
        A simpler HR companion for attendance, requests, payslips, announcements, tasks, and profile documents.
      </Text>
      <View style={styles.points}>
        {["Check in with one big button", "Request leave without clutter", "Switch English or Arabic anytime"].map((item) => (
          <View key={item} style={[styles.point, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
            <Text style={[styles.pointText, { color: theme.colors.text }]}>{item}</Text>
          </View>
        ))}
      </View>
      <PrimaryButton title="Get started" icon="arrow-forward" onPress={() => router.replace("/login")} />
    </AppShell>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 18
  },
  logo: {
    width: 76,
    height: 76,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center"
  },
  logoText: {
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "900"
  },
  title: {
    fontSize: 34,
    fontWeight: "900",
    textAlign: "center"
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center"
  },
  points: {
    width: "100%",
    gap: 10
  },
  point: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14
  },
  pointText: {
    fontSize: 15,
    fontWeight: "800"
  }
});
