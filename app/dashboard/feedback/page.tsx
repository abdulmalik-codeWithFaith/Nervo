"use client";

import Link from "next/link";
import { usePracticeSessions } from "@/lib/hooks/useCandidateData";

export default function FeedbackPage() {
  const { sessions, loading } = usePracticeSessions();
  const muted = { color: "#8b8aa6", fontSize: 13, lineHeight: 1.6 };

  if (loading) return <p style={muted}>Loading…</p>;

  if (sessions.length === 0) {
    return (
      <div style={{ maxWidth: 520 }}>
        <h2 style={{ fontSize: 18, marginBottom: 8 }}>No feedback yet</h2>
        <p style={muted}>
          Finish a practice interview and your answers will be saved here.
        </p>
        <p style={{ marginTop: 16 }}>
          <Link href="/dashboard/practice" style={{ color: "#a78bfa" }}>Practise an interview →</Link>
        </p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 720, display: "flex", flexDirection: "column", gap: 12 }}>
      {sessions.map(s => (
        <div key={s.id} style={{ padding: "16px 20px", borderRadius: 14, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)" }}>
          <h3 style={{ fontSize: 14, marginBottom: 4 }}>{s.role}</h3>
          <p style={muted}>{s.interviewType} · {s.date} · {s.duration}</p>
          {s.scores && (
            <p style={{ ...muted, color: "#c4b5fd", marginTop: 6 }}>
              Technical {s.scores.tech} · Communication {s.scores.comm} · Confidence {s.scores.conf} · Problem solving {s.scores.prob}
            </p>
          )}
          {s.feedback && <p style={{ ...muted, color: "#fff", marginTop: 8 }}>{s.feedback}</p>}
          {s.answers.map((a, i) => (
            <div key={i} style={{ marginTop: 12 }}>
              <p style={{ ...muted, color: "#fff" }}>{a.question}</p>
              <p style={muted}>{a.answer}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}