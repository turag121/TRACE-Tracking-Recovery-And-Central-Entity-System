"use client";

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Confirm",
  destructive = false,
  loading = false,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  destructive?: boolean;
  loading?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  if (!open) return null;
  return (
    <div className="modal modal-open z-[60]" role="dialog" aria-modal="true">
      <button type="button" className="modal-backdrop" aria-label="Cancel" onClick={onCancel} />
      <div className="modal-box rounded-2xl bg-white p-7 text-slate-900">
        <h2 className="text-xl font-extrabold">{title}</h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">{message}</p>
        <div className="mt-7 flex justify-end gap-3">
          <button type="button" className="btn rounded-xl" onClick={onCancel} disabled={loading}>Cancel</button>
          <button
            type="button"
            className={`btn rounded-xl border-0 text-white ${destructive ? "bg-red-600 hover:bg-red-700" : "bg-teal-700 hover:bg-teal-800"}`}
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? <span className="loading loading-spinner loading-sm" /> : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
