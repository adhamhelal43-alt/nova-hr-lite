import type { ExpoConfig } from "expo/config";

const apiUrl = process.env.EXPO_PUBLIC_API_URL ?? "";
const buildProfile = process.env.EAS_BUILD_PROFILE ?? "";
const releaseProfiles = new Set(["preview", "production", "production-ios"]);

if (releaseProfiles.has(buildProfile)) {
  if (!apiUrl) {
    throw new Error("EXPO_PUBLIC_API_URL is required for EAS preview and production builds.");
  }

  if (/localhost|127\.0\.0\.1|0\.0\.0\.0/i.test(apiUrl)) {
    throw new Error("EXPO_PUBLIC_API_URL must point to a deployed backend for EAS preview and production builds.");
  }
}

const config: ExpoConfig = {
  name: "NOVA HR Lite",
  slug: "nova-hr-lite",
  owner: "adhamelsewedy92",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/icon.png",
  scheme: "novahrlite",
  userInterfaceStyle: "automatic",
  backgroundColor: "#F5F7FB",
  primaryColor: "#2563EB",
  platforms: ["ios", "android"],
  assetBundlePatterns: ["**/*"],
  ios: {
    bundleIdentifier: "com.novahrlite.mobile",
    buildNumber: "1",
    deploymentTarget: "16.4",
    supportsTablet: false,
    backgroundColor: "#F5F7FB",
    config: {
      usesNonExemptEncryption: false
    },
    infoPlist: {
      NSCameraUsageDescription: "NOVA HR Lite uses the camera for optional selfie check-ins and document capture.",
      NSFaceIDUsageDescription: "NOVA HR Lite uses Face ID when you enable biometric login.",
      NSLocationWhenInUseUsageDescription: "NOVA HR Lite uses your location while checking in for attendance.",
      NSPhotoLibraryUsageDescription: "NOVA HR Lite lets you attach images to employee documents."
    }
  },
  android: {
    package: "com.novahrlite.mobile",
    versionCode: 1,
    adaptiveIcon: {
      foregroundImage: "./assets/adaptive-icon.png",
      backgroundColor: "#2563EB"
    },
    permissions: [
      "android.permission.ACCESS_COARSE_LOCATION",
      "android.permission.ACCESS_FINE_LOCATION",
      "android.permission.CAMERA",
      "android.permission.POST_NOTIFICATIONS",
      "android.permission.USE_BIOMETRIC"
    ]
  },
  plugins: [
    "expo-router",
    "expo-system-ui",
    [
      "expo-splash-screen",
      {
        image: "./assets/splash-icon.png",
        resizeMode: "contain",
        backgroundColor: "#F5F7FB"
      }
    ],
    [
      "expo-status-bar",
      {
        style: "dark"
      }
    ],
    [
      "expo-secure-store",
      {
        configureAndroidBackup: true,
        faceIDPermission: "Allow NOVA HR Lite to use Face ID for biometric login."
      }
    ],
    [
      "expo-local-authentication",
      {
        faceIDPermission: "Allow NOVA HR Lite to use Face ID for biometric login."
      }
    ],
    [
      "expo-location",
      {
        locationWhenInUsePermission: "Allow NOVA HR Lite to use your location while checking in.",
        isIosBackgroundLocationEnabled: false,
        isAndroidBackgroundLocationEnabled: false
      }
    ],
    [
      "expo-image-picker",
      {
        photosPermission: "Allow NOVA HR Lite to access images for document uploads.",
        cameraPermission: "Allow NOVA HR Lite to use the camera for check-ins and documents.",
        microphonePermission: false
      }
    ],
    "expo-document-picker",
    "expo-notifications",
    [
      "expo-build-properties",
      {
        android: {
          minSdkVersion: 24,
          compileSdkVersion: 36,
          targetSdkVersion: 36,
          buildToolsVersion: "36.0.0"
        },
        ios: {
          deploymentTarget: "16.4"
        }
      }
    ]
  ],
  extra: {
    apiUrl,
    eas: {
      projectId: "5bf343b9-ea96-4b3c-969d-85668c3b8081"
    }
  }
};

export default config;
