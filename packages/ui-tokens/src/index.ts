export const tokens = {
  bgApp: "#0d0d0f",
  bgSidebar: "#131316",
  bgSurface: "#1a1a1f",
  bgElevated: "#222228",
  bgCanvas: "#0f0f12",
  borderSubtle: "#2a2a32",
  textPrimary: "#ededef",
  textSecondary: "#a1a1aa",
  textMuted: "#71717a",
  textAccent: "#818cf8",
  accent: "#6366f1",
  success: "#22c55e",
  warning: "#f59e0b",
  danger: "#ef4444",
  sidebarWidth: 240,
  panelWidth: 280,
  titlebarHeight: 40,
} as const;

export const projectColors = [
  "#6366f1",
  "#14b8a6",
  "#a855f7",
  "#f97316",
  "#ec4899",
  "#22c55e",
  "#eab308",
  "#3b82f6",
] as const;

export function projectColor(_slug: string, index: number): string {
  return projectColors[index % projectColors.length];
}
