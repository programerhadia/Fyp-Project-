# Approval Hub – frontend (src folder ka naqsha)

Chalane ke liye: `npm run dev` (browser: http://localhost:5173/). Check ke liye: `npm run build`.

Demo login (koi bhi password): sana.ali@ · dr.ayesha@ · ms.nida@ · dr.sadia@ · dr.nasreen@ · mr.bilal@ `lcwu.edu.pk`
(Login page par "Demo accounts" par click karke bhi dikhta hai.)

## Kaun si cheez kahan badalni hai

| Kaam | File |
|---|---|
| Nakli requests (ID, status, timeline) | `data/requests.ts` |
| Roles, demo users, sidebar ka menu | `data/roles.ts` |
| Har category ka approval chain | `data/workflows.ts` |
| Notifications, users, audit logs, charts, help ke sawal | `data/admin.ts` |
| Landing page ka text aur FAQ | `data/landing.ts` |
| Rang aur fonts | `../tailwind.config.js` |
| Nakli AI (category pehchanna) | `utils/fakeAi.ts` |
| Raaste (kaun sa page kis address par) | `App.tsx` |

## Folders

- `components/` chhote dubbe: Button, StatusBadge, Card, Sidebar, Header, Modal, tables, charts, form boxes.
- `layouts/` DashboardLayout (sidebar + header + page) aur AuthLayout (login ka gulabi card).
- `pages/` har screen ek file: Landing, Login, SignUp, PasswordRecovery, ResetSent, Overview, NewRequest, RequestList (queue, final approvals, all, tickets, history, my requests), RequestDetail, Analytics (reports), Registrations, UsersRoles, Workflows, AuditLogs, Profile, Settings, Help, Notifications, ApprovalLetter.
- `context/` AuthContext (kaun login hai), RequestsContext (saari requests aur approve/return/reject), ToastContext (chhota "ho gaya" message).
- `types/` data ki shakal (Role, Status, RequestItem...).
- `utils/` chhote helper (waqt, nakli AI).

## Backend se jodte waqt (baad mein)

Abhi sab data `data/` mein nakli hai. Jahan asli API lagani hai:

| Jagah | Abhi | Baad mein (Django API) |
|---|---|---|
| `context/AuthContext.tsx` `loginByEmail` | demo emails | `POST /api/login/` (email, password) -> token, role |
| `context/RequestsContext.tsx` `requests` | `data/requests.ts` | `GET /api/requests/` |
| `addRequest` | state mein jodta hai | `POST /api/requests/` |
| `decide` (approve/return/reject) | state badalta hai | `POST /api/requests/<id>/decision/` |
| `complete`, `withdraw`, `resubmit` | state badalta hai | `POST /api/requests/<id>/complete/` ... |
| `utils/fakeAi.ts` `analyse` | lafzon se andaza | `POST /api/ai/analyse/` (FastAPI) |
| `pages/Registrations.tsx` | `data/admin.ts` | `GET/POST /api/registrations/` |
| `pages/AuditLogs.tsx` | `data/admin.ts` | `GET /api/audit-logs/` |

Is waqt data page reload par wapas shuru ho jata hai (kyunke backend nahi hai). Login sirf tab bacha rehta hai (sessionStorage).
