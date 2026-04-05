"use client";

import { useEffect, useState } from "react";
import { Users, UserPlus, MessageSquare, Zap, ArrowUpRight, ArrowDownRight, TrendingUp, Clock } from "lucide-react";
import { BarChartClientes, DonutChartClientes } from "@/components/DashboardCharts";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import type { Client } from "@/types/client";

const STORAGE_KEY = "crm-clientes";
const MESSAGES_KEY = "crm-mensajes-count";

// ── Helpers ───────────────────────────────────────────────────────────────────
function parseDate(iso: string): Date {
  return new Date(iso + "T00:00:00");
}

function formatDate(iso: string): string {
  if (!iso) return "—";
  return parseDate(iso).toLocaleDateString("es-EC", {
    day: "numeric", month: "short", year: "numeric",
  });
}

function daysAgo(iso: string): number {
  const diff = Date.now() - parseDate(iso).getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) return "593" + digits.slice(1);
  if (digits.length < 11) return "593" + digits;
  return digits;
}

function buildWhatsAppUrl(phone: string): string {
  const number = normalizePhone(phone);
  return number ? `https://wa.me/${number}` : "https://wa.me/";
}

// Últimos 6 meses dinámicos
function getLast6Months(): { year: number; month: number; label: string }[] {
  const now = new Date();
  return Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
    return {
      year: d.getFullYear(),
      month: d.getMonth(),
      label: d.toLocaleDateString("es-EC", { month: "short" }),
    };
  });
}

// ── Componente principal ──────────────────────────────────────────────────────
export default function Dashboard() {
  const [clients, setClients] = useState<Client[]>([]);
  const [messageCount, setMessageCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const count  = parseInt(localStorage.getItem(MESSAGES_KEY) || "0");
    if (stored) {
      try { setClients(JSON.parse(stored)); } catch { /* vacío */ }
    }
    setMessageCount(count);
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // ── Cálculos de estadísticas ─────────────────────────────────────────────
  const now = new Date();
  const totalClients = clients.length;

  const newThisMonth = clients.filter((c) => {
    const d = c.createdAt || c.ultimoContacto;
    if (!d) return false;
    const date = parseDate(d);
    return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
  }).length;

  const activeCount = clients.filter((c) => c.estado === "activo").length;
  const responseRate = totalClients > 0 ? Math.round((activeCount / totalClients) * 100) : 0;

  // ── Datos para gráficos ──────────────────────────────────────────────────
  const months = getLast6Months();
  const barData = months.map(({ year, month, label }) => ({
    mes: label,
    clientes: clients.filter((c) => {
      const d = c.createdAt || c.ultimoContacto;
      if (!d) return false;
      const date = parseDate(d);
      return date.getFullYear() === year && date.getMonth() === month;
    }).length,
  }));

  const donutData = [
    { name: "Activos",    value: clients.filter((c) => c.estado === "activo").length,    color: "#10b981" },
    { name: "Prospectos", value: clients.filter((c) => c.estado === "prospecto").length,  color: "#3b82f6" },
    { name: "Inactivos",  value: clients.filter((c) => c.estado === "inactivo").length,   color: "#94a3b8" },
  ];

  // ── Requieren atención (sin contacto hace +7 días) ───────────────────────
  const needsAttention = clients
    .filter((c) => c.ultimoContacto && daysAgo(c.ultimoContacto) > 7)
    .sort((a, b) => a.ultimoContacto!.localeCompare(b.ultimoContacto!));

  // ── Últimos 5 clientes agregados ─────────────────────────────────────────
  const latestClients = [...clients]
    .sort((a, b) => {
      const dA = a.createdAt || a.ultimoContacto || "";
      const dB = b.createdAt || b.ultimoContacto || "";
      return dB.localeCompare(dA);
    })
    .slice(0, 5);

  // ── Tarjetas de stats ────────────────────────────────────────────────────
  const stats = [
    {
      label: "Total de clientes",
      value: totalClients.toString(),
      sub: "registrados en el CRM",
      icon: Users,
      color: "bg-blue-500",
      light: "bg-blue-50",
      text: "text-blue-600",
      trend: null,
    },
    {
      label: "Clientes nuevos",
      value: newThisMonth.toString(),
      sub: "agregados este mes",
      icon: UserPlus,
      color: "bg-violet-500",
      light: "bg-violet-50",
      text: "text-violet-600",
      trend: null,
    },
    {
      label: "Mensajes generados",
      value: messageCount.toString(),
      sub: "con IA en total",
      icon: MessageSquare,
      color: "bg-emerald-500",
      light: "bg-emerald-50",
      text: "text-emerald-600",
      trend: null,
    },
    {
      label: "Clientes activos",
      value: `${responseRate}%`,
      sub: `${activeCount} de ${totalClients} clientes`,
      icon: Zap,
      color: "bg-amber-500",
      light: "bg-amber-50",
      text: "text-amber-600",
      trend: responseRate >= 60,
    },
  ];

  const STATUS_LABELS: Record<string, string> = {
    activo: "Activo", prospecto: "Prospecto", inactivo: "Inactivo",
  };
  const STATUS_COLORS: Record<string, string> = {
    activo: "bg-emerald-100 text-emerald-700",
    prospecto: "bg-amber-100 text-amber-700",
    inactivo: "bg-slate-100 text-slate-600",
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-500 mt-1">Resumen en tiempo real de tu CRM.</p>
      </div>

      {/* Tarjetas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
              <div className="flex items-start justify-between mb-4">
                <div className={`${stat.light} rounded-xl p-2.5`}>
                  <Icon size={20} className={stat.text} />
                </div>
                {stat.trend !== null && (
                  <span className={`flex items-center gap-0.5 text-sm font-semibold ${stat.trend ? "text-emerald-600" : "text-red-500"}`}>
                    {stat.trend ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
                    {stat.trend ? "Bien" : "Bajo"}
                  </span>
                )}
              </div>
              <p className="text-3xl font-bold text-slate-800">{stat.value}</p>
              <p className="text-slate-800 text-sm font-medium mt-1">{stat.label}</p>
              <p className="text-slate-400 text-xs mt-0.5">{stat.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-semibold text-slate-800">Clientes nuevos por mes</h2>
              <p className="text-slate-400 text-sm mt-0.5">Últimos 6 meses</p>
            </div>
            {newThisMonth > 0 && (
              <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg">
                <TrendingUp size={14} />
                <span className="text-xs font-semibold">{newThisMonth} este mes</span>
              </div>
            )}
          </div>
          <BarChartClientes data={barData} />
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <div className="mb-6">
            <h2 className="font-semibold text-slate-800">Clientes por estado</h2>
            <p className="text-slate-400 text-sm mt-0.5">Distribución actual</p>
          </div>
          {totalClients === 0 ? (
            <div className="h-[220px] flex items-center justify-center text-slate-400 text-sm">
              Sin clientes aún
            </div>
          ) : (
            <DonutChartClientes data={donutData} />
          )}
          <div className="grid grid-cols-3 gap-2 mt-2">
            {donutData.map((item) => (
              <div key={item.name} className="text-center">
                <div className="w-2 h-2 rounded-full mx-auto mb-1" style={{ backgroundColor: item.color }} />
                <p className="text-base font-bold text-slate-800">{item.value}</p>
                <p className="text-xs text-slate-500">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fila inferior: Requieren atención + Últimos clientes */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Requieren atención */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
            <Clock size={16} className="text-amber-500" />
            <h2 className="font-semibold text-slate-800">Requieren atención</h2>
            {needsAttention.length > 0 && (
              <span className="ml-auto bg-amber-100 text-amber-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                {needsAttention.length}
              </span>
            )}
          </div>

          {needsAttention.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <p className="text-emerald-600 font-medium text-sm">¡Todo al día!</p>
              <p className="text-slate-400 text-xs mt-1">Todos los clientes tienen contacto reciente.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-50">
              {needsAttention.slice(0, 6).map((client) => {
                const days = daysAgo(client.ultimoContacto);
                return (
                  <div key={client.id} className="px-6 py-3.5 flex items-center gap-3 hover:bg-slate-50 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-bold text-sm shrink-0">
                      {client.nombre.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-800 truncate">{client.nombre}</p>
                      <p className="text-xs text-slate-500 truncate">
                        {client.empresa || client.email} · hace {days} día{days !== 1 ? "s" : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_COLORS[client.estado]}`}>
                        {STATUS_LABELS[client.estado]}
                      </span>
                      {normalizePhone(client.telefono) && (
                        <a
                          href={buildWhatsAppUrl(client.telefono)}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Contactar por WhatsApp"
                          className="p-1.5 rounded-lg transition-colors hover:bg-green-50"
                          style={{ color: "#25D366" }}
                        >
                          <WhatsAppIcon size={15} />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          {needsAttention.length > 6 && (
            <div className="px-6 py-3 border-t border-slate-50">
              <a href="/clientes" className="text-blue-600 text-xs hover:underline">
                Ver {needsAttention.length - 6} más en Clientes →
              </a>
            </div>
          )}
        </div>

        {/* Últimos 5 clientes */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800">Últimos clientes agregados</h2>
            <a href="/clientes" className="text-blue-600 text-sm hover:underline">Ver todos</a>
          </div>

          {latestClients.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <p className="text-slate-500 text-sm">Aún no hay clientes.</p>
              <a href="/clientes" className="text-blue-600 text-sm hover:underline mt-1 inline-block">
                Agregar el primero →
              </a>
            </div>
          ) : (
            <div className="divide-y divide-slate-50">
              {latestClients.map((client) => (
                <div key={client.id} className="px-6 py-3.5 flex items-center gap-3 hover:bg-slate-50 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm shrink-0">
                    {client.nombre.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{client.nombre}</p>
                    <p className="text-xs text-slate-500 truncate">{client.empresa || client.email}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_COLORS[client.estado]}`}>
                      {STATUS_LABELS[client.estado]}
                    </span>
                    <p className="text-xs text-slate-400 mt-1">
                      {formatDate(client.createdAt || client.ultimoContacto)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
