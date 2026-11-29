export default function StatusBadge({
  status,
  active,
}: {
  status?: string;
  active?: boolean;
}) {
  const value = status || (active ? "ACTIVE" : "INACTIVE");
  const normalized = value.toUpperCase();
  const style =
    ["ACTIVE", "FOUND", "VERIFIED", "TRUE"].includes(normalized)
      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
      : ["PENDING", "ACTIVE_REQUEST"].includes(normalized)
        ? "border-amber-200 bg-amber-50 text-amber-700"
        : ["REJECTED", "CLOSED", "INACTIVE", "FALSE"].includes(normalized)
          ? "border-red-200 bg-red-50 text-red-700"
          : "border-sky-200 bg-sky-50 text-sky-700";
  return (
    <span className={`badge rounded-md border px-2.5 py-3 text-[11px] font-bold ${style}`}>
      {normalized}
    </span>
  );
}
