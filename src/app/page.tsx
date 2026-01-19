import { getAllSessions } from "@/lib/sessions";
import { SessionsListClient } from "@/components/SessionsListClient";

export default function HomePage() {
  const sessions = getAllSessions();

  return (
    <main style={{ padding: 16, maxWidth: 900, margin: "0 auto" }}>
      <h1>Conference Sessions</h1>
      <SessionsListClient sessions={sessions} />
    </main>
  );
}
