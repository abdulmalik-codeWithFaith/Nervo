"use client";

import { ClipboardList, FolderOpen, Users } from "lucide-react";
import Link from "next/link";
import { CompaniesStyles, StatCard } from "@/components/companies-ui";
import ApplicantList from "@/components/applicant-list";
import { useCampaigns, useApplications } from "@/lib/hooks/useCompanyData";

export default function CompaniesDashboard() {
  const { campaigns, loading: loadingCampaigns, error: campaignError } = useCampaigns();
  const { applications, loading: loadingApplications, error: applicationError } = useApplications();

  if (loadingCampaigns || loadingApplications) return <p style={{ color: "#8b8aa6", fontSize: 13 }}>Loading…</p>;
  const error = campaignError || applicationError;
  if (error) return <p style={{ color: "#f87171", fontSize: 13 }}>{error}</p>;

  return (
    <>
      <CompaniesStyles />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14, marginBottom: 26 }}>
        <StatCard icon={<ClipboardList size="1em" />} num={String(campaigns.filter(c => c.status === "Active").length)} label="Active campaigns" colorClass="stat-purple" />
        <StatCard icon={<FolderOpen size="1em" />} num={String(campaigns.length)}    label="All campaigns" colorClass="stat-blue" />
        <StatCard icon={<Users size="1em" />} num={String(applications.length)} label="Applicants"    colorClass="stat-green" />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <h3 style={{ fontSize: 15 }}>Latest applicants</h3>
        <Link href="/companies/candidates" style={{ color: "#a78bfa", fontSize: 12 }}>View all →</Link>
      </div>
      <ApplicantList applications={applications.slice(0, 5)} campaigns={campaigns} />
    </>
  );
}