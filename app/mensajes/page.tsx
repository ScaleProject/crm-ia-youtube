import { Search, Send, Phone, MoreHorizontal } from "lucide-react";

const conversations = [
  {
    id: 1,
    name: "María García",
    lastMessage: "Hola, quería preguntar sobre el precio del paquete premium.",
    time: "10:23",
    unread: 2,
    active: true,
  },
  {
    id: 2,
    name: "Carlos Mendoza",
    lastMessage: "¿Cuándo estará listo mi pedido?",
    time: "09:15",
    unread: 0,
    active: false,
  },
  {
    id: 3,
    name: "Laura Jiménez",
    lastMessage: "Muchas gracias por la atención, fue excelente!",
    time: "Ayer",
    unread: 0,
    active: false,
  },
  {
    id: 4,
    name: "Roberto Sánchez",
    lastMessage: "Necesito cambiar mi dirección de envío.",
    time: "Ayer",
    unread: 1,
    active: false,
  },
  {
    id: 5,
    name: "Ana Torres",
    lastMessage: "Perfecto, quedo pendiente de su respuesta.",
    time: "Lun",
    unread: 0,
    active: false,
  },
];

const messages = [
  { id: 1, from: "client", text: "Hola! Buenos días, quería preguntar sobre los planes que ofrecen.", time: "09:45" },
  { id: 2, from: "me", text: "¡Hola María! Buenos días. Claro, con gusto te explico. Tenemos tres planes disponibles.", time: "09:47" },
  { id: 3, from: "client", text: "Me interesa el plan premium. ¿Qué incluye exactamente?", time: "09:50" },
  { id: 4, from: "me", text: "El plan premium incluye soporte prioritario 24/7, hasta 500 clientes, reportes avanzados e integración con WhatsApp.", time: "09:52" },
  { id: 5, from: "client", text: "Suena muy bien. ¿Cuál es el precio mensual?", time: "10:10" },
  { id: 6, from: "me", text: "El plan premium está en $499 MXN al mes. Tiene un periodo de prueba de 14 días gratis, sin tarjeta de crédito.", time: "10:15" },
  { id: 7, from: "client", text: "Hola, quería preguntar sobre el precio del paquete premium.", time: "10:23" },
];

export default function Mensajes() {
  return (
    <div className="h-screen md:h-[calc(100vh)] flex flex-col md:flex-row bg-slate-50">
      {/* Lista de conversaciones */}
      <div className="w-full md:w-80 bg-white border-r border-slate-100 flex flex-col shrink-0">
        <div className="p-4 border-b border-slate-100">
          <h1 className="text-xl font-bold text-slate-800 mb-3">Mensajes</h1>
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar conversación..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 placeholder-slate-400"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto divide-y divide-slate-50">
          {conversations.map((conv) => (
            <div
              key={conv.id}
              className={`px-4 py-3.5 cursor-pointer transition-colors ${
                conv.active ? "bg-blue-50 border-l-2 border-blue-600" : "hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="relative shrink-0">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">
                    {conv.name.charAt(0)}
                  </div>
                  {conv.unread > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                      {conv.unread}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-medium ${conv.unread > 0 ? "text-slate-900" : "text-slate-700"}`}>
                      {conv.name}
                    </span>
                    <span className="text-xs text-slate-400 shrink-0">{conv.time}</span>
                  </div>
                  <p className={`text-xs mt-0.5 truncate ${conv.unread > 0 ? "text-slate-700 font-medium" : "text-slate-500"}`}>
                    {conv.lastMessage}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Panel de conversación */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Header conversación */}
        <div className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">
              M
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">María García</p>
              <p className="text-xs text-emerald-600">En línea</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              <Phone size={17} />
            </button>
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              <MoreHorizontal size={17} />
            </button>
          </div>
        </div>

        {/* Mensajes */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-xs lg:max-w-md px-4 py-2.5 rounded-2xl text-sm ${
                msg.from === "me"
                  ? "bg-blue-600 text-white rounded-br-sm"
                  : "bg-white text-slate-700 shadow-sm border border-slate-100 rounded-bl-sm"
              }`}>
                <p>{msg.text}</p>
                <p className={`text-[11px] mt-1 ${msg.from === "me" ? "text-blue-200" : "text-slate-400"}`}>
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input de mensaje */}
        <div className="bg-white border-t border-slate-100 px-4 py-4 shrink-0">
          <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5">
            <input
              type="text"
              placeholder="Escribe un mensaje..."
              className="flex-1 bg-transparent text-sm text-slate-700 placeholder-slate-400 focus:outline-none"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white p-1.5 rounded-lg transition-colors">
              <Send size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
