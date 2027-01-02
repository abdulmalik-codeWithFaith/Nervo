import Link from "next/link";

// Placeholder: replace with your real Terms of Service before launch.
export default function Page() {
  return (
    <main style={{ maxWidth: 640, margin: "0 auto", padding: "64px 20px", color: "#fff", fontFamily: "var(--font-dm-sans), sans-serif", lineHeight: 1.7 }}>
      <h1>Terms of Service</h1>
      <p style={{ color: "#8b8aa6" }}>This document has not been written yet. It will be published here before launch.</p>
      <p><Link href="/" style={{ color: "#a78bfa" }}>Back to home</Link></p>
    </main>
  );
}