"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { loadAgendaIds, saveAgendaIds } from "@/lib/agendaStorage";

export function useAgenda() {
  const [ids, setIds] = useState<string[]>(() => loadAgendaIds());

  useEffect(() => {
    saveAgendaIds(ids);
  }, [ids]);

  const has = useCallback((id: string) => ids.includes(id), [ids]);

  const add = useCallback((id: string) => {
    setIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const remove = useCallback((id: string) => {
    setIds((prev) => prev.filter((x) => x !== id));
  }, []);

  const toggle = useCallback((id: string) => {
    setIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }, []);

  return useMemo(
    () => ({ ids, has, add, remove, toggle }),
    [ids, has, add, remove, toggle],
  );
}
