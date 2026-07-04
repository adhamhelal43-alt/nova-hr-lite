import Constants from "expo-constants";

function normalizeApiUrl(value: unknown) {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().replace(/\/$/, "");
}

export function getApiBaseUrl() {
  const envUrl = normalizeApiUrl(process.env.EXPO_PUBLIC_API_URL);
  const configUrl = normalizeApiUrl(Constants.expoConfig?.extra?.apiUrl);
  return envUrl || configUrl;
}

export function assertProductionApiUrl() {
  const url = getApiBaseUrl();
  if (!url) {
    throw new Error("EXPO_PUBLIC_API_URL must be configured for production mobile builds.");
  }

  if (/localhost|127\.0\.0\.1|0\.0\.0\.0/i.test(url)) {
    throw new Error("EXPO_PUBLIC_API_URL must not point to a local address for production mobile builds.");
  }

  return url;
}
