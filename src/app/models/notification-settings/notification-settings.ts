export interface NotificationSettings {
  id?: string;
  userId: string;
  soundNotification: boolean;
  osNotifications: boolean;
  notifyIntervalSeconds: number;
}
