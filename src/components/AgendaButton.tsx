"use client";

import styled from "styled-components";
import { useAgenda } from "@/hooks/useAgenda";

const Btn = styled.button`
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid #ccc;
  background: white;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;

export function AgendaButton({ sessionId }: { sessionId: string }) {
  const agenda = useAgenda();
  const inAgenda = agenda.has(sessionId);

  return (
    <Btn onClick={() => agenda.toggle(sessionId)}>
      {inAgenda ? "Remove from my agenda" : "Add to my agenda"}
    </Btn>
  );
}
