import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Appearance, I18nManager } from "react-native";
import * as SystemUI from "expo-system-ui";
import { darkTheme, lightTheme, type AppTheme } from "@/constants/theme";
import {
  getBiometricEnabled,
  getStoredLanguage,
  getStoredThemeMode,
  setBiometricEnabled,
  setStoredLanguage,
  setStoredThemeMode
} from "@/lib/authStorage";

type ThemeMode = "light" | "dark";
type Language = "English" | "Arabic";

type AppSettingsContextValue = {
  theme: AppTheme;
  themeMode: ThemeMode;
  language: Language;
  biometricEnabled: boolean;
  setThemeMode: (mode: ThemeMode) => void;
  setLanguagePreference: (language: Language) => void;
  setBiometricPreference: (enabled: boolean) => Promise<void>;
};

const AppSettingsContext = createContext<AppSettingsContextValue | null>(null);

export function AppSettingsProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = Appearance.getColorScheme();
  const [themeMode, setThemeMode] = useState<ThemeMode>(systemScheme === "dark" ? "dark" : "light");
  const [language, setLanguage] = useState<Language>("English");
  const [biometricEnabled, setBiometricEnabledState] = useState(false);

  const theme = themeMode === "dark" ? darkTheme : lightTheme;

  useEffect(() => {
    void getBiometricEnabled().then(setBiometricEnabledState);
    void getStoredThemeMode().then((storedMode) => {
      if (storedMode) {
        setThemeMode(storedMode);
      }
    });
    void getStoredLanguage().then((storedLanguage) => {
      if (storedLanguage) {
        setLanguage(storedLanguage);
        const shouldUseRtl = storedLanguage === "Arabic";
        I18nManager.allowRTL(true);
        if (I18nManager.isRTL !== shouldUseRtl) {
          I18nManager.forceRTL(shouldUseRtl);
        }
      }
    });
  }, []);

  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(theme.colors.background);
  }, [theme.colors.background]);

  const value = useMemo<AppSettingsContextValue>(
    () => ({
      theme,
      themeMode,
      language,
      biometricEnabled,
      setThemeMode: (nextMode: ThemeMode) => {
        setThemeMode(nextMode);
        void setStoredThemeMode(nextMode);
      },
      setLanguagePreference: (nextLanguage: Language) => {
        setLanguage(nextLanguage);
        void setStoredLanguage(nextLanguage);
        const shouldUseRtl = nextLanguage === "Arabic";
        I18nManager.allowRTL(true);
        if (I18nManager.isRTL !== shouldUseRtl) {
          I18nManager.forceRTL(shouldUseRtl);
        }
      },
      setBiometricPreference: async (enabled: boolean) => {
        setBiometricEnabledState(enabled);
        await setBiometricEnabled(enabled);
      }
    }),
    [biometricEnabled, language, theme, themeMode]
  );

  return <AppSettingsContext.Provider value={value}>{children}</AppSettingsContext.Provider>;
}

export function useAppSettings() {
  const context = useContext(AppSettingsContext);
  if (!context) {
    throw new Error("useAppSettings must be used within AppSettingsProvider.");
  }

  return context;
}
