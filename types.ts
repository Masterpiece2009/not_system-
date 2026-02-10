export interface NotificationData {
  id: string;
  sender: string;
  message: string;
  timestamp: Date;
  avatarUrl: string;
  isSystem?: boolean;
}

export interface ScheduledTask {
  hour: number;
  minute: number;
  prompt: string;
  context: string;
}

export enum AppScreen {
  LOCK_SCREEN = 'LOCK_SCREEN',
  CHAT = 'CHAT'
}
