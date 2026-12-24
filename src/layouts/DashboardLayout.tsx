
import { Link, Navigate, Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { useAuth } from "../context/AuthContext";

export default function DashboardLayout() {
  const { user } = useAuth();

  
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <main className="flex-1 px-8 py-6">
          <Outlet /> 
        </main>
        <footer className="py-6 text-center text-xs text-muted">
          © 2026 Approval Hub · <Link to="/app/help" className="hover:text-ink">Help</Link> · Privacy · Terms
        </footer>
      </div>
    </div>
  );
}
