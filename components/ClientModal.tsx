"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { Client, ClientStatus } from "@/types/client";

type FormData = {
  nombre: string;
  email: string;
  telefono: string;
  empresa: string;
  estado: ClientStatus;
  ultimoContacto: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

type Props = {
  client: Client | null; // null = nuevo cliente
  onSave: (data: Omit<Client, "id">) => void;
  onClose: () => void;
};

const emptyForm: FormData = {
  nombre: "",
  email: "",
  telefono: "",
  empresa: "",
  estado: "prospecto",
  ultimoContacto: new Date().toISOString().split("T")[0],
};

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.nombre.trim()) {
    errors.nombre = "El nombre es obligatorio";
  } else if (data.nombre.trim().length < 2) {
    errors.nombre = "Mínimo 2 caracteres";
  }
  if (!data.email.trim()) {
    errors.email = "El email es obligatorio";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = "Ingresa un email válido";
  }
  if (data.telefono && !/^\+?[\d\s\-()+]{7,20}$/.test(data.telefono)) {
    errors.telefono = "Formato inválido — ej: +593 99 123 4567";
  }
  return errors;
}

export default function ClientModal({ client, onSave, onClose }: Props) {
  const [form, setForm] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});

  // Si viene un cliente para editar, pre-llena el formulario
  useEffect(() => {
    if (client) {
      setForm({
        nombre: client.nombre,
        email: client.email,
        telefono: client.telefono,
        empresa: client.empresa,
        estado: client.estado,
        ultimoContacto: client.ultimoContacto,
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [client]);

  function handleChange(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    // Limpia el error del campo al editarlo
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSave({
      nombre: form.nombre.trim(),
      email: form.email.trim().toLowerCase(),
      telefono: form.telefono.trim(),
      empresa: form.empresa.trim(),
      estado: form.estado,
      ultimoContacto: form.ultimoContacto,
    });
  }

  // Cierra el modal al hacer clic fuera
  function handleBackdrop(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) onClose();
  }

  const isEditing = !!client;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleBackdrop}
    >
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <h2 className="text-lg font-semibold text-slate-800">
            {isEditing ? "Editar cliente" : "Agregar cliente"}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="px-6 py-5 space-y-4">
            {/* Nombre */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Nombre completo <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={form.nombre}
                onChange={(e) => handleChange("nombre", e.target.value)}
                placeholder="Ej: María García"
                className={`w-full px-3 py-2.5 border rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.nombre ? "border-red-400 bg-red-50" : "border-slate-200"
                }`}
              />
              {errors.nombre && (
                <p className="mt-1 text-xs text-red-500">{errors.nombre}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="Ej: maria@empresa.com"
                className={`w-full px-3 py-2.5 border rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.email ? "border-red-400 bg-red-50" : "border-slate-200"
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{errors.email}</p>
              )}
            </div>

            {/* Teléfono + Empresa en 2 columnas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Teléfono
                </label>
                <input
                  type="tel"
                  value={form.telefono}
                  onChange={(e) => handleChange("telefono", e.target.value)}
                  placeholder="+593 99 123 4567"
                  className={`w-full px-3 py-2.5 border rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.telefono ? "border-red-400 bg-red-50" : "border-slate-200"
                  }`}
                />
                {errors.telefono && (
                  <p className="mt-1 text-xs text-red-500">{errors.telefono}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Empresa
                </label>
                <input
                  type="text"
                  value={form.empresa}
                  onChange={(e) => handleChange("empresa", e.target.value)}
                  placeholder="Ej: TechSolutions"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Estado + Último contacto en 2 columnas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Estado
                </label>
                <select
                  value={form.estado}
                  onChange={(e) => handleChange("estado", e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="activo">Activo</option>
                  <option value="prospecto">Prospecto</option>
                  <option value="inactivo">Inactivo</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Último contacto
                </label>
                <input
                  type="date"
                  value={form.ultimoContacto}
                  onChange={(e) => handleChange("ultimoContacto", e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Footer con botones */}
          <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors"
            >
              {isEditing ? "Guardar cambios" : "Agregar cliente"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
