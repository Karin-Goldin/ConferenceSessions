import { getSessionById } from "@/lib/sessions";
import { notFound } from "next/navigation";
import { AgendaButton } from "@/components/AgendaButton";
import Link from "next/link";
import { LinkButton } from "@/components/LinkButton";

export default async function SessionDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = getSessionById(id);

  if (!session) {
    notFound();
  }

  const start = new Date(session.startTime).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const end = new Date(session.endTime).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <main style={{ padding: 16, maxWidth: 800, margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <LinkButton href="/">← Back to sessions</LinkButton>
        <LinkButton href="/agenda">My Agenda</LinkButton>
      </div>
      <h1>{session.title}</h1>

      <p>
        <strong>Speaker:</strong> {session.speaker}
      </p>
      <p>
        <strong>Track:</strong> {session.track}
      </p>
      <p>
        <strong>Time:</strong> {start} – {end}
      </p>
      <p>
        <strong>Room:</strong> {session.room}
      </p>

      <p style={{ marginTop: 24 }}>{session.description}</p>

      <AgendaButton sessionId={session.id} />
    </main>
  );
}
