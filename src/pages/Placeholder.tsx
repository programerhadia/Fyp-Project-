
import { useLocation } from "react-router-dom";
import Card from "../components/Card";
import { useAuth } from "../context/AuthContext";
import { MENUS } from "../data/roles";

export default function Placeholder() {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const label = user ? MENUS[user.role].find((m) => m.path === pathname)?.label : undefined;

  return (
    <>
      <h1 className="text-3xl font-bold">{label ?? "Page"}</h1>
      <p className="mb-6 mt-1 text-muted">Ye screen abhi banni baqi hai.</p>
      <Card>
        <p className="text-muted">Path: {pathname}</p>
      </Card>
    </>
  );
}
