"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

export type BarData  = { mes: string; clientes: number };
export type DonutData = { name: string; value: number; color: string };

function BarTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-slate-100 shadow-lg rounded-xl px-4 py-2.5">
        <p className="text-xs text-slate-500 mb-0.5">{label}</p>
        <p className="text-sm font-bold text-slate-800">{payload[0].value} clientes</p>
      </div>
    );
  }
  return null;
}

function PieTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-slate-100 shadow-lg rounded-xl px-4 py-2.5">
        <p className="text-xs text-slate-500 mb-0.5">{payload[0].name}</p>
        <p className="text-sm font-bold text-slate-800">{payload[0].value} clientes</p>
      </div>
    );
  }
  return null;
}

export function BarChartClientes({ data }: { data: BarData[] }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} barSize={32}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
        <XAxis dataKey="mes" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={28} allowDecimals={false} />
        <Tooltip content={<BarTooltip />} cursor={{ fill: "#f8fafc", radius: 8 }} />
        <Bar dataKey="clientes" fill="#3b82f6" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function DonutChartClientes({ data }: { data: DonutData[] }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  return (
    <div className="relative">
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-2xl font-bold text-slate-800">{total}</span>
        <span className="text-xs text-slate-500">total</span>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={65} outerRadius={90} paddingAngle={3} dataKey="value" labelLine={false}>
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.color} stroke="none" />
            ))}
          </Pie>
          <Tooltip content={<PieTooltip />} />
          <Legend iconType="circle" iconSize={8} formatter={(value) => (
            <span style={{ fontSize: 12, color: "#64748b" }}>{value}</span>
          )} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
