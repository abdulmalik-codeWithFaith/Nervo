"use client";

import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuthState } from "@/lib/hooks/useAuth";
import CompaniesSidebar from "../../components/companies-sidebar";
import Link from "next/link";

interface Props { children: React.ReactNode; }

const PAGE_TITLES: Record<string, string> = {
  "/companies":            "Dashboard",
  "/companies/campaigns":  "Campaigns",
  "/companies/candidates": "Candidates",
  "/companies/settings":   "Settings",
};

export default function CompaniesLayout({ children }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false); // phones only
  const [checking,  setChecking]  = useState(true);
  const pathname                  = usePathname();
  const router                    = useRouter();
  const { user, initializing }    = useAuthState();

  useEffect(() => {
    if (initializing) return;

    if (!user) {
      router.replace("/get-started");
      return;
    }

    getDoc(doc(db, "users", user.uid)).then(snap => {
      if (snap.exists()) {
        const accountType = snap.data().accountType;
        if (accountType === "candidate") {
          // Candidate landed on company area — send to their dashboard
          router.replace("/dashboard");
          return;
        }
      }
      setChecking(false);
    }).catch(() => setChecking(false));

  }, [user, initializing, router]);

  if (initializing || checking) {
    return (
      <div style={{
        background: "#05050f", minHeight: "100vh",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: "50%",
          border: "2px solid rgba(124,58,237,0.3)",
          borderTopColor: "#7c3aed",
          animation: "spin 0.7s linear infinite",
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  const title = Object.entries(PAGE_TITLES)
    .sort((a, b) => b[0].length - a[0].length)
    .find(([key]) => pathname.startsWith(key))?.[1] ?? "Companies";

  const sideW = collapsed ? 68 : 224;

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          background: #05050f; color: #fff;
          font-family: var(--font-dm-sans), sans-serif;
          -webkit-font-smoothing: antialiased; min-height: 100vh;
        }
        .cl-shell { display: flex; min-height: 100vh; }
        .cl-main {
          flex: 1;
          margin-left: ${sideW}px;
          transition: margin-left 0.22s ease;
          display: flex; flex-direction: column; min-height: 100vh;
        }
        .cl-topbar {
          position: sticky; top: 0; z-index: 30;
          height: 58px; display: flex; align-items: center; justify-content: space-between;
          padding: 0 32px;
          background: rgba(5,5,15,0.88); backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .cl-topbar-left { display: flex; align-items: center; }
        .cl-topbar-left h1 {
          font-family: var(--font-syne), sans-serif;
          font-size: 15px; font-weight: 700; color: #fff; letter-spacing: -0.2px;
        }
        .cl-topbar-right { display: flex; align-items: center; gap: 10px; }
        .cl-topbar-btn {
          padding: 7px 16px; border-radius: 8px;
          font-size: 12px; font-weight: 500; color: #c4b5fd;
          border: 1px solid rgba(124,58,237,0.35);
          background: transparent; text-decoration: none; cursor: pointer;
          font-family: var(--font-dm-sans), sans-serif;
          display: inline-flex; align-items: center; gap: 6px;
          transition: background 0.2s;
        }
        .cl-topbar-btn:hover { background: rgba(124,58,237,0.12); }
        .cl-topbar-btn.primary {
          background: linear-gradient(135deg,#7c3aed,#4f46e5);
          border-color: transparent; color: #fff;
          box-shadow: 0 0 18px rgba(124,58,237,0.3);
        }
        .cl-topbar-btn.primary:hover { opacity: 0.9; }

        .cl-content { flex: 1; padding: 28px 32px; }

        /* ambient glow */
        .cl-glow {
          position: fixed; top: -160px; left: 60px;
          width: 500px; height: 500px; pointer-events: none; z-index: 0;
          background: radial-gradient(circle, rgba(124,58,237,0.09) 0%, transparent 70%);
        }

        @media (max-width: 768px) {
          .cl-main { margin-left: 0; }
          .cl-topbar { padding: 0 16px; }
          .cl-content { padding: 20px 16px; }
        }
        .side-menu-btn, .side-backdrop { display: none; }
        @media (max-width: 768px) {
          .side-drawer {
            transform: translateX(-100%); visibility: hidden;
            transition: transform 0.22s ease, visibility 0.22s !important;
          }
          .side-drawer.open { transform: none; visibility: visible; }
          .side-toggle { display: none !important; }
          .side-menu-btn {
            display: inline-flex; align-items: center; justify-content: center;
            width: 34px; height: 34px; margin-right: 10px; border-radius: 8px;
            background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
            color: #fff; cursor: pointer; font-size: 16px;
          }
          .side-backdrop {
            display: block; position: fixed; inset: 0; z-index: 35;
            background: rgba(0,0,0,0.6); border: 0;
          }
        }
      `}</style>

      <div className="cl-glow" aria-hidden="true" />
      <div className="cl-shell">
        <CompaniesSidebar
          collapsed={collapsed && !menuOpen}
          onToggle={() => setCollapsed(c => !c)}
          mobileOpen={menuOpen}
          onClose={() => setMenuOpen(false)}
        />
        {menuOpen && <button className="side-backdrop" onClick={() => setMenuOpen(false)} aria-label="Close menu" />}

        <div className="cl-main">
          {/* Topbar */}
          <header className="cl-topbar">
            <div className="cl-topbar-left">
              <button className="side-menu-btn" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size="1em" /></button>
              <h1>{title}</h1>
            </div>
            <div className="cl-topbar-right">
              <Link href="/companies/campaigns/new" className="cl-topbar-btn primary">
                + New campaign
              </Link>
            </div>
          </header>

          {/* Page content */}
          <main className="cl-content">{children}</main>
        </div>
      </div>
    </>
  );
}