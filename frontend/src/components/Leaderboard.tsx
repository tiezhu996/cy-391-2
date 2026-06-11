import { useCarbonStore } from "../stores/carbonStore";
import { filterByMonth } from "../utils/analytics";
import { Card } from "./ui";

export function Leaderboard() {
  const records = useCarbonStore((s) => s.records);
  const selectedMonth = useCarbonStore((s) => s.selectedMonth);
  const monthRecords = filterByMonth(records, selectedMonth);
  const rows = [...monthRecords].sort((a, b) => a.emission - b.emission).slice(0, 8);
  const [y, m] = selectedMonth.split("-");
  return <Card><h2 className="mb-2 text-lg font-semibold">{y} 年 {parseInt(m)} 月低碳榜</h2><ol className="space-y-2">{rows.map((r) => <li className="flex justify-between text-sm" key={r.id}><span>{r.date} · {r.label}</span><span>{r.emission.toFixed(2)} kg</span></li>)}</ol></Card>;
}
