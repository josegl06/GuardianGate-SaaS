import type { User } from "@/contexts/auth-context";

export const users: User[] = [
  {
    id: "user-1",
    name: "Alex Johnson",
    email: "alex.johnson@superadmin.com",
    avatar: "https://picsum.photos/seed/101/100/100",
    role: "superadmin",
  },
  {
    id: "user-2",
    name: "Samantha Miller",
    email: "s.miller@innovateinc.com",
    avatar: "https://picsum.photos/seed/102/100/100",
    role: "company_admin",
    companyId: "comp-1",
  },
];

export type Company = {
  id: string;
  name: string;
  admin: string;
  status: "active" | "inactive" | "trial";
  plan: "basic" | "premium" | "enterprise";
  employees: number;
};

export const companies: Company[] = [
  {
    id: "comp-1",
    name: "Innovate Inc.",
    admin: "Samantha Miller",
    status: "active",
    plan: "premium",
    employees: 58,
  },
  {
    id: "comp-2",
    name: "Solutions Corp.",
    admin: "David Chen",
    status: "trial",
    plan: "basic",
    employees: 12,
  },
  {
    id: "comp-3",
    name: "Logistics Pro",
    admin: "Maria Garcia",
    status: "active",
    plan: "enterprise",
    employees: 230,
  },
  {
    id: "comp-4",
    name: "SecureTrans",
    admin: "James Brown",
    status: "inactive",
    plan: "premium",
    employees: 75,
  },
  {
    id: "comp-5",
    name: "QuantumLeap",
    admin: "Priya Patel",
    status: "active",
    plan: "basic",
    employees: 34,
  },
];

export type AccessLog = {
  id: string;
  timestamp: Date;
  person: string;
  type: "employee" | "driver" | "visitor";
  access: "granted" | "denied";
  point: string;
  vehicleId?: string;
};

export const accessLogs: AccessLog[] = Array.from({ length: 50 }, (_, i) => {
  const types: AccessLog['type'][] = ["employee", "driver", "visitor"];
  const people = ["John Doe", "Jane Smith", "Peter Jones", "Mary Williams", "Chris Green"];
  const vehicles = ["TR-123", "TR-456", "TR-789", undefined];
  
  return {
    id: `log-${i + 1}`,
    timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
    person: people[Math.floor(Math.random() * people.length)],
    type: types[Math.floor(Math.random() * types.length)],
    access: Math.random() > 0.1 ? "granted" : "denied",
    point: `Gate ${Math.ceil(Math.random() * 3)}`,
    vehicleId: vehicles[Math.floor(Math.random() * vehicles.length)],
  };
});
