export type Track = "Frontend" | "Backend" | "DevOps" | "AI";

export interface Session {
  id: string;
  title: string;
  speaker: string;
  track: Track;
  startTime: string;
  endTime: string;
  room: string;
  description: string;
}
