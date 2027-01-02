import CandidateLayout from "@/components/dashboard/CandidateLayout";

// Applies the login guard, sidebar and top bar to every /dashboard page.
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <CandidateLayout>{children}</CandidateLayout>;
}