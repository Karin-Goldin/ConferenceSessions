import sessions from "@/data/sessions.json";
import type { Session } from "@/types/session";

export function getAllSessions(): Session[] {
  return sessions as Session[];
}

export function getSessionById(id: string): Session | undefined {
  return (sessions as Session[]).find((s) => s.id === id);
}
