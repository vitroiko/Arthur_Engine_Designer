export type VersionStatus = "approved" | "experimental" | "archived";

export interface VersionEntry {
  id: string;
  title: string;
  author: string;
  createdAt: string;
  status: VersionStatus;
  component: () => Promise<{ default: React.ComponentType }>;
}

const registry: VersionEntry[] = [
  {
    id: "base-v1",
    title: "Base Layout (Approved)",
    author: "team",
    createdAt: "2026-05-18",
    status: "approved",
    component: () => import("../base/BaseLayout"),
  },
];

export function getRegistry(): VersionEntry[] {
  return registry;
}

export function getVersion(id: string): VersionEntry | undefined {
  return registry.find((v) => v.id === id);
}

export function getApprovedVersion(): VersionEntry | undefined {
  return registry.find((v) => v.status === "approved");
}

export function registerVersion(entry: VersionEntry): void {
  if (registry.find((v) => v.id === entry.id)) {
    throw new Error(`Version "${entry.id}" is already registered.`);
  }
  registry.push(entry);
}
