import { apiGet } from "./client";

export interface Announcement {
  id: number;
  title: string;
  body: string;
  published_at: string;
}

export function getAnnouncements() {
  return apiGet<{ announcements: Announcement[] }>("/api/announcements/");
}
