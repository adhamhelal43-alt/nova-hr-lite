import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { AppShell } from "@/components/AppShell";
import { EmptyState } from "@/components/EmptyState";
import { FormField } from "@/components/FormField";
import { PermissionGate } from "@/components/PermissionGate";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { useAppSettings } from "@/contexts/AppSettingsContext";
import { getDocuments, uploadDocument } from "@/services/mockApi";
import type { DocumentKind, EmployeeDocument } from "@/types/hr";

export default function DocumentsScreen() {
  const router = useRouter();
  const { theme } = useAppSettings();
  const [documents, setDocuments] = useState<EmployeeDocument[] | null>(null);
  const [title, setTitle] = useState("");
  const [kind, setKind] = useState<DocumentKind>("pdf");
  const [selectedUri, setSelectedUri] = useState<string | undefined>();
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  const [cameraGranted, setCameraGranted] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    setDocuments(await getDocuments());
  }, []);

  useEffect(() => {
    void getDocuments().then(setDocuments);
    void ImagePicker.getCameraPermissionsAsync().then((permission) => setCameraGranted(permission.granted));
  }, []);

  async function requestCamera() {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    setCameraGranted(permission.granted);
  }

  async function pickDocument() {
    const result = await DocumentPicker.getDocumentAsync({
      copyToCacheDirectory: true,
      multiple: false,
      type: ["application/pdf", "image/*"]
    });

    if (!result.canceled) {
      const asset = result.assets[0];
      setSelectedUri(asset.uri);
      setSelectedSize(asset.size ? `${Math.ceil(asset.size / 1024)} KB` : "Selected file");
      setTitle((current) => current || asset.name.replace(/\.[^/.]+$/, ""));
      setKind(asset.mimeType?.startsWith("image") ? "image" : "pdf");
    }
  }

  async function pickImage() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setMessage("Image library permission is needed.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.65
    });

    if (!result.canceled) {
      const asset = result.assets[0];
      setSelectedUri(asset.uri);
      setSelectedSize(asset.fileSize ? `${Math.ceil(asset.fileSize / 1024)} KB` : "Selected image");
      setKind("image");
      setTitle((current) => current || asset.fileName?.replace(/\.[^/.]+$/, "") || "Image document");
    }
  }

  async function captureDocument() {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    setCameraGranted(permission.granted);
    if (!permission.granted) {
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.65,
      allowsEditing: false
    });

    if (!result.canceled) {
      const asset = result.assets[0];
      setSelectedUri(asset.uri);
      setSelectedSize(asset.fileSize ? `${Math.ceil(asset.fileSize / 1024)} KB` : "Camera image");
      setKind("image");
      setTitle((current) => current || "Camera document");
    }
  }

  async function submitDocument() {
    setBusy(true);
    setMessage("");
    try {
      await uploadDocument({
        title,
        kind,
        uri: selectedUri,
        sizeLabel: selectedSize
      });
      setTitle("");
      setSelectedUri(undefined);
      setSelectedSize(undefined);
      setKind("pdf");
      setMessage("Document uploaded.");
      await refresh();
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : "Unable to upload document.");
    } finally {
      setBusy(false);
    }
  }

  if (!documents) {
    return (
      <AppShell scroll={false} contentStyle={styles.loading}>
        <ActivityIndicator color={theme.colors.primary} />
      </AppShell>
    );
  }

  return (
    <AppShell keyboardAware>
      <ScreenHeader
        title="Documents"
        subtitle="Upload PDFs or images for HR review."
        actions={[{ icon: "chevron-back", label: "Back", onPress: router.back }]}
      />

      <SectionHeader title="Upload" />
      <View style={[styles.upload, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <View style={styles.kindRow}>
          {(["pdf", "image", "letter", "id"] as DocumentKind[]).map((item) => {
            const active = item === kind;
            return (
              <Pressable
                accessibilityRole="button"
                key={item}
                onPress={() => setKind(item)}
                style={[
                  styles.kind,
                  {
                    backgroundColor: active ? theme.colors.primarySoft : theme.colors.cardMuted,
                    borderColor: active ? theme.colors.primary : theme.colors.border
                  }
                ]}
              >
                <Text style={[styles.kindText, { color: active ? theme.colors.primary : theme.colors.muted }]}>
                  {item.toUpperCase()}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <FormField label="Document title" onChangeText={setTitle} placeholder="Passport copy" value={title} />
        {selectedUri ? (
          <View style={[styles.preview, { backgroundColor: theme.colors.cardMuted }]}>
            {kind === "image" ? <Image source={{ uri: selectedUri }} style={styles.previewImage} /> : null}
            <View style={styles.previewCopy}>
              <Text style={[styles.previewTitle, { color: theme.colors.text }]}>File selected</Text>
              <Text style={[styles.previewMeta, { color: theme.colors.muted }]}>{selectedSize}</Text>
            </View>
          </View>
        ) : null}
        <View style={styles.uploadActions}>
          <PrimaryButton title="File" icon="document-attach-outline" onPress={pickDocument} variant="secondary" style={styles.uploadAction} />
          <PrimaryButton title="Image" icon="image-outline" onPress={pickImage} variant="secondary" style={styles.uploadAction} />
        </View>
        <PermissionGate
          icon="camera-outline"
          title="Camera capture"
          message="Allow camera access to photograph documents."
          granted={cameraGranted}
          onRequest={requestCamera}
        >
          <PrimaryButton title="Capture with camera" icon="camera-outline" onPress={captureDocument} variant="secondary" />
        </PermissionGate>
        {message ? <Text style={[styles.message, { color: theme.colors.primary }]}>{message}</Text> : null}
        <PrimaryButton title="Upload document" icon="cloud-upload-outline" loading={busy} onPress={submitDocument} />
      </View>

      <SectionHeader title="Employee files" />
      {documents.length ? (
        documents.map((document) => (
          <View key={document.id} style={[styles.document, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
            <View style={[styles.docIcon, { backgroundColor: theme.colors.primarySoft }]}>
              <Text style={[styles.docIconText, { color: theme.colors.primary }]}>{document.kind.toUpperCase()}</Text>
            </View>
            <View style={styles.docCopy}>
              <Text style={[styles.docTitle, { color: theme.colors.text }]}>{document.title}</Text>
              <Text style={[styles.docMeta, { color: theme.colors.muted }]}>
                {document.owner} - {document.uploadedAt} - {document.sizeLabel}
              </Text>
            </View>
          </View>
        ))
      ) : (
        <EmptyState icon="folder-open-outline" title="No documents" message="Upload a document to get started." />
      )}
    </AppShell>
  );
}

const styles = StyleSheet.create({
  loading: {
    alignItems: "center",
    justifyContent: "center"
  },
  upload: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14,
    gap: 14
  },
  kindRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8
  },
  kind: {
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  kindText: {
    fontSize: 12,
    fontWeight: "900"
  },
  preview: {
    minHeight: 66,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 10
  },
  previewImage: {
    width: 48,
    height: 48,
    borderRadius: 8
  },
  previewCopy: {
    flex: 1,
    gap: 2
  },
  previewTitle: {
    fontSize: 15,
    fontWeight: "800"
  },
  previewMeta: {
    fontSize: 12,
    fontWeight: "700"
  },
  uploadActions: {
    flexDirection: "row",
    gap: 10
  },
  uploadAction: {
    flex: 1
  },
  message: {
    fontSize: 13,
    fontWeight: "800"
  },
  document: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  docIcon: {
    width: 48,
    height: 48,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center"
  },
  docIconText: {
    fontSize: 11,
    fontWeight: "900"
  },
  docCopy: {
    flex: 1,
    gap: 3
  },
  docTitle: {
    fontSize: 16,
    fontWeight: "800"
  },
  docMeta: {
    fontSize: 13,
    lineHeight: 18
  }
});
