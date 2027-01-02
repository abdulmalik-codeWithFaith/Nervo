"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { doc, getDoc, runTransaction, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

interface Job {
  companyId: string; companyName: string; role: string; yearsExperience: string;
  skills: string[]; availableSlots: string[];
  status: string; applicantCap: number; applicantCount: number;
}

const isOpen = (j: Job) => j.status === "Active" && j.applicantCount < j.applicantCap;

// One application per email per campaign: the ID includes a hash of the address.
async function emailKey(email: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(email));
  return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, "0")).join("");
}

export default function ApplyPage() {
  const { id } = useParams<{ id: string }>();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [slot, setSlot] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getDoc(doc(db, "campaigns", id))
      .then(snap => setJob(snap.exists() ? (snap.data() as Job) : null))
      .catch(() => setError("Could not load this position. Please try again."))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanName || !cleanEmail || !slot) { setError("Fill in every field."); return; }
    setSending(true); setError("");
    try {
      const key = `${id}_${await emailKey(cleanEmail)}`;
      const campaignRef = doc(db, "campaigns", id);
      await runTransaction(db, async tx => {
        const current = (await tx.get(campaignRef)).data() as Job | undefined;
        if (!current || !isOpen(current)) throw new Error("closed");
        tx.set(doc(db, "applications", key), {
          campaignId: id, companyId: current.companyId,
          name: cleanName, email: cleanEmail, slot, createdAt: serverTimestamp(),
        });
        tx.update(campaignRef, { applicantCount: current.applicantCount + 1, lastApplication: key });
      });
      setSent(true);
    } catch (err) {
      const e = err as { message?: string; code?: string };
      setError(
        e.message === "closed" ? "This position has just closed."
        : e.code === "permission-denied" ? "Your application was not accepted. You may have already applied."
        : "Something went wrong. Please try again."
      );
    } finally {
      setSending(false);
    }
  }

  const input: React.CSSProperties = { width: "100%", marginTop: 6, padding: "11px 14px", borderRadius: 10, background: "#12121f", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", fontSize: 14, fontFamily: "inherit" };
  const muted: React.CSSProperties = { color: "#8b8aa6", fontSize: 13, lineHeight: 1.6 };

  function content() {
    if (loading) return <p style={muted}>Loading…</p>;
    if (sent) return <><h1>Application sent</h1><p style={muted}>The hiring team has your details and chosen interview time.</p></>;
    if (!job) return <><h1>Position not found</h1><p style={muted}>{error || "Check the link you were given."}</p></>;
    if (!isOpen(job)) return <><h1>Position closed</h1><p style={muted}>This role is no longer accepting applications.</p></>;
    return (
      <>
        <p style={muted}>{job.companyName}</p>
        <h1>{job.role}</h1>
        <p style={muted}>{job.yearsExperience} · {job.skills.join(", ")}</p>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 24 }}>
          <label style={muted}>Full name<input style={input} value={name} maxLength={100} required onChange={e => setName(e.target.value)} /></label>
          <label style={muted}>Email<input style={input} type="email" value={email} maxLength={200} required onChange={e => setEmail(e.target.value)} /></label>
          <label style={muted}>Interview slot
            <select style={input} value={slot} required onChange={e => setSlot(e.target.value)}>
              <option value="">Choose a time</option>
              {job.availableSlots.map(s => <option key={s} value={s}>{new Date(s).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}</option>)}
            </select>
          </label>
          {error && <p style={{ color: "#f87171", fontSize: 12 }}>{error}</p>}
          <button type="submit" disabled={sending} style={{ ...input, background: "#6d28d9", border: "none", cursor: "pointer" }}>
            {sending ? "Sending…" : "Apply"}
          </button>
        </form>
      </>
    );
  }

  return (
    <main style={{ maxWidth: 440, margin: "0 auto", padding: "64px 20px", color: "#fff", fontFamily: "var(--font-dm-sans), sans-serif" }}>
      {content()}
    </main>
  );
}