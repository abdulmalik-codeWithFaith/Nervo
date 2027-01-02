"use client";

import { useState } from "react";
import ApplicantList from "@/components/applicant-list";
import { useCampaigns, useApplications } from "@/lib/hooks/useCompanyData";

export default function CandidatesPage() {
  const { campaigns, loading: loadingCampaigns } = useCampaigns();
  const { applications, loading: loadingApplications, error } = useApplications();
  const [search, setSearch] = useState("");

  if (loadingCampaigns || loadingApplications) return <p style={{ color: "#8b8aa6", fontSize: 13 }}>Loading…</p>;
  if (error) return <p style={{ color: "#f87171", fontSize: 13 }}>{error}</p>;

  const term = search.trim().toLowerCase();
  const shown = applications.filter(a => `${a.name} ${a.email}`.toLowerCase().includes(term));

  return (
    <>
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search by name or email"
        style={{ width: "100%", maxWidth: 360, marginBottom: 16, padding: "10px 14px", borderRadius: 10, background: "#12121f", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", fontSize: 13 }}
      />
      <ApplicantList applications={shown} campaigns={campaigns} />
    </>
  );
}