import { describe, it, expect } from "vitest";
import type { Session } from "@/types/session";
import { sessionsOverlap, findConflicts } from "../lib/time";

type SessionTimeOnly = Pick<Session, "startTime" | "endTime">;
type ConflictInput = Array<Pick<Session, "id" | "startTime" | "endTime">>;

describe("sessionsOverlap", () => {
  it("returns true when sessions overlap", () => {
    const a: SessionTimeOnly = {
      startTime: "2025-05-20T12:00:00Z",
      endTime: "2025-05-20T13:00:00Z",
    };

    const b: SessionTimeOnly = {
      startTime: "2025-05-20T12:30:00Z",
      endTime: "2025-05-20T13:30:00Z",
    };

    expect(sessionsOverlap(a, b)).toBe(true);
  });

  it("returns false when sessions do not overlap", () => {
    const a: SessionTimeOnly = {
      startTime: "2025-05-20T10:00:00Z",
      endTime: "2025-05-20T11:00:00Z",
    };

    const b: SessionTimeOnly = {
      startTime: "2025-05-20T11:15:00Z",
      endTime: "2025-05-20T12:00:00Z",
    };

    expect(sessionsOverlap(a, b)).toBe(false);
  });
});

describe("findConflicts", () => {
  it("returns ids of sessions that overlap", () => {
    const sessions: ConflictInput = [
      {
        id: "a",
        startTime: "2025-05-20T12:00:00Z",
        endTime: "2025-05-20T13:00:00Z",
      },
      {
        id: "b",
        startTime: "2025-05-20T12:30:00Z",
        endTime: "2025-05-20T13:30:00Z",
      },
      {
        id: "c",
        startTime: "2025-05-20T14:00:00Z",
        endTime: "2025-05-20T14:30:00Z",
      },
    ];

    const conflicts = findConflicts(sessions);

    expect(conflicts.has("a")).toBe(true);
    expect(conflicts.has("b")).toBe(true);
    expect(conflicts.has("c")).toBe(false);
  });
});
