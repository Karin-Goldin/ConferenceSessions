"use client";

import Link from "next/link";
import styled from "styled-components";
import { useAgenda } from "@/hooks/useAgenda";
import { getAllSessions } from "@/lib/sessions";
import { findConflicts } from "@/lib/time";

const Wrap = styled.main`
  padding: 16px;
  max-width: 900px;
  margin: 0 auto;
  display: grid;
  gap: 12px;
`;

export default function AgendaPage() {
  const agenda = useAgenda();
  const sessions = getAllSessions();
  const agendaSessions = sessions.filter((s) => agenda.ids.includes(s.id));
  const conflicts = findConflicts(agendaSessions);

  return (
    <Wrap>
      <h1>My Agenda</h1>
      <Link href="/">← Back to sessions</Link>

      {agendaSessions.length === 0 && <p>No sessions in your agenda yet.</p>}

      {agendaSessions.map((s) => {
        const hasConflict = conflicts.has(s.id);

        return (
          <div
            key={s.id}
            style={{
              background: hasConflict ? "#fff4f4" : "white",
              border: hasConflict ? "1px solid #ffb3b3" : "none",
              padding: 12,
              borderRadius: 12,
            }}
          >
            <strong>{s.title}</strong>

            {hasConflict && (
              <div style={{ color: "#c00", marginTop: 6 }}>
                ⚠ Time conflict with another session
              </div>
            )}

            <div style={{ opacity: 0.8, marginTop: 6 }}>
              {s.speaker} · {s.track}
            </div>

            <button
              onClick={() => agenda.remove(s.id)}
              style={{ marginTop: 8 }}
            >
              Remove
            </button>
          </div>
        );
      })}
    </Wrap>
  );
}
