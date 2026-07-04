import * as LocalAuthentication from "expo-local-authentication";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { AppShell } from "@/components/AppShell";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { useAppSettings } from "@/contexts/AppSettingsContext";
import { clearSession } from "@/lib/authStorage";

export default function SettingsScreen() {
  const router = useRouter();
  const {
    theme,
    themeMode,
    language,
    biometricEnabled,
    setThemeMode,
    setLanguagePreference,
    setBiometricPreference
  } = useAppSettings();
  const [busy, setBusy] = useState(false);

  async function toggleBiometrics(enabled: boolean) {
    if (enabled) {
      const supported = await LocalAuthentication.hasHardwareAsync();
      const enrolled = await LocalAuthentication.isEnrolledAsync();
      if (!supported || !enrolled) {
        Alert.alert("Biometric login", "No enrolled biometric method was found on this device.");
        return;
      }
    }

    await setBiometricPreference(enabled);
  }

  async function logout() {
    setBusy(true);
    await clearSession();
    setBusy(false);
    router.replace("/auth/login");
  }

  return (
    <AppShell>
      <ScreenHeader
        title="Settings"
        subtitle="Preferences, language, biometrics, and session controls."
        actions={[{ icon: "chevron-back", label: "Back", onPress: router.back }]}
      />

      <SectionHeader title="Appearance" />
      <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <SettingRow label="Dark mode" detail="Switch between light and dark interface styles.">
          <Switch
            onValueChange={(enabled) => setThemeMode(enabled ? "dark" : "light")}
            thumbColor={themeMode === "dark" ? theme.colors.primary : theme.colors.card}
            trackColor={{ false: theme.colors.border, true: theme.colors.primarySoft }}
            value={themeMode === "dark"}
          />
        </SettingRow>
      </View>

      <SectionHeader title="Language" />
      <View style={styles.segmented}>
        {(["English", "Arabic"] as const).map((item) => {
          const active = language === item;
          return (
            <Pressable
              accessibilityRole="button"
              key={item}
              onPress={() => setLanguagePreference(item)}
              style={[
                styles.segment,
                {
                  backgroundColor: active ? theme.colors.primary : theme.colors.card,
                  borderColor: active ? theme.colors.primary : theme.colors.border
                }
              ]}
            >
              <Text style={[styles.segmentText, { color: active ? theme.colors.card : theme.colors.text }]}>
                {item}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <SectionHeader title="Security" />
      <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <SettingRow label="Biometric login" detail="Use Face ID, Touch ID, or fingerprint after the first sign-in.">
          <Switch
            onValueChange={(enabled) => void toggleBiometrics(enabled)}
            thumbColor={biometricEnabled ? theme.colors.primary : theme.colors.card}
            trackColor={{ false: theme.colors.border, true: theme.colors.primarySoft }}
            value={biometricEnabled}
          />
        </SettingRow>
      </View>

      <PrimaryButton title="Log out" icon="log-out-outline" loading={busy} onPress={logout} variant="danger" />
    </AppShell>
  );
}

function SettingRow({
  label,
  detail,
  children
}: {
  label: string;
  detail: string;
  children: React.ReactNode;
}) {
  const { theme } = useAppSettings();

  return (
    <View style={styles.settingRow}>
      <View style={styles.settingCopy}>
        <Text style={[styles.settingLabel, { color: theme.colors.text }]}>{label}</Text>
        <Text style={[styles.settingDetail, { color: theme.colors.muted }]}>{detail}</Text>
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16
  },
  settingCopy: {
    flex: 1,
    gap: 4
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "800"
  },
  settingDetail: {
    fontSize: 13,
    lineHeight: 18
  },
  segmented: {
    flexDirection: "row",
    gap: 10
  },
  segment: {
    flex: 1,
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center"
  },
  segmentText: {
    fontSize: 14,
    fontWeight: "800"
  }
});
