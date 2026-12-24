
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { RequestsProvider } from "./context/RequestsContext";
import { ToastProvider } from "./context/ToastContext";
import DashboardLayout from "./layouts/DashboardLayout";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import PasswordRecovery from "./pages/PasswordRecovery";
import ResetSent from "./pages/ResetSent";
import Overview from "./pages/Overview";
import NewRequest from "./pages/NewRequest";
import RequestList from "./pages/RequestList";
import RequestDetail from "./pages/RequestDetail";
import Analytics from "./pages/Analytics";
import Registrations from "./pages/Registrations";
import UsersRoles from "./pages/UsersRoles";
import Workflows from "./pages/Workflows";
import AuditLogs from "./pages/AuditLogs";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Help from "./pages/Help";
import Notifications from "./pages/Notifications";
import ApprovalLetter from "./pages/ApprovalLetter";
import Placeholder from "./pages/Placeholder";

function App() {
  return (
    <AuthProvider>
      <RequestsProvider>
        <ToastProvider>
          <BrowserRouter>
            <Routes>
              {/* Login se pehle ke pages */}
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/recovery" element={<PasswordRecovery />} />
              <Route path="/reset-sent" element={<ResetSent />} />

              {/* Approval letter alag page hai (sidebar ke baghair) */}
              <Route path="/app/letter/:id" element={<ApprovalLetter />} />

              {/* Login ke baad ke saare pages /app ke andar */}
              <Route path="/app" element={<DashboardLayout />}>
                <Route index element={<Navigate to="overview" replace />} />
                <Route path="overview" element={<Overview />} />

                {/* Student */}
                <Route path="new-request" element={<NewRequest />} />
                <Route path="my-requests" element={<RequestList kind="mine" />} />

                {/* Authorities */}
                <Route path="queue" element={<RequestList kind="queue" />} />
                <Route path="final-approvals" element={<RequestList kind="final" />} />
                <Route path="all-requests" element={<RequestList kind="all" />} />
                <Route path="request/:id" element={<RequestDetail />} />
                <Route path="analytics" element={<Analytics />} />
                <Route path="reports" element={<Analytics />} />

                {/* University Administrator */}
                <Route path="registrations" element={<Registrations />} />
                <Route path="users" element={<UsersRoles />} />
                <Route path="workflows" element={<Workflows />} />
                <Route path="audit-logs" element={<AuditLogs />} />

                {/* IT Support Officer */}
                <Route path="tickets" element={<RequestList kind="tickets" />} />
                <Route path="history" element={<RequestList kind="history" />} />

                {/* Sab ke liye */}
                <Route path="profile" element={<Profile />} />
                <Route path="settings" element={<Settings />} />
                <Route path="help" element={<Help />} />
                <Route path="notifications" element={<Notifications />} />

                <Route path="*" element={<Placeholder />} />
              </Route>

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </RequestsProvider>
    </AuthProvider>
  );
}

export default App;
