import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { AppShell } from "@/components/AppShell";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useAppSettings } from "@/contexts/AppSettingsContext";
import { getCompanyAnnouncements, markAnnouncementRead } from "@/services/mockApi";
import type { AnnouncementItem } from "@/types/hr";

export default function AnnouncementsScreen() {
  const router = useRouter();
  const { theme } = useAppSettings();
  const [announcements, setAnnouncements] = useState<AnnouncementItem[] | null>(null);

  useEffect(() => {
    void getCompanyAnnouncements().then(setAnnouncements);
  }, []);

  if (!announcements) {
    return (
      <AppShell scroll={false} contentStyle={styles.loading}>
        <ActivityIndicator color={theme.colors.primary} />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <ScreenHeader
        title="Announcements"
        subtitle="Company news with read and unread states."
        actions={[{ icon: "chevron-back", label: "Back", onPress: router.back }]}
      />
      {announcements.map((announcement) => (
        <Pressable
          key={announcement.id}
          onPress={() => void markAnnouncementRead(announcement.id).then(setAnnouncements)}
          style={[
            styles.card,
            {
              backgroundColor: announcement.read ? theme.colors.card : theme.colors.primarySoft,
              borderColor: announcement.read ? theme.colors.border : theme.colors.primary
            }
          ]}
        >
          <View style={styles.top}>
            <Text style={[styles.title, { color: theme.colors.text }]}>{announcement.title}</Text>
            {!announcement.read ? <View style={[styles.dot, { backgroundColor: theme.colors.primary }]} /> : null}
          </View>
          <Text style={[styles.body, { color: theme.colors.muted }]}>{announcement.body}</Text>
          <Text style={[styles.date, { color: theme.colors.primary }]}>{announcement.createdAt}</Text>
        </Pressable>
      ))}
    </AppShell>
  );
}

const styles = StyleSheet.create({
  loading: { alignItems: "center", justifyContent: "center" },
  card: { borderRadius: 8, borderWidth: StyleSheet.hairlineWidth, gap: 8, padding: 14 },
  top: { flexDirection: "row", justifyContent: "space-between", gap: 12 },
  title: { flex: 1, fontSize: 17, fontWeight: "900" },
  body: { fontSize: 13, lineHeight: 19 },
  date: { fontSize: 12, fontWeight: "800" },
  dot: { borderRadius: 99, height: 9, width: 9 }
});
