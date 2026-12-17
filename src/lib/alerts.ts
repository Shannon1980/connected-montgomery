export type Severity = "emergency" | "warning" | "info";

export type Alert = { id: string; severity: Severity; title: string; body: string; issued: string };

const RANK: Record<Severity, number> = { emergency: 0, warning: 1, info: 2 };

/** Most severe first, then newest first. */
export function sortAlerts(alerts: Alert[]): Alert[] {
  return [...alerts].sort((a, b) => RANK[a.severity] - RANK[b.severity] || Date.parse(b.issued) - Date.parse(a.issued));
}
