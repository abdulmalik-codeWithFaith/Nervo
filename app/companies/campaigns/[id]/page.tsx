"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import ApplicantList from "@/components/applicant-list";
import { useCampaigns, useApplications } from "@/lib/hooks/useCompanyData";

export default function CampaignDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { campaigns, loading: loadingCampaigns } = useCampaigns();
  const { applications, loading: loadingApplications, error } = useApplications();

  if (loadingCampaigns || loadingApplications) return <p style={{ color: "#8b8aa6", fontSize: 13 }}>Loading…</p>;

  const campaign = campaigns.find(c => c.id === id);
  if (!campaign) return <p style={{ color: "#8b8aa6", fontSize: 13 }}>Campaign not found.</p>;

  return (
    <>
      <h2 style={{ fontSize: 20, marginBottom: 6 }}>{campaign.role}</h2>
      <p style={{ color: "#8b8aa6", fontSize: 13, marginBottom: 20 }}>
        {campaign.status} · {campaign.applicantCount} / {campaign.applicantCap} applicants ·{" "}
        <Link href={`/companies/campaigns/${id}/edit`} style={{ color: "#a78bfa" }}>Edit</Link>
      </p>
      {error
        ? <p style={{ color: "#f87171", fontSize: 13 }}>{error}</p>
        : <ApplicantList applications={applications.filter(a => a.campaignId === id)} campaigns={campaigns} />}
    </>
  );
}