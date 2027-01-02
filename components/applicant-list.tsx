import type { Application, Campaign } from "@/lib/hooks/useCompanyData";

const when = (value: string | number) =>
  value ? new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }) : "—";

export default function ApplicantList({ applications, campaigns }: { applications: Application[]; campaigns: Campaign[] }) {
  if (applications.length === 0) {
    return <p style={{ color: "#8b8aa6", fontSize: 13 }}>No applicants yet.</p>;
  }

  const cell: React.CSSProperties = { textAlign: "left", padding: "12px 14px", borderBottom: "1px solid rgba(255,255,255,0.06)", fontSize: 13 };

  return (
    <div style={{ overflowX: "auto", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14 }}>
      <table style={{ width: "100%", borderCollapse: "collapse", color: "#fff" }}>
        <thead>
          <tr style={{ color: "#8b8aa6" }}>
            {["Name", "Email", "Role", "Interview slot", "Applied"].map(h => <th key={h} style={cell}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {applications.map(a => (
            <tr key={a.id}>
              <td style={cell}>{a.name}</td>
              <td style={cell}><a href={`mailto:${encodeURIComponent(a.email)}`} style={{ color: "#a78bfa" }}>{a.email}</a></td>
              <td style={cell}>{campaigns.find(c => c.id === a.campaignId)?.role ?? "—"}</td>
              <td style={cell}>{when(a.slot)}</td>
              <td style={cell}>{when(a.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}