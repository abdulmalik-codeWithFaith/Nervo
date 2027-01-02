"use client";

import { Check, CircleCheck, ClipboardList, Link2, Users } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { CompaniesStyles, StatCard, CampaignStatus, EmptyState } from "@/components/companies-ui";
import { useCampaigns } from "@/lib/hooks/useCompanyData";

type Filter = "All" | "Active" | "Paused" | "Closed" | "Draft";

export default function CampaignsPage() {
  const { campaigns, loading, error } = useCampaigns();
  const [filter, setFilter] = useState<Filter>("All");
  const [copied, setCopied] = useState<string | null>(null);

  const filtered = filter === "All" ? campaigns : campaigns.filter(c => c.status === filter);
  const activeCount = campaigns.filter(c => c.status === "Active").length;
  const applicantTotal = campaigns.reduce((sum, c) => sum + c.applicantCount, 0);

  function copyLink(id: string) {
    navigator.clipboard.writeText(`${window.location.origin}/apply/${id}`);
    setCopied(id); setTimeout(() => setCopied(null), 1800);
  }

  if (loading) return <p style={{ color: "#8b8aa6", fontSize: 13 }}>Loading…</p>;
  if (error) return <p style={{ color: "#f87171", fontSize: 13 }}>{error}</p>;

  return (
    <>
      <CompaniesStyles />
      <style>{`
        .cmp-stats { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; margin-bottom: 26px; }

        /* filters */
        .filter-row { display: flex; gap: 8px; margin-bottom: 18px; flex-wrap: wrap; }
        .filter-pill {
          padding: 6px 16px; border-radius: 999px; cursor: pointer;
          font-size: 12px; font-weight: 400;
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
          color: #8b8aa6; transition: all 0.2s; font-family: var(--font-dm-sans), sans-serif;
        }
        .filter-pill.on { background: rgba(124,58,237,0.14); border-color: rgba(124,58,237,0.4); color: #c4b5fd; }

        /* campaign cards grid */
        .cmp-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 16px; }

        .cmp-card {
          background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px; padding: 22px; display: flex; flex-direction: column; gap: 16px;
          position: relative; overflow: hidden;
          transition: background 0.2s, border-color 0.2s;
        }
        .cmp-card:hover { background: rgba(255,255,255,0.05); border-color: rgba(124,58,237,0.25); }
        .cmp-card::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; background:linear-gradient(90deg,#7c3aed,#4f46e5); }

        .cmp-card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
        .cmp-card-title {
          font-family: var(--font-syne), sans-serif;
          font-size: 15px; font-weight: 700; color: #fff; letter-spacing: -0.2px; margin-bottom: 4px;
        }
        .cmp-card-dept { font-size: 11px; color: #4f4e6a; }

        /* metrics row */
        .cmp-metrics { display: flex; gap: 0; }
        .cmp-metric { flex: 1; text-align: center; padding: 10px 0; }
        .cmp-metric:not(:last-child) { border-right: 1px solid rgba(255,255,255,0.06); }
        .cm-num { font-family: var(--font-syne), sans-serif; font-size: 20px; font-weight: 800; color: #fff; }
        .cm-lbl { font-size: 10px; color: #4f4e6a; text-transform: uppercase; letter-spacing: 0.08em; margin-top: 2px; }

        /* applicant cap progress */
        .cmp-cap-wrap { padding: 2px 2px 0; }
        .cmp-cap-label { display: flex; justify-content: space-between; font-size: 11px; color: #4f4e6a; margin-bottom: 6px; }
        .cmp-cap-track { height: 5px; background: rgba(255,255,255,0.07); border-radius: 999px; overflow: hidden; }
        .cmp-cap-fill { height: 100%; border-radius: 999px; transition: width 0.8s ease; }

        /* actions row */
        .cmp-actions { display: flex; gap: 8px; align-items: center; }
        .cmp-link-box {
          flex: 1; display: flex; align-items: center; gap: 8px;
          padding: 8px 12px; border-radius: 8px;
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
          font-size: 11px; color: #4f4e6a; overflow: hidden;
        }
        .cmp-link-text { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .cmp-copy-btn {
          flex-shrink: 0; font-size: 11px; font-weight: 500; color: #a78bfa;
          background: none; border: none; cursor: pointer;
          font-family: var(--font-dm-sans), sans-serif; transition: color 0.2s;
        }
        .cmp-copy-btn:hover { color: #c4b5fd; }
        .cmp-copy-btn:disabled { color: #4f4e6a; cursor: not-allowed; }
        .cmp-cap-full {
          font-size: 11px; color: #f87171; background: rgba(248,113,113,0.08);
          padding: 4px 10px; border-radius: 999px; border: 1px solid rgba(248,113,113,0.2);
          white-space: nowrap;
        }

        @media (max-width: 860px) {
          .cmp-stats { grid-template-columns: 1fr 1fr; }
          .cmp-grid  { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* stats */}
      <div className="cmp-stats anim-1">
        <StatCard icon={<ClipboardList size="1em" />} num={String(campaigns.length)} label="Total campaigns"  colorClass="stat-purple" />
        <StatCard icon={<CircleCheck size="1em" />} num={String(activeCount)}      label="Active now"       colorClass="stat-green" />
        <StatCard icon={<Users size="1em" />} num={String(applicantTotal)}   label="Total applicants" colorClass="stat-blue" />
      </div>

      {/* filters + new btn */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:18,flexWrap:"wrap",gap:12}}>
        <div className="filter-row" style={{marginBottom:0}}>
          {(["All","Active","Paused","Closed","Draft"] as Filter[]).map(f => (
            <button key={f} className={`filter-pill ${filter === f ? "on" : ""}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <Link href="/companies/campaigns/new" className="btn btn-primary anim-1">+ New campaign</Link>
      </div>

      {/* campaigns grid */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<ClipboardList size="1em" />}
          title="No campaigns here"
          body="Create your first hiring campaign and start screening candidates automatically."
          action={<Link href="/companies/campaigns/new" className="btn btn-primary">Create campaign</Link>}
        />
      ) : (
        <div className="cmp-grid anim-2">
          {filtered.map(c => {
            const capReached = c.applicantCount >= c.applicantCap;
            const capPct = Math.min((c.applicantCount / c.applicantCap) * 100, 100);
            const capColor = capReached ? "#f87171" : capPct >= 80 ? "#fbbf24" : "#4ade80";

            return (
              <div className="cmp-card" key={c.id}>
                <div className="cmp-card-top">
                  <div>
                    <div className="cmp-card-title">{c.role}</div>
                    <div className="cmp-card-dept">
                      {c.yearsExperience} · Created {new Date(c.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                    </div>
                  </div>
                  <CampaignStatus status={c.status} />
                </div>

                {/* applicant cap progress */}
                <div className="cmp-cap-wrap">
                  <div className="cmp-cap-label">
                    <span>Applicant cap</span>
                    <span style={{color:capColor}}>{c.applicantCount} / {c.applicantCap}</span>
                  </div>
                  <div className="cmp-cap-track">
                    <div className="cmp-cap-fill" style={{width:`${capPct}%`, background:capColor}} />
                  </div>
                </div>

                <div className="cmp-actions">
                  <div className="cmp-link-box">
                    <span><Link2 size="1em" /></span>
                    <span className="cmp-link-text">/apply/{c.id}</span>
                    <button
                      className="cmp-copy-btn"
                      disabled={c.status !== "Active"}
                      onClick={() => copyLink(c.id)}
                    >
                      {c.status !== "Active" ? c.status : copied === c.id ? <>Copied <Check size="1em" /></> : "Copy"}
                    </button>
                  </div>
                  {capReached && <span className="cmp-cap-full">Cap reached</span>}
                </div>

                <div style={{display:"flex",gap:8}}>
                  <Link href={`/companies/campaigns/${c.id}`} className="btn btn-outline" style={{flex:1,justifyContent:"center",padding:"9px 0",fontSize:12}}>
                    View applicants →
                  </Link>
                  <Link href={`/companies/campaigns/${c.id}/edit`} className="btn btn-ghost" style={{padding:"9px 14px",fontSize:12}}>
                    Edit
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}