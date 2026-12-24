
import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { Role, UserInfo } from "../types";
import { DEMO_USERS, ROLES } from "../data/roles";

interface AuthValue {
  user: UserInfo | null;
  login: (role: Role) => void;
  loginByEmail: (email: string) => boolean; 
  logout: () => void;
}

const AuthContext = createContext<AuthValue | null>(null);

const KEY = "approval-hub-role"; 
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserInfo | null>(() => {
    const saved = sessionStorage.getItem(KEY) as Role | null;
    return saved ? DEMO_USERS[saved] ?? null : null;
  });

  const login = (role: Role) => {
    sessionStorage.setItem(KEY, role);
    setUser(DEMO_USERS[role]);
  };

  // Email likha ho to us se demo user dhoondo (password abhi check nahi hota)
  const loginByEmail = (email: string) => {
    const wanted = email.trim().toLowerCase();
    const role = ROLES.find((r) => DEMO_USERS[r].email === wanted);
    if (!role) return false;
    login(role);
    return true;
  };

  const logout = () => {
    sessionStorage.removeItem(KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, loginByEmail, logout }}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth ko AuthProvider ke andar use karein");
  return ctx;
}
