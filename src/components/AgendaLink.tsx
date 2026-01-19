"use client";

import Link from "next/link";
import styled from "styled-components";
import { useAgenda } from "@/hooks/useAgenda";

const A = styled(Link)`
  display: inline-flex;
  gap: 8px;
  align-items: center;
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid #ccc;
  background: white;
`;

const Badge = styled.span`
  min-width: 22px;
  height: 22px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  background: #eef2ff;
`;

export function AgendaLink() {
  const { ids } = useAgenda();

  return (
    <A href="/agenda">
      My Agenda <Badge>{ids.length}</Badge>
    </A>
  );
}
