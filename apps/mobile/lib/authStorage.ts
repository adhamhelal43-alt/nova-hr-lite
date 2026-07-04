import * as SecureStore from "expo-secure-store";
import type { Employee, LoginResult } from "@/types/hr";

const TOKEN_KEY = "nova_hr_token";
const EMPLOYEE_KEY = "nova_hr_employee";
const BIOMETRIC_KEY = "nova_hr_biometric_enabled";
const LANGUAGE_KEY = "nova_hr_language";
const THEME_MODE_KEY = "nova_hr_theme_mode";

type StoredSession = {
  token: string;
  employee: Employee;
};

const memoryFallback = new Map<string, string>();

async function setValue(key: string, value: string) {
  const available = await SecureStore.isAvailableAsync();
  if (available) {
    await SecureStore.setItemAsync(key, value, {
      keychainAccessible: SecureStore.WHEN_UNLOCKED
    });
    return;
  }

  memoryFallback.set(key, value);
}

async function getValue(key: string) {
  const available = await SecureStore.isAvailableAsync();
  if (available) {
    return SecureStore.getItemAsync(key);
  }

  return memoryFallback.get(key) ?? null;
}

async function deleteValue(key: string) {
  const available = await SecureStore.isAvailableAsync();
  if (available) {
    await SecureStore.deleteItemAsync(key);
    return;
  }

  memoryFallback.delete(key);
}

export async function saveSession(result: LoginResult) {
  await setValue(TOKEN_KEY, result.token);
  await setValue(EMPLOYEE_KEY, JSON.stringify(result.employee));
}

export async function getSession(): Promise<StoredSession | null> {
  const token = await getValue(TOKEN_KEY);
  const employeeJson = await getValue(EMPLOYEE_KEY);

  if (!token || !employeeJson) {
    return null;
  }

  try {
    return {
      token,
      employee: JSON.parse(employeeJson) as Employee
    };
  } catch {
    await clearSession();
    return null;
  }
}

export async function clearSession() {
  await deleteValue(TOKEN_KEY);
  await deleteValue(EMPLOYEE_KEY);
}

export async function setBiometricEnabled(enabled: boolean) {
  await setValue(BIOMETRIC_KEY, enabled ? "true" : "false");
}

export async function getBiometricEnabled() {
  return (await getValue(BIOMETRIC_KEY)) === "true";
}

export async function setStoredLanguage(language: "English" | "Arabic") {
  await setValue(LANGUAGE_KEY, language);
}

export async function getStoredLanguage() {
  const language = await getValue(LANGUAGE_KEY);
  return language === "Arabic" || language === "English" ? language : null;
}

export async function setStoredThemeMode(mode: "light" | "dark") {
  await setValue(THEME_MODE_KEY, mode);
}

export async function getStoredThemeMode() {
  const mode = await getValue(THEME_MODE_KEY);
  return mode === "light" || mode === "dark" ? mode : null;
}
