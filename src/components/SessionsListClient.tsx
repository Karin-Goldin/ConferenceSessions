"use client";

import { useMemo, useState } from "react";
import styled from "styled-components";
import type { Session } from "@/types/session";
import { SessionCard } from "./SessionCard";
import { AgendaLink } from "./AgendaLink";

const Controls = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
  align-items: center;
  justify-content: space-between;
`;

const Input = styled.input`
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid #ccc;
`;

const Select = styled.select`
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid #ccc;
`;

const SessionsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export function SessionsListClient({ sessions }: { sessions: Session[] }) {
  const [search, setSearch] = useState("");
  const [track, setTrack] = useState("all");
  const [time, setTime] = useState("all");

  const filtered = useMemo(() => {
    return sessions.filter((s) => {
      const matchesSearch =
        s.title.toLowerCase().includes(search.toLowerCase()) ||
        s.speaker.toLowerCase().includes(search.toLowerCase());

      const matchesTrack = track === "all" || s.track === track;

      const hour = new Date(s.startTime).getHours();
      const matchesTime =
        time === "all" ||
        (time === "morning" && hour < 12) ||
        (time === "afternoon" && hour >= 12 && hour < 17) ||
        (time === "evening" && hour >= 17);

      return matchesSearch && matchesTrack && matchesTime;
    });
  }, [sessions, search, track, time]);

  return (
    <>
      <Controls>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <Input
            placeholder="Search by title or speaker"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <Select value={track} onChange={(e) => setTrack(e.target.value)}>
            <option value="all">All tracks</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="DevOps">DevOps</option>
            <option value="AI">AI</option>
          </Select>

          <Select value={time} onChange={(e) => setTime(e.target.value)}>
            <option value="all">All times</option>
            <option value="morning">Morning</option>
            <option value="afternoon">Afternoon</option>
            <option value="evening">Evening</option>
          </Select>
        </div>
        <AgendaLink />
      </Controls>

      {filtered.length === 0 && <p>No sessions found.</p>}

      <SessionsList>
        {filtered.map((s) => (
          <SessionCard key={s.id} session={s} />
        ))}
      </SessionsList>
    </>
  );
}
