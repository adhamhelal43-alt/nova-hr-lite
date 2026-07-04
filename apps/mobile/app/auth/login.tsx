import * as LocalAuthentication from "expo-local-authentication";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Image, StyleSheet, Text, View } from "react-native";
import { AppShell } from "@/components/AppShell";
import { FormField } from "@/components/FormField";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useAppSettings } from "@/contexts/AppSettingsContext";
import { getSession, saveSession } from "@/lib/authStorage";
import { login } from "@/services/mockApi";

export default function LoginScreen() {
  const router = useRouter();
  const { theme, biometricEnabled } = useAppSettings();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setError("");
    setLoading(true);
    try {
      const result = await login(email, password);
      await saveSession(result);
      router.replace("/(tabs)/home");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  async function handleBiometricLogin() {
    setError("");
    const session = await getSession();
    if (!session) {
      Alert.alert("Biometric login", "Sign in once before using biometrics.");
      return;
    }

    const supported = await LocalAuthentication.hasHardwareAsync();
    const enrolled = await LocalAuthentication.isEnrolledAsync();
    if (!supported || !enrolled) {
      Alert.alert("Biometric login", "No enrolled biometric method was found on this device.");
      return;
    }

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Unlock NOVA HR Lite",
      cancelLabel: "Use password"
    });

    if (result.success) {
      router.replace("/(tabs)/home");
    }
  }

  return (
    <AppShell keyboardAware contentStyle={styles.content}>
      <View style={styles.brand}>
        <View style={[styles.logo, { backgroundColor: theme.colors.primary }]}>
          <Text style={styles.logoText}>N</Text>
        </View>
        <View style={styles.brandCopy}>
          <Text style={[styles.appName, { color: theme.colors.text }]}>NOVA HR Lite</Text>
          <Text style={[styles.tagline, { color: theme.colors.muted }]}>HR made lighter</Text>
        </View>
      </View>

      <View style={styles.hero}>
        <Image
          accessibilityIgnoresInvertColors
          source={require("../../assets/login-hero.png")}
          style={styles.heroImage}
        />
        <View style={[styles.heroOverlay, { backgroundColor: theme.dark ? "rgba(15,23,20,0.72)" : "rgba(255,255,255,0.72)" }]}>
          <Text style={[styles.heroTitle, { color: theme.colors.text }]}>Welcome back</Text>
          <Text style={[styles.heroText, { color: theme.colors.muted }]}>
            Track attendance, requests, approvals, and employee documents from one clean mobile workspace.
          </Text>
        </View>
      </View>

      <View style={styles.form}>
        <FormField
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          label="Email"
          onChangeText={setEmail}
          placeholder="name@company.com"
          value={email}
        />
        <FormField
          autoComplete="password"
          label="Password"
          onChangeText={setPassword}
          placeholder="Enter password"
          secureTextEntry
          value={password}
        />
        {error ? <Text style={[styles.error, { color: theme.colors.danger }]}>{error}</Text> : null}
        <PrimaryButton title="Sign in" icon="log-in-outline" loading={loading} onPress={handleLogin} />
        <PrimaryButton
          disabled={!biometricEnabled}
          title="Use biometrics"
          icon="finger-print-outline"
          onPress={handleBiometricLogin}
          variant="secondary"
        />
        <Link href="/forgot-password" style={[styles.link, { color: theme.colors.primary }]}>
          Forgot password?
        </Link>
      </View>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: "center",
    minHeight: "100%"
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  logo: {
    width: 52,
    height: 52,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center"
  },
  logoText: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "900"
  },
  brandCopy: {
    gap: 2
  },
  appName: {
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: 0
  },
  tagline: {
    fontSize: 14,
    fontWeight: "600"
  },
  hero: {
    height: 188,
    borderRadius: 8,
    overflow: "hidden"
  },
  heroImage: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: "100%",
    height: "100%"
  },
  heroOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 16,
    gap: 6
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: "900"
  },
  heroText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "600"
  },
  form: {
    gap: 14
  },
  error: {
    fontSize: 13,
    fontWeight: "700"
  },
  link: {
    textAlign: "center",
    fontSize: 14,
    fontWeight: "800"
  }
});
