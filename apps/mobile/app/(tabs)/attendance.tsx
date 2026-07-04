import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";
import { AppShell } from "@/components/AppShell";
import { PermissionGate } from "@/components/PermissionGate";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { useAppSettings } from "@/contexts/AppSettingsContext";
import { checkIn, checkOut, getAttendance } from "@/services/mockApi";
import type { AttendanceState } from "@/types/hr";

export default function AttendanceScreen() {
  const { theme } = useAppSettings();
  const [state, setState] = useState<AttendanceState | null>(null);
  const [locationGranted, setLocationGranted] = useState(false);
  const [cameraGranted, setCameraGranted] = useState(false);
  const [selfieUri, setSelfieUri] = useState<string | undefined>();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void getAttendance().then(setState);
    void Location.getForegroundPermissionsAsync().then((permission) => setLocationGranted(permission.granted));
    void ImagePicker.getCameraPermissionsAsync().then((permission) => setCameraGranted(permission.granted));
  }, []);

  async function requestLocation() {
    const permission = await Location.requestForegroundPermissionsAsync();
    setLocationGranted(permission.granted);
  }

  async function requestCamera() {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    setCameraGranted(permission.granted);
  }

  async function captureSelfie() {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    setCameraGranted(permission.granted);
    if (!permission.granted) {
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: false,
      cameraType: ImagePicker.CameraType.front,
      quality: 0.45
    });

    if (!result.canceled) {
      setSelfieUri(result.assets[0]?.uri);
    }
  }

  async function handleCheckIn() {
    setBusy(true);
    setMessage("");
    try {
      let locationLabel = "Office verified";
      if (locationGranted) {
        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced
        });
        locationLabel = `${location.coords.latitude.toFixed(3)}, ${location.coords.longitude.toFixed(3)}`;
      }

      setState(await checkIn(locationLabel, selfieUri));
      setMessage("Check-in saved.");
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : "Unable to check in.");
    } finally {
      setBusy(false);
    }
  }

  async function handleCheckOut() {
    setBusy(true);
    setMessage("");
    try {
      setState(await checkOut());
      setMessage("Check-out saved.");
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : "Unable to check out.");
    } finally {
      setBusy(false);
    }
  }

  if (!state) {
    return (
      <AppShell scroll={false} contentStyle={styles.loading}>
        <ActivityIndicator color={theme.colors.primary} />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <ScreenHeader title="Attendance" subtitle="Fast check-in with location and optional selfie proof." />

      <View style={[styles.current, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <View style={styles.currentHeader}>
          <View>
            <Text style={[styles.currentLabel, { color: theme.colors.muted }]}>Current shift</Text>
            <Text style={[styles.currentTitle, { color: theme.colors.text }]}>
              {state.currentRecord?.date ?? "Today"}
            </Text>
          </View>
          <StatusBadge status={state.todayStatus} />
        </View>
        <View style={styles.timeRow}>
          <View>
            <Text style={[styles.timeValue, { color: theme.colors.primary }]}>
              {state.currentRecord?.checkIn ?? "--:--"}
            </Text>
            <Text style={[styles.timeLabel, { color: theme.colors.muted }]}>Check in</Text>
          </View>
          <View>
            <Text style={[styles.timeValue, { color: theme.colors.primary }]}>
              {state.currentRecord?.checkOut ?? "--:--"}
            </Text>
            <Text style={[styles.timeLabel, { color: theme.colors.muted }]}>Check out</Text>
          </View>
          <View>
            <Text style={[styles.timeValue, { color: theme.colors.primary }]}>
              {state.currentRecord?.hours ? `${state.currentRecord.hours}h` : "0h"}
            </Text>
            <Text style={[styles.timeLabel, { color: theme.colors.muted }]}>Hours</Text>
          </View>
        </View>
        {message ? <Text style={[styles.message, { color: theme.colors.primary }]}>{message}</Text> : null}
      </View>

      <PermissionGate
        icon="location-outline"
        title="Location attendance"
        message="Allow location while using the app to attach a verified site to check-ins."
        granted={locationGranted}
        onRequest={requestLocation}
      />

      <PermissionGate
        icon="camera-outline"
        title="Selfie check-in"
        message="Allow camera access when you want to attach a selfie to today's check-in."
        granted={cameraGranted}
        onRequest={requestCamera}
      >
        <View style={[styles.selfieCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          {selfieUri ? <Image source={{ uri: selfieUri }} style={styles.selfie} /> : null}
          <View style={styles.selfieCopy}>
            <Text style={[styles.selfieTitle, { color: theme.colors.text }]}>
              {selfieUri ? "Selfie attached" : "Optional selfie"}
            </Text>
            <Text style={[styles.selfieText, { color: theme.colors.muted }]}>
              Add a selfie when your attendance policy requires it.
            </Text>
          </View>
          <PrimaryButton title="Capture" icon="camera-outline" onPress={captureSelfie} variant="secondary" />
        </View>
      </PermissionGate>

      <View style={styles.actions}>
        <PrimaryButton
          title="Check in"
          icon="log-in-outline"
          loading={busy}
          disabled={state.todayStatus === "checked_in"}
          onPress={handleCheckIn}
          style={styles.action}
        />
        <PrimaryButton
          title="Check out"
          icon="log-out-outline"
          loading={busy}
          disabled={state.todayStatus !== "checked_in"}
          onPress={handleCheckOut}
          variant="secondary"
          style={styles.action}
        />
      </View>

      <SectionHeader title="History" />
      {state.history.map((record) => (
        <View key={record.id} style={[styles.record, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <View style={styles.recordTop}>
            <Text style={[styles.recordDate, { color: theme.colors.text }]}>{record.date}</Text>
            <StatusBadge status={record.status} />
          </View>
          <Text style={[styles.recordMeta, { color: theme.colors.muted }]}>
            {record.checkIn ?? "--:--"} to {record.checkOut ?? "--:--"} - {record.hours}h - {record.locationLabel}
          </Text>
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
  current: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
    gap: 16
  },
  currentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12
  },
  currentLabel: {
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase"
  },
  currentTitle: {
    fontSize: 22,
    fontWeight: "900"
  },
  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12
  },
  timeValue: {
    fontSize: 22,
    fontWeight: "900"
  },
  timeLabel: {
    fontSize: 12,
    fontWeight: "700"
  },
  message: {
    fontSize: 13,
    fontWeight: "800"
  },
  selfieCard: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  selfie: {
    width: 52,
    height: 52,
    borderRadius: 8
  },
  selfieCopy: {
    flex: 1,
    gap: 3
  },
  selfieTitle: {
    fontSize: 15,
    fontWeight: "800"
  },
  selfieText: {
    fontSize: 12,
    lineHeight: 17
  },
  actions: {
    flexDirection: "row",
    gap: 10
  },
  action: {
    flex: 1
  },
  record: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14,
    gap: 8
  },
  recordTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12
  },
  recordDate: {
    fontSize: 16,
    fontWeight: "800"
  },
  recordMeta: {
    fontSize: 13,
    lineHeight: 18
  }
});
