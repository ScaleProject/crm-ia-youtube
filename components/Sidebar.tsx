"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  Settings,
  Menu,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/clientes", label: "Clientes", icon: Users },
  { href: "/mensajes", label: "Mensajes", icon: MessageSquare },
  { href: "/configuracion", label: "Configuración", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const NavLinks = () => (
    <nav className="flex flex-col gap-1 mt-6">
      {navItems.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            onClick={() => setMobileOpen(false)}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              active
                ? "bg-blue-600 text-white"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <Icon size={18} />
            {label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Sidebar desktop */}
      <aside className="hidden md:flex flex-col w-64 min-h-screen bg-slate-900 px-4 py-6">
        <div className="flex items-center gap-2 px-2 mb-2">
          <div className="bg-blue-600 rounded-lg p-1.5">
            <Zap size={18} className="text-white" />
          </div>
          <span className="text-white font-bold text-lg">CRM Pro</span>
        </div>
        <NavLinks />
        <div className="mt-auto px-2">
          <div className="flex items-center gap-3 py-3 border-t border-slate-800">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold">
              J
            </div>
            <div>
              <p className="text-white text-sm font-medium">Jorge Talbot</p>
              <p className="text-slate-500 text-xs">Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Header mobile */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-40 bg-slate-900 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 rounded-lg p-1">
            <Zap size={16} className="text-white" />
          </div>
          <span className="text-white font-bold">CRM Pro</span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-slate-400 hover:text-white"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {/* Menú mobile desplegable */}
      {mobileOpen && (
        <div className="md:hidden fixed top-14 left-0 right-0 z-30 bg-slate-900 px-4 pb-4 border-t border-slate-800">
          <NavLinks />
        </div>
      )}
    </>
  );
}
