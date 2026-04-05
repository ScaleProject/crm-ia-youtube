"use client";

import { useEffect, useState } from "react";
import { X, Copy, Check, RefreshCw, Loader2, AlertCircle } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import type { Client } from "@/types/client";

type Props = {
  client: Client;
  onClose: () => void;
  // Notifica al padre cuál fue el último mensaje generado (para el botón de la tabla)
  onMessageGenerated?: (message: string) => void;
};

type State =
  | { status: "loading" }
  | { status: "success"; message: string }
  | { status: "error"; error: string };

async function fetchMessage(client: Client): Promise<string> {
  const res = await fetch("/api/generate-message", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nombre: client.nombre,
      empresa: client.empresa,
      estado: client.estado,
      ultimoContacto: client.ultimoContacto,
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Error desconocido");
  return data.message;
}

// Normaliza el teléfono para wa.me: solo dígitos, con código de país
function buildWhatsAppUrl(phone: string, message?: string): string {
  const digits = phone.replace(/\D/g, "");
  let number = digits;

  if (!number) {
    // Sin número: abre WhatsApp sin destinatario pero con el mensaje
    return message
      ? `https://wa.me/?text=${encodeURIComponent(message)}`
      : "https://wa.me/";
  }

  // Si empieza con 0, reemplaza el 0 por el código de Ecuador (+593)
  if (number.startsWith("0")) number = "593" + number.slice(1);
  // Si no tiene código de país (menos de 11 dígitos), agrega +593
  if (number.length < 11) number = "593" + number;

  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export default function MessageModal({ client, onClose, onMessageGenerated }: Props) {
  const [state, setState] = useState<State>({ status: "loading" });
  const [copied, setCopied] = useState(false);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { generateMessage(); }, []);

  async function generateMessage() {
    setState({ status: "loading" });
    try {
      const message = await fetchMessage(client);
      setState({ status: "success", message });
      onMessageGenerated?.(message); // notifica al padre
    } catch (err) {
      setState({
        status: "error",
        error: err instanceof Error ? err.message : "Error al generar el mensaje",
      });
    }
  }

  async function handleCopy() {
    if (state.status !== "success") return;
    await navigator.clipboard.writeText(state.message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleBackdrop(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) onClose();
  }

  const isSuccess = state.status === "success";

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleBackdrop}
    >
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">Mensaje generado por IA</h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Para <span className="font-medium text-slate-700">{client.nombre}</span>
              {client.empresa ? ` · ${client.empresa}` : ""}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Contenido */}
        <div className="px-6 py-5 min-h-[180px]">
          {state.status === "loading" && (
            <div className="flex flex-col items-center justify-center h-40 gap-3">
              <Loader2 size={28} className="animate-spin text-blue-500" />
              <p className="text-sm text-slate-500">Generando mensaje personalizado...</p>
            </div>
          )}

          {state.status === "error" && (
            <div className="flex flex-col items-center justify-center h-40 gap-3 text-center">
              <AlertCircle size={28} className="text-red-400" />
              <p className="text-sm text-red-600 font-medium">{state.error}</p>
              <button onClick={generateMessage} className="text-sm text-blue-600 hover:underline">
                Intentar de nuevo
              </button>
            </div>
          )}

          {isSuccess && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                {state.message}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
          <button
            onClick={generateMessage}
            disabled={state.status === "loading"}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors disabled:opacity-40"
          >
            <RefreshCw size={14} className={state.status === "loading" ? "animate-spin" : ""} />
            Regenerar
          </button>

          <div className="flex-1" />

          {/* Copiar */}
          <button
            onClick={handleCopy}
            disabled={!isSuccess}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl transition-colors disabled:opacity-40"
          >
            {copied ? (
              <><Check size={14} className="text-emerald-600" /><span className="text-emerald-600">Copiado</span></>
            ) : (
              <><Copy size={14} />Copiar</>
            )}
          </button>

          {/* WhatsApp */}
          <a
            href={isSuccess ? buildWhatsAppUrl(client.telefono, state.message) : "#"}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => !isSuccess && e.preventDefault()}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl transition-colors ${
              isSuccess
                ? "text-white hover:opacity-90"
                : "text-white opacity-40 cursor-not-allowed"
            }`}
            style={{ backgroundColor: "#25D366" }}
          >
            <WhatsAppIcon size={15} />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
