"use client";

import { useEffect, useState } from "react";
import { Search, Plus, Pencil, Trash2, Mail, Phone, AlertCircle, Sparkles } from "lucide-react";
import ClientModal from "@/components/ClientModal";
import MessageModal from "@/components/MessageModal";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import type { Client, ClientStatus } from "@/types/client";

// ── Helpers de WhatsApp ───────────────────────────────────────────────────────
function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) return "593" + digits.slice(1);
  if (digits.length < 11) return "593" + digits;
  return digits;
}

function buildWhatsAppUrl(phone: string, message?: string): string {
  const number = normalizePhone(phone);
  const base = number ? `https://wa.me/${number}` : "https://wa.me/";
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

function hasValidPhone(phone: string): boolean {
  return normalizePhone(phone).length >= 10;
}

// ── Datos de ejemplo ─────────────────────────────────────────────────────────
const SAMPLE_CLIENTS: Client[] = [
  {
    id: "1",
    nombre: "María García",
    email: "maria.garcia@boutique.ec",
    telefono: "+593 99 123 4567",
    empresa: "Boutique Floral",
    estado: "activo",
    ultimoContacto: "2026-04-03",
    createdAt: "2026-04-03",
  },
  {
    id: "2",
    nombre: "Carlos Mendoza",
    email: "carlos@techsolutions.ec",
    telefono: "+593 98 765 4321",
    empresa: "TechSolutions EC",
    estado: "prospecto",
    ultimoContacto: "2026-04-01",
    createdAt: "2026-04-01",
  },
  {
    id: "3",
    nombre: "Laura Jiménez",
    email: "laura@consultora.ec",
    telefono: "+593 99 234 5678",
    empresa: "Consultora LJ",
    estado: "activo",
    ultimoContacto: "2026-03-28",
    createdAt: "2026-03-10",
  },
  {
    id: "4",
    nombre: "Roberto Sánchez",
    email: "roberto@construye.ec",
    telefono: "+593 98 345 6789",
    empresa: "Construcciones RS",
    estado: "inactivo",
    ultimoContacto: "2026-03-15",
    createdAt: "2026-02-20",
  },
  {
    id: "5",
    nombre: "Ana Torres",
    email: "ana@disenoat.ec",
    telefono: "+593 99 456 7890",
    empresa: "Diseño AT Studio",
    estado: "activo",
    ultimoContacto: "2026-04-02",
    createdAt: "2026-02-05",
  },
];

const STORAGE_KEY = "crm-clientes";

// ── Helpers ───────────────────────────────────────────────────────────────────
function formatDate(iso: string): string {
  if (!iso) return "—";
  // Agrega T00:00:00 para evitar problemas de zona horaria
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("es-EC", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// ── Badge de estado ───────────────────────────────────────────────────────────
const STATUS_STYLES: Record<ClientStatus, string> = {
  activo:    "bg-emerald-100 text-emerald-700",
  prospecto: "bg-amber-100   text-amber-700",
  inactivo:  "bg-slate-100   text-slate-600",
};

const STATUS_LABELS: Record<ClientStatus, string> = {
  activo: "Activo",
  prospecto: "Prospecto",
  inactivo: "Inactivo",
};

// ── Componente principal ──────────────────────────────────────────────────────
export default function ClientesPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [mounted, setMounted] = useState(false);

  // Filtros
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ClientStatus | "todos">("todos");

  // Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);

  // Confirmación de eliminación
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Modal de mensaje IA
  const [messageClient, setMessageClient] = useState<Client | null>(null);

  // Último mensaje generado por cliente (clientId → mensaje)
  // Permite al botón de WhatsApp de la tabla pre-cargar el mensaje
  const [lastMessages, setLastMessages] = useState<Record<string, string>>({});

  // ── Carga inicial desde localStorage ─────────────────────────────────────
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setClients(JSON.parse(stored));
      } catch {
        setClients(SAMPLE_CLIENTS);
      }
    } else {
      // Primera vez: carga los datos de ejemplo
      setClients(SAMPLE_CLIENTS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_CLIENTS));
    }
    setMounted(true);
  }, []);

  // ── Guarda en localStorage cada vez que cambia la lista ───────────────────
  useEffect(() => {
    if (mounted) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
    }
  }, [clients, mounted]);

  // ── CRUD ──────────────────────────────────────────────────────────────────
  function handleSave(data: Omit<Client, "id">) {
    if (editingClient) {
      // Editar
      setClients((prev) =>
        prev.map((c) => (c.id === editingClient.id ? { ...data, id: c.id } : c))
      );
    } else {
      // Agregar nuevo — guarda la fecha de hoy como createdAt
      const today = new Date().toISOString().split("T")[0];
      setClients((prev) => [{ ...data, id: generateId(), createdAt: today }, ...prev]);
    }
    setModalOpen(false);
    setEditingClient(null);
  }

  function handleEdit(client: Client) {
    setEditingClient(client);
    setModalOpen(true);
  }

  function handleDelete(id: string) {
    setClients((prev) => prev.filter((c) => c.id !== id));
    setDeleteId(null);
  }

  function openAddModal() {
    setEditingClient(null);
    setModalOpen(true);
  }

  // ── Filtrado ──────────────────────────────────────────────────────────────
  const filtered = clients.filter((c) => {
    const matchesSearch =
      search === "" ||
      c.nombre.toLowerCase().includes(search.toLowerCase()) ||
      c.empresa.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "todos" || c.estado === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Cuenta por estado para los botones de filtro
  const counts = {
    todos: clients.length,
    activo: clients.filter((c) => c.estado === "activo").length,
    prospecto: clients.filter((c) => c.estado === "prospecto").length,
    inactivo: clients.filter((c) => c.estado === "inactivo").length,
  };

  // Evita parpadeo de hidratación — no renderiza hasta que localStorage está listo
  if (!mounted) return null;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Clientes</h1>
          <p className="text-slate-500 mt-1">
            {clients.length} cliente{clients.length !== 1 ? "s" : ""} registrado{clients.length !== 1 ? "s" : ""}
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
        >
          <Plus size={16} />
          Agregar cliente
        </button>
      </div>

      {/* Buscador + filtros */}
      <div className="flex flex-col gap-3 mb-5">
        {/* Buscador */}
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nombre o empresa..."
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 placeholder-slate-400"
          />
        </div>

        {/* Filtros por estado */}
        <div className="flex flex-wrap gap-2">
          {(["todos", "activo", "prospecto", "inactivo"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                statusFilter === s
                  ? "bg-blue-600 text-white"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {s === "todos" ? "Todos" : STATUS_LABELS[s]}{" "}
              <span className={`ml-1 ${statusFilter === s ? "text-blue-200" : "text-slate-400"}`}>
                {counts[s]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Tabla */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-slate-400">
            <AlertCircle size={36} className="mb-3 text-slate-300" />
            <p className="font-medium text-slate-500">No se encontraron clientes</p>
            <p className="text-sm mt-1">Intenta con otro término o cambia el filtro</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Cliente
                  </th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden md:table-cell">
                    Teléfono
                  </th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden lg:table-cell">
                    Empresa
                  </th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Estado
                  </th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden sm:table-cell">
                    Último contacto
                  </th>
                  <th className="px-6 py-3.5 text-right text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((client) => (
                  <tr key={client.id} className="hover:bg-slate-50 transition-colors group">
                    {/* Nombre + email */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm shrink-0">
                          {client.nombre.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-800 truncate">
                            {client.nombre}
                          </p>
                          <a
                            href={`mailto:${client.email}`}
                            className="text-xs text-slate-500 hover:text-blue-600 flex items-center gap-1 w-fit"
                          >
                            <Mail size={11} />
                            {client.email}
                          </a>
                        </div>
                      </div>
                    </td>

                    {/* Teléfono */}
                    <td className="px-6 py-4 hidden md:table-cell">
                      {client.telefono ? (
                        <a
                          href={`tel:${client.telefono}`}
                          className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-blue-600 transition-colors w-fit"
                        >
                          <Phone size={13} className="text-slate-400" />
                          {client.telefono}
                        </a>
                      ) : (
                        <span className="text-slate-400 text-sm">—</span>
                      )}
                    </td>

                    {/* Empresa */}
                    <td className="px-6 py-4 text-sm text-slate-600 hidden lg:table-cell">
                      {client.empresa || <span className="text-slate-400">—</span>}
                    </td>

                    {/* Estado */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${STATUS_STYLES[client.estado]}`}
                      >
                        {STATUS_LABELS[client.estado]}
                      </span>
                    </td>

                    {/* Último contacto */}
                    <td className="px-6 py-4 text-sm text-slate-500 hidden sm:table-cell">
                      {formatDate(client.ultimoContacto)}
                    </td>

                    {/* Acciones */}
                    <td className="px-6 py-4">
                      {deleteId === client.id ? (
                        // Confirmación de eliminación inline
                        <div className="flex items-center justify-end gap-2">
                          <span className="text-xs text-slate-500 hidden sm:block">¿Eliminar?</span>
                          <button
                            onClick={() => handleDelete(client.id)}
                            className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded-lg transition-colors"
                          >
                            Sí
                          </button>
                          <button
                            onClick={() => setDeleteId(null)}
                            className="px-2.5 py-1 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-medium rounded-lg transition-colors"
                          >
                            No
                          </button>
                        </div>
                      ) : (
                        // Botones normales
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {/* WhatsApp — verde solo si tiene teléfono válido */}
                          {hasValidPhone(client.telefono) ? (
                            <a
                              href={buildWhatsAppUrl(client.telefono, lastMessages[client.id])}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={lastMessages[client.id] ? "Abrir WhatsApp con mensaje generado" : "Abrir WhatsApp"}
                              className="p-2 rounded-lg transition-colors"
                              style={{ color: "#25D366" }}
                              onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#dcfce7")}
                              onMouseLeave={e => (e.currentTarget.style.backgroundColor = "transparent")}
                            >
                              <WhatsAppIcon size={15} />
                            </a>
                          ) : (
                            <span
                              title="Sin número de teléfono válido"
                              className="p-2 text-slate-300 cursor-not-allowed"
                            >
                              <WhatsAppIcon size={15} />
                            </span>
                          )}
                          <button
                            onClick={() => setMessageClient(client)}
                            title="Generar mensaje con IA"
                            className="p-2 text-slate-400 hover:text-violet-600 hover:bg-violet-50 rounded-lg transition-colors"
                          >
                            <Sparkles size={15} />
                          </button>
                          <button
                            onClick={() => handleEdit(client)}
                            title="Editar"
                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            onClick={() => setDeleteId(client.id)}
                            title="Eliminar"
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pie de tabla */}
      {filtered.length > 0 && (
        <p className="text-xs text-slate-400 mt-3 px-1">
          Mostrando {filtered.length} de {clients.length} clientes
        </p>
      )}

      {/* Modal agregar/editar cliente */}
      {modalOpen && (
        <ClientModal
          client={editingClient}
          onSave={handleSave}
          onClose={() => {
            setModalOpen(false);
            setEditingClient(null);
          }}
        />
      )}

      {/* Modal mensaje IA */}
      {messageClient && (
        <MessageModal
          client={messageClient}
          onClose={() => setMessageClient(null)}
          onMessageGenerated={(msg) => {
            setLastMessages((prev) => ({ ...prev, [messageClient.id]: msg }));
            // Incrementa el contador global de mensajes generados
            const prev = parseInt(localStorage.getItem("crm-mensajes-count") || "0");
            localStorage.setItem("crm-mensajes-count", String(prev + 1));
          }}
        />
      )}
    </div>
  );
}
