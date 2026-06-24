import { AdminDashboard } from "@/components/admin-dashboard";

export const metadata = {
  title: "Admin Dashboard"
};

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[var(--grain)] px-4 py-10">
      <AdminDashboard />
    </main>
  );
}
