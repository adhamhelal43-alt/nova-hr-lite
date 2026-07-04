export const lightTheme = {
  dark: false,
  colors: {
    primary: "#2563EB",
    primaryDark: "#0F2447",
    primarySoft: "#EAF2FF",
    background: "#F5F7FB",
    backgroundAlt: "#EEF4FF",
    card: "#FFFFFF",
    cardMuted: "#FAFBFA",
    accent: "#38BDF8",
    accentSoft: "#E0F7FF",
    text: "#111827",
    muted: "#667085",
    border: "#E5E7EB",
    danger: "#DC2626",
    dangerSoft: "#FEE2E2",
    success: "#16A34A",
    successSoft: "#DCFCE7",
    warning: "#D97706",
    warningSoft: "#FEF3C7",
    info: "#2563EB",
    infoSoft: "#DBEAFE",
    shadow: "#0F2447"
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32
  },
  radii: {
    sm: 6,
    md: 8,
    pill: 999
  },
  fontSizes: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 18,
    xl: 24,
    xxl: 30
  }
};

export const darkTheme = {
  ...lightTheme,
  dark: true,
  colors: {
    ...lightTheme.colors,
    primary: "#60A5FA",
    primaryDark: "#EAF2FF",
    primarySoft: "#172B4D",
    background: "#0B1220",
    backgroundAlt: "#111827",
    card: "#162033",
    cardMuted: "#1D2A44",
    accent: "#38BDF8",
    accentSoft: "#123041",
    text: "#F8FAFC",
    muted: "#A8B3C7",
    border: "#26344F",
    danger: "#F87171",
    dangerSoft: "#3A1C1C",
    success: "#4ADE80",
    successSoft: "#173522",
    warning: "#FBBF24",
    warningSoft: "#362B12",
    info: "#93C5FD",
    infoSoft: "#172B4D",
    shadow: "#030504"
  }
};

export type AppTheme = typeof lightTheme;
