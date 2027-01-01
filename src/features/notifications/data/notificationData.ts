import type { Notification } from "../types/notificationTypes";

export const initialNotifications: Notification[] = [
  {
    id: 1,
    title: "Purchase Successful",
    message: "Your purchase of Reliance Industries shares was successful.",
    type: "TRANSACTION",
    status: "UNREAD",
    createdAt: "2026-12-31T10:30:00",
  },
  {
    id: 2,
    title: "Portfolio Growth",
    message: "Your portfolio value has increased by 3.5% this month.",
    type: "PORTFOLIO",
    status: "UNREAD",
    createdAt: "2026-12-30T14:15:00",
  },
  {
    id: 3,
    title: "Market Update",
    message: "Your watchlist has several instruments with price changes.",
    type: "MARKET",
    status: "READ",
    createdAt: "2026-12-29T09:45:00",
  },
  {
    id: 4,
    title: "Profile Updated",
    message: "Your profile information was successfully updated.",
    type: "ACCOUNT",
    status: "READ",
    createdAt: "2026-12-28T16:20:00",
  },
  {
    id: 5,
    title: "Transaction Pending",
    message: "Your Government Bond purchase is awaiting confirmation.",
    type: "TRANSACTION",
    status: "UNREAD",
    createdAt: "2026-12-27T11:10:00",
  },
  {
    id: 6,
    title: "Market Alert",
    message: "TCS has moved above your selected watchlist price.",
    type: "MARKET",
    status: "UNREAD",
    createdAt: "2026-12-26T13:00:00",
  },
];