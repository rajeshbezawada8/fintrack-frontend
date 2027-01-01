export type NotificationType =
  | "TRANSACTION"
  | "PORTFOLIO"
  | "MARKET"
  | "ACCOUNT";

export type NotificationStatus = "READ" | "UNREAD";

export interface Notification {
  id: number;
  title: string;
  message: string;
  type: NotificationType;
  status: NotificationStatus;
  createdAt: string;
}