
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  if (!user) return null;

  const box = "rounded-xl border border-line bg-white px-4 py-2.5 text-sm";
  const label = "mb-1.5 mt-4 block text-xs font-medium";

  return (
    <>
      <PageHeader title="Profile" subtitle="Your account details." />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Personal details">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#94525A] text-xl font-semibold text-white">
              {user.initials}
            </div>
            <div>
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-muted">{user.role === "Student" ? "23211101077 · BSCS" : "Staff · Computer Science"}</p>
            </div>
          </div>
          <label className={label}>Role</label>
          <div className={box}>{user.role}</div>
          <label className={label}>Email</label>
          <div className={box}>{user.email}</div>
          <label className={label}>Department</label>
          <div className={box}>Computer Science</div>
        </Card>

        <Card title="Account security">
          <p className="mb-4 text-sm text-muted">
            Passwords must be unique and private. The University Administrator verifies identity before authorizing password recovery.
          </p>
          <Link to="/recovery" className="inline-flex rounded-xl border border-line bg-white px-4 py-2 text-sm font-semibold hover:bg-brand-tint">
            Password recovery flow
          </Link>
        </Card>
      </div>
    </>
  );
}
