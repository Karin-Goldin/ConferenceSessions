"use client";

import Link from "next/link";
import styled from "styled-components";
import type { Session } from "@/types/session";

const Card = styled.div`
  background: white;
  border-radius: 14px;
  padding: 14px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
  display: grid;
  gap: 6px;
`;

const Title = styled.h3`
  margin: 0;
  font-size: 16px;
`;

const Meta = styled.div`
  font-size: 13px;
  opacity: 0.8;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const Track = styled.span`
  padding: 2px 8px;
  border-radius: 999px;
  background: #eef2ff;
  font-size: 12px;
`;

export function SessionCard({ session }: { session: Session }) {
  const start = new Date(session.startTime).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const end = new Date(session.endTime).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Link href={`/sessions/${session.id}`}>
      <Card>
        <Title>{session.title}</Title>
        <Meta>
          <span>{session.speaker}</span>
          <Track>{session.track}</Track>
          <span>
            {start}–{end}
          </span>
          <span>{session.room}</span>
        </Meta>
      </Card>
    </Link>
  );
}
