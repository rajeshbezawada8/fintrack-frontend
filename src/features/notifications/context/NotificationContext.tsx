import {
  createContext,
  useContext,
  useMemo,
} from "react";

import type { ReactNode } from "react";
import type { Notification } from "../types/notificationTypes";

import { initialNotifications } from "../data/notificationData";
import useLocalStorage from "../../../hooks/useLocalStorage";

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  markAsRead: (id: number) => void;
  markAsUnread: (id: number) => void;
  markAllAsRead: () => void;
  deleteNotification: (id: number) => void;
}

const NotificationContext =
  createContext<NotificationContextType | undefined>(undefined);

interface Props {
  children: ReactNode;
}

export const NotificationProvider = ({ children }: Props) => {
  const [notifications, setNotifications] =
    useLocalStorage<Notification[]>(
      "fintrack_notifications",
      initialNotifications
    );

  const unreadCount = notifications.filter(
    (item) => item.status === "UNREAD"
  ).length;

  const markAsRead = (id: number) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, status: "READ" }
          : item
      )
    );
  };

  const markAsUnread = (id: number) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, status: "UNREAD" }
          : item
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((item) => ({
        ...item,
        status: "READ",
      }))
    );
  };

  const deleteNotification = (id: number) => {
    setNotifications((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const value = useMemo(
    () => ({
      notifications,
      unreadCount,
      markAsRead,
      markAsUnread,
      markAllAsRead,
      deleteNotification,
    }),
    [notifications, unreadCount]
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);

  if (!context) {
    throw new Error(
      "useNotifications must be used within NotificationProvider"
    );
  }

  return context;
};