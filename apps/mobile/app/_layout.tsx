import { Redirect, Stack, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AppSettingsProvider, useAppSettings } from "@/contexts/AppSettingsContext";
import { getSession } from "@/lib/authStorage";

function RootStack() {
  const { theme, themeMode } = useAppSettings();
  const segments = useSegments();
  const segmentKey = segments.join("/");
  const [authState, setAuthState] = useState<{ segmentKey: string; authenticated: boolean | null }>({
    segmentKey: "",
    authenticated: null
  });

  useEffect(() => {
    let active = true;
    void getSession().then((session) => {
      if (active) {
        setAuthState({ segmentKey, authenticated: Boolean(session) });
      }
    });

    return () => {
      active = false;
    };
  }, [segmentKey]);

  const authenticated = authState.segmentKey === segmentKey ? authState.authenticated : null;
  const firstSegment = segments[0];
  const isPublicRoute =
    !firstSegment ||
    firstSegment === "index" ||
    firstSegment === "onboarding" ||
    firstSegment === "login" ||
    firstSegment === "forgot-password" ||
    firstSegment === "auth";

  if (authenticated === null) {
    return (
      <View style={[styles.loading, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator color={theme.colors.primary} />
      </View>
    );
  }

  if (!authenticated && !isPublicRoute) {
    return <Redirect href="/auth/login" />;
  }

  if (authenticated && (firstSegment === "auth" || firstSegment === "login" || firstSegment === "onboarding")) {
    return <Redirect href="/(tabs)/home" />;
  }

  return (
    <>
      <StatusBar style={themeMode === "dark" ? "light" : "dark"} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: theme.colors.background
          }
        }}
      />
    </>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AppSettingsProvider>
        <RootStack />
      </AppSettingsProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
  }
});
