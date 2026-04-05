export type ClientStatus = "activo" | "prospecto" | "inactivo";

export type Client = {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  empresa: string;
  estado: ClientStatus;
  ultimoContacto: string; // ISO date: "2026-04-03"
  createdAt?: string;     // ISO date: cuándo se agregó al CRM
};
