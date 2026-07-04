import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { AppShell } from "@/components/AppShell";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { useAppSettings } from "@/contexts/AppSettingsContext";
import { getTasks, updateTaskStatus } from "@/services/mockApi";
import type { TaskItem } from "@/types/hr";

export default function TasksScreen() {
  const router = useRouter();
  const { theme } = useAppSettings();
  const [tasks, setTasks] = useState<TaskItem[] | null>(null);

  useEffect(() => {
    void getTasks().then(setTasks);
  }, []);

  async function markDone(taskId: string) {
    await updateTaskStatus(taskId, "done");
    setTasks(await getTasks());
  }

  if (!tasks) {
    return (
      <AppShell scroll={false} contentStyle={styles.loading}>
        <ActivityIndicator color={theme.colors.primary} />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <ScreenHeader
        title="Tasks"
        subtitle="Assigned work, due dates, and progress."
        actions={[{ icon: "chevron-back", label: "Back", onPress: router.back }]}
      />
      {tasks.map((task) => (
        <View key={task.id} style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <View style={styles.top}>
            <Text style={[styles.title, { color: theme.colors.text }]}>{task.title}</Text>
            <StatusBadge status={task.status} />
          </View>
          <Text style={[styles.body, { color: theme.colors.muted }]}>{task.description}</Text>
          <Text style={[styles.meta, { color: theme.colors.primary }]}>
            {task.assignedBy} - due {task.dueDate}
          </Text>
          <PrimaryButton title="Mark done" icon="checkmark-done-outline" onPress={() => void markDone(task.id)} variant="secondary" disabled={task.status === "done"} />
        </View>
      ))}
    </AppShell>
  );
}

const styles = StyleSheet.create({
  loading: { alignItems: "center", justifyContent: "center" },
  card: { borderRadius: 8, borderWidth: StyleSheet.hairlineWidth, gap: 10, padding: 14 },
  top: { flexDirection: "row", justifyContent: "space-between", gap: 12 },
  title: { flex: 1, fontSize: 17, fontWeight: "900" },
  body: { fontSize: 13, lineHeight: 19 },
  meta: { fontSize: 12, fontWeight: "800" }
});
