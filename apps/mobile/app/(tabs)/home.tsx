import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { AppShell } from "@/components/AppShell";
import { QuickActionCard } from "@/components/QuickActionCard";
import { ScreenHeader } from "@/components/ScreenHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { StatCard } from "@/components/StatCard";
import { StatusBadge } from "@/components/StatusBadge";
import { useAppSettings } from "@/contexts/AppSettingsContext";
import { getDashboard } from "@/services/mockApi";
import type { DashboardSummary } from "@/types/hr";

export default function HomeScreen() {
  const router = useRouter();
  const { theme } = useAppSettings();
  const [dashboard, setDashboard] = useState<DashboardSummary | null>(null);

  useEffect(() => {
    void getDashboard().then(setDashboard);
  }, []);

  if (!dashboard) {
    return (
      <AppShell scroll={false} contentStyle={styles.loading}>
        <ActivityIndicator color={theme.colors.primary} />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <ScreenHeader
        eyebrow="Today"
        title={`Hi, ${dashboard.employee.name.split(" ")[0]}`}
        subtitle={dashboard.employee.role}
        actions={[
          { icon: "notifications-outline", label: "Notifications", onPress: () => router.push("/notifications") },
          { icon: "settings-outline", label: "Settings", onPress: () => router.push("/settings") }
        ]}
      />

      <View style={[styles.statusCard, { backgroundColor: theme.colors.primaryDark }]}>
        <View style={styles.statusCopy}>
          <Text style={styles.statusEyebrow}>Today status</Text>
          <Text style={styles.statusTitle}>{dashboard.todayStatus.label}</Text>
          <Text style={styles.statusDetail}>{dashboard.todayStatus.detail}</Text>
        </View>
        <StatusBadge status={dashboard.todayStatus.status} />
      </View>

      <View style={styles.statsGrid}>
        <StatCard
          icon="time-outline"
          label="Worked today"
          value={`${dashboard.attendanceSummary.workedHours}h`}
          detail={`${dashboard.attendanceSummary.expectedHours}h target`}
          tone="primary"
        />
        <StatCard
          icon="briefcase-outline"
          label="Week progress"
          value={`${dashboard.attendanceSummary.weekProgress}%`}
          detail="On track"
          tone="success"
        />
        <StatCard
          icon="hourglass-outline"
          label="Open requests"
          value={`${dashboard.openRequests}`}
          detail="Pending"
          tone="warning"
        />
        <StatCard
          icon="checkmark-circle-outline"
          label="Approvals"
          value={`${dashboard.pendingApprovals}`}
          detail="Need review"
          tone="accent"
        />
      </View>

      <SectionHeader title="Quick actions" />
      <View style={styles.actionList}>
        <QuickActionCard
          title="Check in or out"
          subtitle="Use location-aware attendance"
          icon="navigate-circle-outline"
          onPress={() => router.push("/(tabs)/attendance")}
        />
        <QuickActionCard
          title="Request leave"
          subtitle="Annual, sick, unpaid"
          icon="add-circle-outline"
          onPress={() => router.push("/leave/new")}
        />
        <QuickActionCard
          title="Payslips"
          subtitle="Salary breakdown and PDF"
          icon="receipt-outline"
          onPress={() => router.push("/payslips")}
        />
        <QuickActionCard
          title="Announcements"
          subtitle="Company news and updates"
          icon="megaphone-outline"
          onPress={() => router.push("/announcements")}
        />
        <QuickActionCard
          title="Tasks"
          subtitle="Assigned work and due dates"
          icon="checkbox-outline"
          onPress={() => router.push("/tasks")}
        />
        <QuickActionCard
          title="Manager approvals"
          subtitle="Review team leave requests"
          icon="checkmark-done-outline"
          onPress={() => router.push("/approvals")}
        />
        <QuickActionCard
          title="Company directory"
          subtitle="Find people by team or name"
          icon="people-outline"
          onPress={() => router.push("/directory")}
        />
        <QuickActionCard
          title="Employee documents"
          subtitle="Upload and view files"
          icon="folder-open-outline"
          onPress={() => router.push("/documents")}
        />
      </View>

      <SectionHeader title="Leave balance" detail="Available days by policy" />
      <View style={styles.leaveGrid}>
        {dashboard.leaveBalances.map((balance) => (
          <View
            key={balance.type}
            style={[styles.leaveCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
          >
            <Text style={[styles.leaveType, { color: theme.colors.text }]}>{balance.type}</Text>
            <Text style={[styles.leaveValue, { color: theme.colors.primary }]}>{balance.available}</Text>
            <Text style={[styles.leaveMeta, { color: theme.colors.muted }]}>Used {balance.used}</Text>
          </View>
        ))}
      </View>

      <SectionHeader title="Announcements" />
      {dashboard.announcements.map((announcement) => (
        <View
          key={announcement.id}
          style={[styles.announcement, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
        >
          <View style={styles.announcementIcon}>
            <Ionicons name="megaphone-outline" size={18} color={theme.colors.primary} />
          </View>
          <View style={styles.announcementCopy}>
            <Text style={[styles.announcementTitle, { color: theme.colors.text }]}>{announcement.title}</Text>
            <Text style={[styles.announcementMessage, { color: theme.colors.muted }]}>
              {announcement.message}
            </Text>
            <Text style={[styles.announcementDate, { color: theme.colors.primary }]}>
              {announcement.publishedAt}
            </Text>
          </View>
        </View>
      ))}
    </AppShell>
  );
}

const styles = StyleSheet.create({
  loading: {
    alignItems: "center",
    justifyContent: "center"
  },
  statusCard: {
    borderRadius: 8,
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12
  },
  statusCopy: {
    flex: 1,
    gap: 4
  },
  statusEyebrow: {
    color: "#38BDF8",
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase"
  },
  statusTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "900"
  },
  statusDetail: {
    color: "#D7E4DE",
    fontSize: 14,
    fontWeight: "600"
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12
  },
  actionList: {
    gap: 10
  },
  leaveGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10
  },
  leaveCard: {
    width: "48%",
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14,
    gap: 4
  },
  leaveType: {
    fontSize: 14,
    fontWeight: "800"
  },
  leaveValue: {
    fontSize: 28,
    fontWeight: "900"
  },
  leaveMeta: {
    fontSize: 12,
    fontWeight: "700"
  },
  announcement: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14,
    flexDirection: "row",
    gap: 12
  },
  announcementIcon: {
    paddingTop: 2
  },
  announcementCopy: {
    flex: 1,
    gap: 4
  },
  announcementTitle: {
    fontSize: 15,
    fontWeight: "800"
  },
  announcementMessage: {
    fontSize: 13,
    lineHeight: 19
  },
  announcementDate: {
    fontSize: 12,
    fontWeight: "800"
  }
});
