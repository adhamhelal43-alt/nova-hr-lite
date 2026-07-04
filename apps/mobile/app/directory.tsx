import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { AppShell } from "@/components/AppShell";
import { EmployeeCard } from "@/components/EmployeeCard";
import { EmptyState } from "@/components/EmptyState";
import { FormField } from "@/components/FormField";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useAppSettings } from "@/contexts/AppSettingsContext";
import { getDirectory } from "@/services/mockApi";
import type { Employee } from "@/types/hr";

export default function DirectoryScreen() {
  const router = useRouter();
  const { theme } = useAppSettings();
  const [employees, setEmployees] = useState<Employee[] | null>(null);
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All");

  useEffect(() => {
    void getDirectory().then(setEmployees);
  }, []);

  const departments = useMemo(() => {
    if (!employees) {
      return ["All"];
    }
    return ["All", ...Array.from(new Set(employees.map((employee) => employee.department)))];
  }, [employees]);

  const filteredEmployees = useMemo(() => {
    if (!employees) {
      return [];
    }
    const normalized = query.trim().toLowerCase();
    return employees.filter((employee) => {
      const matchesDepartment = department === "All" || employee.department === department;
      const matchesQuery =
        !normalized ||
        employee.name.toLowerCase().includes(normalized) ||
        employee.role.toLowerCase().includes(normalized) ||
        employee.email.toLowerCase().includes(normalized);
      return matchesDepartment && matchesQuery;
    });
  }, [department, employees, query]);

  if (!employees) {
    return (
      <AppShell scroll={false} contentStyle={styles.loading}>
        <ActivityIndicator color={theme.colors.primary} />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <ScreenHeader
        title="Directory"
        subtitle="Search employees, teams, phone numbers, and email details."
        actions={[{ icon: "chevron-back", label: "Back", onPress: router.back }]}
      />
      <FormField label="Search" onChangeText={setQuery} placeholder="Name, role, or email" value={query} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.departmentRow}>
        {departments.map((item) => {
          const active = department === item;
          return (
            <Pressable
              accessibilityRole="button"
              key={item}
              onPress={() => setDepartment(item)}
              style={[
                styles.department,
                {
                  backgroundColor: active ? theme.colors.primarySoft : theme.colors.card,
                  borderColor: active ? theme.colors.primary : theme.colors.border
                }
              ]}
            >
              <Text style={[styles.departmentText, { color: active ? theme.colors.primary : theme.colors.muted }]}>
                {item}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
      {filteredEmployees.length ? (
        filteredEmployees.map((employee) => <EmployeeCard key={employee.id} employee={employee} />)
      ) : (
        <EmptyState icon="people-outline" title="No employees found" message="Try another team or search term." />
      )}
    </AppShell>
  );
}

const styles = StyleSheet.create({
  loading: {
    alignItems: "center",
    justifyContent: "center"
  },
  departmentRow: {
    gap: 8,
    paddingRight: 4
  },
  department: {
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  departmentText: {
    fontSize: 13,
    fontWeight: "800"
  }
});
