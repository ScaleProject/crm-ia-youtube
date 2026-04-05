import { User, Bell, Shield, Palette, Globe, Save } from "lucide-react";

const sections = [
  { id: "perfil", label: "Perfil", icon: User },
  { id: "notificaciones", label: "Notificaciones", icon: Bell },
  { id: "seguridad", label: "Seguridad", icon: Shield },
  { id: "apariencia", label: "Apariencia", icon: Palette },
  { id: "integraciones", label: "Integraciones", icon: Globe },
];

export default function Configuracion() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Configuración</h1>
        <p className="text-slate-500 mt-1">Administra tu cuenta y preferencias de la app.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar de secciones */}
        <div className="lg:w-56 shrink-0">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-2">
            {sections.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  id === "perfil"
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-800"
                }`}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Contenido */}
        <div className="flex-1 space-y-6">
          {/* Perfil */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h2 className="text-base font-semibold text-slate-800 mb-6">Información del perfil</h2>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold">
                J
              </div>
              <div>
                <button className="text-sm font-medium text-blue-600 hover:text-blue-700">Cambiar foto</button>
                <p className="text-xs text-slate-500 mt-0.5">JPG, PNG. Máx 2MB.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Nombre</label>
                <input
                  type="text"
                  defaultValue="Jorge"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Apellido</label>
                <input
                  type="text"
                  defaultValue="Talbot"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                <input
                  type="email"
                  defaultValue="jorge@talbot.com"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Teléfono</label>
                <input
                  type="tel"
                  defaultValue="+52 55 1234 5678"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Empresa</label>
                <input
                  type="text"
                  defaultValue="CRM Pro Agency"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Notificaciones */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h2 className="text-base font-semibold text-slate-800 mb-6">Notificaciones</h2>
            <div className="space-y-4">
              {[
                { label: "Nuevo mensaje de cliente", desc: "Recibe una alerta cuando un cliente te escribe", on: true },
                { label: "Cliente nuevo registrado", desc: "Notificación cuando se agrega un cliente", on: true },
                { label: "Resumen diario", desc: "Recibe un resumen del día cada mañana", on: false },
                { label: "Alertas de seguridad", desc: "Inicio de sesión desde un nuevo dispositivo", on: true },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-slate-700">{item.label}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                  <div className={`relative w-10 h-5 rounded-full transition-colors cursor-pointer ${item.on ? "bg-blue-600" : "bg-slate-200"}`}>
                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${item.on ? "left-5" : "left-0.5"}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Guardar */}
          <div className="flex justify-end">
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors">
              <Save size={15} />
              Guardar cambios
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
