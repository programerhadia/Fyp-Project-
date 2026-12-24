
import Card from "./Card";

interface BarChartProps {
  title: string;
  labels: string[];
  values: number[];
}

export default function BarChart({ title, labels, values }: BarChartProps) {
  const max = Math.max(...values);
  return (
    <Card title={title}>
      <div className="flex h-44 items-end gap-4 border-b border-line px-2">
        {values.map((v, i) => (
          <div key={labels[i]} className="flex flex-1 flex-col items-center justify-end">
            <span className="mb-1 text-xs text-muted">{v}</span>
            <div className="w-full max-w-16 rounded-t-md bg-[#94525A]" style={{ height: `${(v / max) * 130}px` }} />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-4 px-2">
        {labels.map((l) => (
          <span key={l} className="flex-1 text-center text-xs text-muted">{l}</span>
        ))}
      </div>
    </Card>
  );
}
