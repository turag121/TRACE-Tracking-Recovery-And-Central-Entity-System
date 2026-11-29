export default function DashboardCard({
  title,
  value,
  description,
  accent = "teal",
}: {
  title: string;
  value: number | string;
  description: string;
  accent?: "teal" | "blue" | "amber" | "red";
}) {
  const accents = {
    teal: "bg-teal-50 text-teal-700",
    blue: "bg-sky-50 text-sky-700",
    amber: "bg-amber-50 text-amber-700",
    red: "bg-red-50 text-red-700",
  };
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className={`grid size-10 place-items-center rounded-xl ${accents[accent]}`}>
        <span className="text-lg font-black">{String(value).slice(0, 2)}</span>
      </div>
      <p className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950">{value}</p>
      <h2 className="mt-1 text-sm font-bold text-slate-800">{title}</h2>
      <p className="mt-2 text-xs leading-5 text-slate-500">{description}</p>
    </article>
  );
}
