"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuthState } from "@/lib/hooks/useAuth";
import { CompaniesStyles } from "@/components/companies-ui";

export default function EditCampaignPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuthState();
  const [form, setForm] = useState<{ role: string; yearsExperience: string; skills: string; otherRequirements: string; applicantCap: string; status: string } | null>(null);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    getDoc(doc(db, "campaigns", id)).then(snap => {
      const d = snap.data();
      if (!d || d.companyId !== user.uid) { setMessage("Campaign not found."); return; }
      setForm({
        role:              d.role ?? "",
        yearsExperience:   d.yearsExperience ?? "",
        skills:            (d.skills ?? []).join(", "),
        otherRequirements: d.otherRequirements ?? "",
        applicantCap:      String(d.applicantCap ?? 1),
        status:            d.status ?? "Active",
      });
    }).catch(() => setMessage("Could not load this campaign."));
  }, [id, user]);

  function set(key: string, value: string) {
    setForm(f => (f ? { ...f, [key]: value } : f));
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    const cap = Number(form.applicantCap);
    const skills = form.skills.split(",").map(s => s.trim()).filter(Boolean);
    if (!form.role.trim() || skills.length === 0 || !Number.isInteger(cap) || cap < 1) {
      setMessage("Enter a role, at least one skill and an applicant cap of 1 or more.");
      return;
    }
    setSaving(true); setMessage("");
    try {
      await updateDoc(doc(db, "campaigns", id), {
        role: form.role.trim(),
        yearsExperience: form.yearsExperience.trim(),
        skills,
        otherRequirements: form.otherRequirements,
        applicantCap: cap,
        status: form.status,
      });
      router.push("/companies/campaigns");
    } catch {
      setMessage("Could not save your changes.");
      setSaving(false);
    }
  }

  if (!form) return <p style={{ color: "#8b8aa6", fontSize: 13 }}>{message || "Loading…"}</p>;

  const input: React.CSSProperties = { width: "100%", marginTop: 6, padding: "11px 14px", borderRadius: 10, background: "#12121f", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", fontSize: 14, fontFamily: "inherit" };
  const label: React.CSSProperties = { fontSize: 12, color: "#8b8aa6" };

  return (
    <>
      <CompaniesStyles />
      <form onSubmit={handleSave} style={{ maxWidth: 560, display: "flex", flexDirection: "column", gap: 16 }}>
        <label style={label}>Role<input style={input} value={form.role} onChange={e => set("role", e.target.value)} /></label>
        <label style={label}>Experience<input style={input} value={form.yearsExperience} onChange={e => set("yearsExperience", e.target.value)} /></label>
        <label style={label}>Skills (separate with commas)<input style={input} value={form.skills} onChange={e => set("skills", e.target.value)} /></label>
        <label style={label}>Other requirements<textarea style={{ ...input, minHeight: 90 }} value={form.otherRequirements} onChange={e => set("otherRequirements", e.target.value)} /></label>
        <label style={label}>Applicant cap<input style={input} type="number" min={1} value={form.applicantCap} onChange={e => set("applicantCap", e.target.value)} /></label>
        <label style={label}>Status
          <select style={input} value={form.status} onChange={e => set("status", e.target.value)}>
            <option>Active</option><option>Paused</option><option>Closed</option>
          </select>
        </label>
        {message && <p style={{ color: "#f87171", fontSize: 12 }}>{message}</p>}
        <div style={{ display: "flex", gap: 10 }}>
          <button type="button" className="btn btn-ghost" onClick={() => router.push("/companies/campaigns")}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? "Saving…" : "Save changes"}</button>
        </div>
      </form>
    </>
  );
}