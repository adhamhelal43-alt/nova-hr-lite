import type { Language } from "../types/hr";

export const languageLabels: Record<Language, string> = {
  en: "English",
  ar: "\u0627\u0644\u0639\u0631\u0628\u064a\u0629"
};

export const languageDirections: Record<Language, "ltr" | "rtl"> = {
  en: "ltr",
  ar: "rtl"
};

export const translations = {
  en: {
    appName: "NOVA HR Lite",
    home: "Home",
    requests: "Requests",
    attendance: "Attendance",
    profile: "Profile",
    checkIn: "Check in",
    checkOut: "Check out",
    pending: "Pending",
    approved: "Approved",
    rejected: "Rejected",
    settings: "Settings"
  },
  ar: {
    appName: "\u0646\u0648\u0641\u0627 HR \u0644\u0627\u064a\u062a",
    home: "\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629",
    requests: "\u0627\u0644\u0637\u0644\u0628\u0627\u062a",
    attendance: "\u0627\u0644\u062d\u0636\u0648\u0631",
    profile: "\u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062e\u0635\u064a",
    checkIn: "\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062d\u0636\u0648\u0631",
    checkOut: "\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u0627\u0646\u0635\u0631\u0627\u0641",
    pending: "\u0642\u064a\u062f \u0627\u0644\u0627\u0646\u062a\u0638\u0627\u0631",
    approved: "\u0645\u0648\u0627\u0641\u0642 \u0639\u0644\u064a\u0647",
    rejected: "\u0645\u0631\u0641\u0648\u0636",
    settings: "\u0627\u0644\u0625\u0639\u062f\u0627\u062f\u0627\u062a"
  }
} satisfies Record<Language, Record<string, string>>;

export function getText(language: Language, key: keyof typeof translations.en) {
  return translations[language][key] ?? translations.en[key];
}
