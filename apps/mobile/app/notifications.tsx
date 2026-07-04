import * as Notifications from "expo-notifications";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { AppShell } from "@/components/AppShell";
import { EmptyState } from "@/components/EmptyState";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { useAppSettings } from "@/contexts/AppSettingsContext";
import {
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead
} from "@/services/mockApi";
import type { NotificationItem } from "@/types/hr";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: true
  })
});

export default function NotificationsScreen() {
  const router = useRouter();
  const { theme } = useAppSettings();
  const [items, setItems] = useState<NotificationItem[] | null>(null);
  const [permissionStatus, setPermissionStatus] = useState<string>("unknown");
  const [filter, setFilter] = useState<"all" | "unread">("all");

  useEffect(() => {
    void getNotifications().then(setItems);
    void Notifications.getPermissionsAsync().then((permission) => setPermissionStatus(permission.status));
  }, []);

  async function requestPermission() {
    const permission = await Notifications.requestPermissionsAsync();
    setPermissionStatus(permission.status);
    if (permission.granted) {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "NOVA HR Lite notifications enabled",
          body: "You will receive HR updates here."
        },
        trigger: null
      });
    }
  }

  async function markRead(id: string) {
    setItems(await markNotificationRead(id));
  }

  async function markAllRead() {
    setItems(await markAllNotificationsRead());
  }

  if (!items) {
    return (
      <AppShell scroll={false} contentStyle={styles.loading}>
        <ActivityIndicator color={theme.colors.primary} />
      </AppShell>
    );
  }

  const visibleItems = filter === "all" ? items : items.filter((item) => !item.read);
  const unreadCount = items.filter((item) => !item.read).length;

  return (
    <AppShell>
      <ScreenHeader
        title="Notifications"
        subtitle={`${unreadCount} unread HR updates`}
        actions={[{ icon: "chevron-back", label: "Back", onPress: router.back }]}
      />

      <View style={[styles.permission, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <View style={styles.permissionCopy}>
          <Text style={[styles.permissionTitle, { color: theme.colors.text }]}>Push notifications</Text>
          <Text style={[styles.permissionText, { color: theme.colors.muted }]}>Status: {permissionStatus}</Text>
        </View>
        <PrimaryButton title="Enable" icon="notifications-outline" onPress={requestPermission} variant="secondary" />
      </View>

      <View style={styles.toolbar}>
        <View style={styles.filters}>
          {(["all", "unread"] as const).map((item) => {
            const active = filter === item;
            return (
              <Pressable
                accessibilityRole="button"
                key={item}
                onPress={() => setFilter(item)}
                style={[
                  styles.filter,
                  {
                    backgroundColor: active ? theme.colors.primarySoft : theme.colors.card,
                    borderColor: active ? theme.colors.primary : theme.colors.border
                  }
                ]}
              >
                <Text style={[styles.filterText, { color: active ? theme.colors.primary : theme.colors.muted }]}>
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <PrimaryButton title="Clear" icon="checkmark-done-outline" onPress={markAllRead} variant="ghost" />
      </View>

      <SectionHeader title="Inbox" />
      {visibleItems.length ? (
        visibleItems.map((item) => (
          <Pressable
            accessibilityRole="button"
            key={item.id}
            onPress={() => void markRead(item.id)}
            style={[
              styles.item,
              {
                backgroundColor: item.read ? theme.colors.card : theme.colors.primarySoft,
                borderColor: item.read ? theme.colors.border : theme.colors.primary
              }
            ]}
          >
            <View style={styles.itemTop}>
              <Text style={[styles.itemTitle, { color: theme.colors.text }]}>{item.title}</Text>
              {!item.read ? <View style={[styles.dot, { backgroundColor: theme.colors.primary }]} /> : null}
            </View>
            <Text style={[styles.itemMessage, { color: theme.colors.muted }]}>{item.message}</Text>
            <Text style={[styles.itemMeta, { color: theme.colors.primary }]}>{item.createdAt}</Text>
          </Pressable>
        ))
      ) : (
        <EmptyState icon="notifications-off-outline" title="No notifications" message="There is nothing in this view." />
      )}
    </AppShell>
  );
}

const styles = StyleSheet.create({
  loading: {
    alignItems: "center",
    justifyContent: "center"
  },
  permission: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  permissionCopy: {
    flex: 1,
    gap: 3
  },
  permissionTitle: {
    fontSize: 16,
    fontWeight: "800"
  },
  permissionText: {
    fontSize: 13,
    fontWeight: "700"
  },
  toolbar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10
  },
  filters: {
    flexDirection: "row",
    gap: 8
  },
  filter: {
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  filterText: {
    fontSize: 13,
    fontWeight: "800"
  },
  item: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14,
    gap: 7
  },
  itemTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 999
  },
  itemTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: "800"
  },
  itemMessage: {
    fontSize: 13,
    lineHeight: 19
  },
  itemMeta: {
    fontSize: 12,
    fontWeight: "800"
  }
});
