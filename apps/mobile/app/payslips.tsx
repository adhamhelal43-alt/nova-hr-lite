import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { AppShell } from "@/components/AppShell";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useAppSettings } from "@/contexts/AppSettingsContext";
import { getPayslips } from "@/services/mockApi";
import type { PayslipItem } from "@/types/hr";

export default function PayslipsScreen() {
  const router = useRouter();
  const { theme } = useAppSettings();
  const [payslips, setPayslips] = useState<PayslipItem[] | null>(null);

  useEffect(() => {
    void getPayslips().then(setPayslips);
  }, []);

  if (!payslips) {
    return (
      <AppShell scroll={false} contentStyle={styles.loading}>
        <ActivityIndicator color={theme.colors.primary} />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <ScreenHeader
        title="Payslips"
        subtitle="Monthly salary breakdown and PDF download status."
        actions={[{ icon: "chevron-back", label: "Back", onPress: router.back }]}
      />
      {payslips.map((payslip) => (
        <View key={payslip.id} style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.title, { color: theme.colors.text }]}>{payslip.month}</Text>
          <View style={styles.row}>
            <Text style={[styles.label, { color: theme.colors.muted }]}>Gross</Text>
            <Text style={[styles.value, { color: theme.colors.text }]}>${payslip.grossSalary}</Text>
          </View>
          <View style={styles.row}>
            <Text style={[styles.label, { color: theme.colors.muted }]}>Deductions</Text>
            <Text style={[styles.value, { color: theme.colors.text }]}>${payslip.deductions}</Text>
          </View>
          <View style={styles.row}>
            <Text style={[styles.label, { color: theme.colors.muted }]}>Net</Text>
            <Text style={[styles.value, { color: theme.colors.primary }]}>${payslip.netSalary}</Text>
          </View>
          <PrimaryButton title="Download PDF" icon="download-outline" onPress={() => undefined} variant="secondary" />
        </View>
      ))}
    </AppShell>
  );
}

const styles = StyleSheet.create({
  loading: { alignItems: "center", justifyContent: "center" },
  card: { borderRadius: 8, borderWidth: StyleSheet.hairlineWidth, gap: 10, padding: 14 },
  title: { fontSize: 18, fontWeight: "900" },
  row: { flexDirection: "row", justifyContent: "space-between" },
  label: { fontSize: 13, fontWeight: "700" },
  value: { fontSize: 15, fontWeight: "900" }
});
