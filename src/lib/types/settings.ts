export interface AppSettings {
  // General
  maxLocalItems: number;

  // NUEVOS: Límite y retención
  maxItemsEnabled: boolean;
  retentionEnabled: boolean;
  retentionDays: number; // 7, 30, 90, 180, 365, 0 (nunca)

  // Monitoreo
  clipboardMonitorInterval: number; // ms (500 por defecto)

  // Notificaciones
  notificationsEnabled: boolean;
  notificationSound: boolean;

  //Hot keys
  showHotkey: string;

  // Advance
  enableAnalytics: boolean;

  // Appearance
  showScrollbars: boolean;
}

export const DEFAULT_SETTINGS: AppSettings = {
  maxLocalItems: 100,
  showHotkey: "Control+Shift+V",
  enableAnalytics: false,
  maxItemsEnabled: false,
  retentionEnabled: false,
  retentionDays: 30, // CAMBIAR de 0 a 30
  clipboardMonitorInterval: 500, // CAMBIAR de 50 a 500
  notificationsEnabled: false,
  notificationSound: false,
  showScrollbars: false,
};

export type TabId =
  | "account"
  | "hotkeys"
  | "items"
  | "memory"
  | "privacy"
  | "application"
  | "laboratory"
  | "about";

export type TabIcon =
  | "user"
  | "text"
  | "trash"
  | "database"
  | "lock"
  | "settings"
  | "flask"
  | "info"
  | "image"
  | "search"
  | "text"
  | "color";
