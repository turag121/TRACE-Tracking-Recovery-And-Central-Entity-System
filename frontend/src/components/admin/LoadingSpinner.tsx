export default function LoadingSpinner({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="flex min-h-48 items-center justify-center gap-3 text-sm font-medium text-slate-500" role="status">
      <span className="loading loading-spinner loading-md text-teal-700" />
      {label}
    </div>
  );
}
