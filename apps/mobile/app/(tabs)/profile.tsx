import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { AppShell } from "@/components/AppShell";
import { QuickActionCard } from "@/components/QuickActionCard";
import { ScreenHeader } from "@/components/ScreenHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { useAppSettings } from "@/contexts/AppSettingsContext";
import { getProfile } from "@/services/mockApi";
import type { Employee } from "@/types/hr";

export default function ProfileScreen() {
  const router = useRouter();
  const { theme } = useAppSettings();
  const [profile, setProfile] = useState<Employee | null>(null);

  useEffect(() => {
    void getProfile().then(setProfile);
  }, []);

  if (!profile) {
    return (
      <AppShell scroll={false} contentStyle={styles.loading}>
        <ActivityIndicator color={theme.colors.primary} />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <ScreenHeader
        title="Profile"
        subtitle="Personal details, job info, emergency contact, and documents."
        actions={[{ icon: "settings-outline", label: "Settings", onPress: () => router.push("/settings") }]}
      />

      <View style={[styles.hero, { backgroundColor: theme.colors.primaryDark }]}>
        <View style={[styles.avatar, { backgroundColor: profile.avatarColor }]}>
          <Text style={styles.avatarText}>
            {profile.name
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)}
          </Text>
        </View>
        <View style={styles.heroCopy}>
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.role}>{profile.role}</Text>
          <Text style={styles.location}>{profile.location}</Text>
        </View>
      </View>

      <SectionHeader title="Job details" />
      <View style={[styles.detailCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <Detail icon="business-outline" label="Department" value={profile.department} />
        <Detail icon="person-circle-outline" label="Manager" value={profile.manager} />
        <Detail icon="mail-outline" label="Email" value={profile.email} />
        <Detail icon="call-outline" label="Phone" value={profile.phone} />
      </View>

      <SectionHeader title="Emergency contact" />
      <View style={[styles.detailCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <Detail icon="heart-outline" label="Name" value={profile.emergencyContact.name} />
        <Detail icon="people-outline" label="Relation" value={profile.emergencyContact.relation} />
        <Detail icon="call-outline" label="Phone" value={profile.emergencyContact.phone} />
      </View>

      <SectionHeader title="More" />
      <View style={styles.actions}>
        <QuickActionCard
          title="Company directory"
          subtitle="Search people and teams"
          icon="people-outline"
          onPress={() => router.push("/directory")}
        />
        <QuickActionCard
          title="Documents"
          subtitle="Upload and view employee files"
          icon="folder-open-outline"
          onPress={() => router.push("/documents")}
        />
        <QuickActionCard
          title="Payslips"
          subtitle="Monthly salary breakdown"
          icon="receipt-outline"
          onPress={() => router.push("/payslips")}
        />
        <QuickActionCard
          title="Tasks"
          subtitle="Assigned work and due dates"
          icon="checkbox-outline"
          onPress={() => router.push("/tasks")}
        />
        <QuickActionCard
          title="Notifications"
          subtitle="Review read and unread updates"
          icon="notifications-outline"
          onPress={() => router.push("/notifications")}
        />
      </View>
    </AppShell>
  );
}

function Detail({ icon, label, value }: { icon: React.ComponentProps<typeof Ionicons>["name"]; label: string; value: string }) {
  const { theme } = useAppSettings();

  return (
    <View style={styles.detailRow}>
      <Ionicons name={icon} size={18} color={theme.colors.primary} />
      <View style={styles.detailCopy}>
        <Text style={[styles.detailLabel, { color: theme.colors.muted }]}>{label}</Text>
        <Text style={[styles.detailValue, { color: theme.colors.text }]}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  loading: {
    alignItems: "center",
    justifyContent: "center"
  },
  hero: {
    borderRadius: 8,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 14
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center"
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "900"
  },
  heroCopy: {
    flex: 1,
    gap: 4
  },
  name: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "900"
  },
  role: {
    color: "#D7E4DE",
    fontSize: 14,
    fontWeight: "700"
  },
  location: {
    color: "#38BDF8",
    fontSize: 13,
    fontWeight: "800"
  },
  detailCard: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14,
    gap: 12
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },
  detailCopy: {
    flex: 1,
    gap: 2
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase"
  },
  detailValue: {
    fontSize: 15,
    fontWeight: "700"
  },
  actions: {
    gap: 10
  }
});
