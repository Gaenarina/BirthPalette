export default function EmptyCard({ label, type = "light" }: { label: string; type?: "light" | "dark" }) {
  return (
    <div className={`empty-card ${type === "dark" ? "empty-dark" : ""}`}>
      <span className="h-2 w-2 rounded-full bg-current opacity-40" />
      <span>{label}</span>
    </div>
  );
}
