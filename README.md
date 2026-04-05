# CRM con IA — Scale Project

Un CRM (sistema de gestión de clientes) moderno para pequeños negocios, con inteligencia artificial integrada para generar mensajes de seguimiento personalizados e integración directa con WhatsApp.

---

## ¿Qué es y qué hace?

Una aplicación web profesional que te permite gestionar todos tus clientes desde un solo lugar. Puedes ver el estado de tu negocio en tiempo real, comunicarte con clientes directamente desde la app, y dejar que la IA escriba los mensajes de seguimiento por ti.

---

## Features

- **Dashboard en tiempo real** — métricas actualizadas desde tus datos reales: total de clientes, nuevos este mes, mensajes generados, tasa de actividad
- **Gráfico de barras** — clientes nuevos por mes (últimos 6 meses)
- **Gráfico de dona** — distribución por estado (activo, prospecto, inactivo)
- **Requieren atención** — lista automática de clientes sin contacto hace más de 7 días
- **Gestión de clientes** — agregar, editar y eliminar con confirmación
- **Búsqueda y filtros** — por nombre, empresa o estado
- **Generación de mensajes con IA** — mensajes de seguimiento personalizados según el estado del cliente (activo, prospecto, inactivo)
- **Integración con WhatsApp** — abre WhatsApp Web con el número y mensaje pre-cargados
- **Copiar mensaje** — al portapapeles con un click
- **Persistencia en localStorage** — los datos se guardan entre sesiones
- **Responsive** — funciona en celular, tablet y escritorio

---

## Stack tecnológico

| Tecnología | Uso |
|---|---|
| [Next.js 15](https://nextjs.org/) (App Router) | Framework principal |
| [React 19](https://react.dev/) | UI |
| [TypeScript](https://www.typescriptlang.org/) | Tipado estático |
| [Tailwind CSS](https://tailwindcss.com/) | Estilos |
| [Recharts](https://recharts.org/) | Gráficos |
| [Lucide React](https://lucide.dev/) | Iconos |
| [Anthropic Claude API](https://www.anthropic.com/) | Generación de mensajes con IA |
| [Vercel](https://vercel.com/) | Deploy |

---

## Instalación local

### Prerequisitos
- Node.js 18 o superior
- npm

### Pasos

```bash
# 1. Clona el repositorio
git clone https://github.com/TU_USUARIO/crm-ia-youtube.git
cd crm-ia-youtube

# 2. Instala las dependencias
npm install

# 3. Crea el archivo de variables de entorno
cp .env.example .env.local

# 4. Edita .env.local y agrega tu API key (ver sección siguiente)

# 5. Inicia el servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## Configuración del API Key de Anthropic

La generación de mensajes con IA requiere una API key de Anthropic.

1. Crea una cuenta en [console.anthropic.com](https://console.anthropic.com)
2. Ve a **API Keys** y crea una nueva key
3. Abre el archivo `.env.local` y reemplaza el valor:

```env
ANTHROPIC_API_KEY=sk-ant-api03-tu-key-aquí
```

> **Sin API key:** la app funciona en modo demo con mensajes de ejemplo pre-escritos. Puedes mostrarla a clientes sin necesidad de configurar nada.

---

## Variables de entorno

| Variable | Descripción | Requerida |
|---|---|---|
| `ANTHROPIC_API_KEY` | API key de Anthropic para Claude | No (modo demo sin ella) |

---

## Scripts disponibles

```bash
npm run dev      # Servidor de desarrollo en localhost:3000
npm run build    # Build de producción
npm run start    # Inicia el build de producción
npm run lint     # Revisa el código con ESLint
```

---

## Estructura del proyecto

```
crm-ia-youtube/
├── app/
│   ├── layout.tsx              # Layout principal con sidebar
│   ├── page.tsx                # Dashboard con métricas reales
│   ├── clientes/page.tsx       # Gestión completa de clientes
│   ├── mensajes/page.tsx       # Historial de mensajes
│   ├── configuracion/page.tsx  # Ajustes de la app
│   └── api/
│       └── generate-message/   # API route → Claude AI
├── components/
│   ├── Sidebar.tsx             # Navegación lateral
│   ├── ClientModal.tsx         # Modal agregar/editar cliente
│   ├── MessageModal.tsx        # Modal de mensaje generado por IA
│   ├── DashboardCharts.tsx     # Gráficos de Recharts
│   └── WhatsAppIcon.tsx        # Ícono SVG de WhatsApp
├── types/
│   └── client.ts               # Tipo TypeScript del cliente
└── .env.local                  # Variables de entorno (no subir a git)
```

---

Construido con Next.js y Claude AI · Scale Project
