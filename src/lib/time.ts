import type { Session } from "@/types/session";

type SessionWithTime = Pick<Session, "id" | "startTime" | "endTime">;
type SessionTimeOnly = Pick<Session, "startTime" | "endTime">;

export function sessionsOverlap(
  a: SessionTimeOnly,
  b: SessionTimeOnly
): boolean {
  const startA = new Date(a.startTime).getTime();
  const endA = new Date(a.endTime).getTime();
  const startB = new Date(b.startTime).getTime();
  const endB = new Date(b.endTime).getTime();

  return startA < endB && startB < endA;
}

export function findConflicts(sessions: SessionWithTime[]): Set<string> {
  const conflicts = new Set<string>();

  for (let i = 0; i < sessions.length; i++) {
    for (let j = i + 1; j < sessions.length; j++) {
      if (sessionsOverlap(sessions[i], sessions[j])) {
        conflicts.add(sessions[i].id);
        conflicts.add(sessions[j].id);
      }
    }
  }

  return conflicts;
}
