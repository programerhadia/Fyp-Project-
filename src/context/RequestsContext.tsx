
import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { Category, RequestItem, Role, TimelineStep } from "../types";
import { REQUESTS } from "../data/requests";
import { CHAINS } from "../data/workflows";
import { stamp, today } from "../utils/format";

type Action = "approve" | "return" | "reject";

interface RequestsValue {
  requests: RequestItem[];
  addRequest: (p: { student: string; text: string; category: Category; confidence: number; attachment?: string }) => RequestItem;
  decide: (id: string, action: Action, by: Role, comment?: string, forwardTo?: Role) => void;
  complete: (id: string) => void;
  withdraw: (id: string) => void;
  resubmit: (id: string, text: string) => void;
}

const RequestsContext = createContext<RequestsValue | null>(null);

const step = (label: string): TimelineStep => ({ label, date: stamp() });

export function RequestsProvider({ children }: { children: ReactNode }) {
  const [requests, setRequests] = useState<RequestItem[]>(REQUESTS);

  const update = (id: string, fn: (r: RequestItem) => RequestItem) =>
    setRequests((prev) => prev.map((r) => (r.id === id ? fn(r) : r)));

  const addRequest: RequestsValue["addRequest"] = ({ student, text, category, confidence, attachment }) => {
    const maxId = Math.max(...requests.map((r) => parseInt(r.id.replace("#", ""), 10)));
    const item: RequestItem = {
      id: `#${maxId + 1}`,
      category,
      summary: text.length > 80 ? text.slice(0, 77) + "..." : text,
      student,
      assignedTo: "HOD",
      status: "Pending",
      submitted: today(),
      attachment,
      confidence,
      timeline: [step("Submitted by student"), step(`AI classified as ${category}`), step("Routed to HOD")],
    };
    setRequests((prev) => [item, ...prev]);
    return item;
  };

  const decide: RequestsValue["decide"] = (id, action, by, comment, forwardTo) =>
    update(id, (r) => {
      if (action === "return") {
        return { ...r, status: "Returned", assignedTo: "Student", note: comment, timeline: [...r.timeline, step(`Returned by ${by}`)] };
      }
      if (action === "reject") {
        return { ...r, status: "Rejected", assignedTo: "Closed", note: comment, timeline: [...r.timeline, step(`Rejected by ${by}`)] };
      }
     
      const chain = CHAINS[r.category];
      const idx = chain.indexOf(by);
      const next: Role | undefined = forwardTo ?? (idx >= 0 ? chain[idx + 1] : undefined);
      const timeline = [...r.timeline, step(`Approved by ${by}`)];
      if (next) {
        return {
          ...r,
          assignedTo: next,
          status: next === "IT Support Officer" ? "Pending" : "In review",
          note: comment,
          timeline: [...timeline, step(`Waiting for ${next}`)],
        };
      }
      return { ...r, assignedTo: "Closed", status: "Approved", note: comment, timeline };
    });

  const complete = (id: string) =>
    update(id, (r) => ({ ...r, status: "Completed", timeline: [...r.timeline, step("Completed by IT Support Officer")] }));

  const withdraw = (id: string) =>
    update(id, (r) => ({ ...r, status: "Rejected", assignedTo: "Closed", timeline: [...r.timeline, step("Withdrawn by student")] }));

  const resubmit = (id: string, text: string) =>
    update(id, (r) => ({
      ...r,
      summary: text,
      status: "Pending",
      assignedTo: "HOD",
      note: undefined,
      timeline: [...r.timeline, step("Resubmitted by student"), step("Routed to HOD")],
    }));

  return (
    <RequestsContext.Provider value={{ requests, addRequest, decide, complete, withdraw, resubmit }}>
      {children}
    </RequestsContext.Provider>
  );
}

export function useRequests() {
  const ctx = useContext(RequestsContext);
  if (!ctx) throw new Error("useRequests ko RequestsProvider ke andar use karein");
  return ctx;
}
