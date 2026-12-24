// Fixed English month names keep server and browser output identical, which
// avoids hydration mismatches from locale-dependent formatting.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatYearMonth(value: string): string {
  if (value === "present") return "Present";
  const [year, month] = value.split("-").map(Number);
  if (!year) return value;
  return month ? `${MONTHS[month - 1]} ${year}` : String(year);
}

export function formatRange(start: string, end: string): string {
  return `${formatYearMonth(start)} — ${formatYearMonth(end)}`;
}

export function formatDate(value: string): string {
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month) return value;
  return `${MONTHS[month - 1]} ${day ? `${day}, ` : ""}${year}`;
}

/** Fractional year, so a timeline can place "2023-06" between 2023 and 2024. */
export function toYearFraction(value: string, now: Date): number {
  if (value === "present") return now.getFullYear() + now.getMonth() / 12;
  const [year, month] = value.split("-").map(Number);
  return year + ((month || 1) - 1) / 12;
}

export function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function initials(name: string): string {
  const parts = name.replace(/[{}]/g, "").split(/[\s_]+/).filter(Boolean);
  return (parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "");
}
