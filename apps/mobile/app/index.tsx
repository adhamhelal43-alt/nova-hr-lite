import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { getSession } from "@/lib/authStorage";
import { useAppSettings } from "@/contexts/AppSettingsContext";

export default function IndexScreen() {
  const { theme } = useAppSettings();
  const [target, setTarget] = useState<"/(tabs)/home" | "/onboarding" | null>(null);

  useEffect(() => {
    void getSession().then((session) => {
      setTarget(session ? "/(tabs)/home" : "/onboarding");
    });
  }, []);

  if (target) {
    return <Redirect href={target} />;
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ActivityIndicator color={theme.colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
  }
});
