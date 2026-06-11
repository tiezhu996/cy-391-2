import { Bar, BarChart, CartesianGrid, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { NATIONAL_MONTH_AVERAGE } from "../constants/emission";
import { useCarbonStore } from "../stores/carbonStore";
import { categoryTotals, currentLevel, filterByMonth, getRecentMonths, monthlyTrend, totalEmission, trend } from "../utils/analytics";
import { Card } from "./ui";

function formatMonth(month: string) {
  const [y, m] = month.split("-");
  return `${y} 年 ${parseInt(m)} 月`;
}

function shiftMonth(month: string, delta: number) {
  const [y, m] = month.split("-").map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export function Dashboard() {
  const records = useCarbonStore((s) => s.records);
  const selectedMonth = useCarbonStore((s) => s.selectedMonth);
  const setSelectedMonth = useCarbonStore((s) => s.setSelectedMonth);
  const monthRecords = filterByMonth(records, selectedMonth);
  const total = totalEmission(monthRecords);
  const level = currentLevel(total);
  const categoryData = categoryTotals(monthRecords);
  const recentMonths = getRecentMonths(6);
  const monthlyData = monthlyTrend(records, recentMonths);
  return <div className="space-y-4">
    <div className="flex items-center justify-between">
      <h2 className="text-lg font-semibold">数据概览</h2>
      <div className="flex items-center gap-2">
        <button onClick={() => setSelectedMonth(shiftMonth(selectedMonth, -1))} className="rounded-md border border-slate-200 px-3 py-1 text-sm hover:bg-slate-50">上月</button>
        <span className="min-w-28 text-center text-sm font-medium">{formatMonth(selectedMonth)}</span>
        <button onClick={() => setSelectedMonth(shiftMonth(selectedMonth, 1))} className="rounded-md border border-slate-200 px-3 py-1 text-sm hover:bg-slate-50">下月</button>
      </div>
    </div>
    <div className="grid gap-4 lg:grid-cols-3">
      <Card><p className="text-sm text-slate-500">本月排放</p><strong className="text-3xl">{total} kg</strong><p className={level.color}>等级：{level.name}</p><p className="text-sm text-slate-500">全国人均月参考 {NATIONAL_MONTH_AVERAGE} kg</p></Card>
      <Card className="lg:col-span-2"><h2 className="mb-2 font-semibold">日趋势</h2><ResponsiveContainer height={220}><LineChart data={trend(monthRecords)}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="date" /><YAxis /><Tooltip /><Line dataKey="emission" stroke="#047857" strokeWidth={2} /></LineChart></ResponsiveContainer></Card>
      <Card className="lg:col-span-3"><h2 className="mb-2 font-semibold">近半年每月总排放</h2><ResponsiveContainer height={200}><BarChart data={monthlyData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Bar dataKey="emission" fill="#0f766e" /></BarChart></ResponsiveContainer></Card>
      <Card className="lg:col-span-2"><h2 className="mb-2 font-semibold">类别排放</h2><ResponsiveContainer height={240}><BarChart data={categoryData}><XAxis dataKey="category" /><YAxis /><Tooltip /><Bar dataKey="emission" stackId="a" fill="#0f766e" /></BarChart></ResponsiveContainer></Card>
      <Card><h2 className="mb-2 font-semibold">排放占比</h2><ResponsiveContainer height={240}><PieChart><Pie data={categoryData} dataKey="emission" nameKey="category" fill="#10b981" label /></PieChart></ResponsiveContainer></Card>
    </div>
  </div>;
}
