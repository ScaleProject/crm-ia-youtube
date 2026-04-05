import { NextRequest, NextResponse } from "next/server";

// Mensajes de ejemplo por estado — 3 variantes cada uno para que "Regenerar" devuelva algo distinto
const TEMPLATES: Record<string, string[]> = {
  activo: [
    `¡Hola {nombre}! ¿Cómo van las cosas por {empresa}?

Quería escribirte para ver cómo te ha ido con lo que estuvimos trabajando. Si tienes alguna duda o necesitas ajustar algo, aquí estoy.

Cuéntame cómo va todo cuando tengas un momento. ¡Saludos!

— Jorge`,

    `¡Hey {nombre}! Espero que todo esté marchando bien en {empresa}.

Me dio curiosidad saber cómo están yendo las cosas desde la última vez que hablamos. A veces hay detalles en los que podemos mejorar juntos y me encantaría escucharte.

Cuando puedas, me avisas. ¡Un abrazo!

— Jorge`,

    `Hola {nombre}, ¿cómo estás?

Solo quería pasarme a saludarte y ver si hay algo en lo que pueda apoyarte por {empresa}. Siempre es bueno mantenernos en contacto.

Cualquier cosa que necesites, aquí me tienes. ¡Hasta pronto!

— Jorge`,
  ],

  prospecto: [
    `¡Hola {nombre}! ¿Cómo estás?

Te escribo porque creo que lo que hacemos en nuestra empresa puede ser de mucho valor para {empresa}. He visto negocios similares al tuyo crecer bastante con las herramientas correctas.

¿Tienes 15 minutos esta semana para platicar? Me encantaría mostrarte cómo podemos ayudarte.

— Jorge`,

    `Hola {nombre}, ¡buen día!

Quería retomar nuestra conversación. Sé que en {empresa} el tiempo es valioso, por eso quiero ir directo al punto: tenemos una solución que puede ahorrarte horas de trabajo cada semana.

¿Te parece si agendamos una llamada rápida para contarte más? Sin compromisos.

— Jorge`,

    `¡Qué tal {nombre}! Espero que estés teniendo una buena semana.

Me quedé pensando en {empresa} y creo que tenemos justo lo que necesitas para el siguiente paso. Muchos de nuestros clientes empezaron exactamente donde estás tú ahora.

¿Qué dices, le damos una oportunidad? ¡Me avisas!

— Jorge`,
  ],

  inactivo: [
    `¡Hola {nombre}! Hace tiempo que no hablamos.

Quería escribirte para ver cómo estás y cómo va todo en {empresa}. A veces la vida nos pone ocupados a todos y se pierden los contactos, pero me da gusto retomar.

Si hay algo en lo que pueda ayudarte o si quieres ponernos al día, con mucho gusto. ¡Espero saber de ti!

— Jorge`,

    `Hola {nombre}, ¿cómo has estado?

Han pasado algunos meses desde la última vez que hablamos y quería saludarte. Me acuerdo de {empresa} y me da curiosidad saber cómo va todo por allá.

Si en algún momento necesitas apoyo o simplemente quieres platicar, aquí estoy. ¡Cuídate mucho!

— Jorge`,

    `¡{nombre}! ¿Cómo estás? Espero que todo bien.

Te escribo porque pensé en ti y quería reconectar. En {empresa} deben estar pasando cosas interesantes y me encantaría saber cómo les ha ido.

Aprovecho para comentarte que tenemos novedades que podrían interesarte. ¿Platicamos pronto?

— Jorge`,
  ],
};

// Reemplaza {nombre} y {empresa} en la plantilla
function fillTemplate(template: string, nombre: string, empresa: string): string {
  return template
    .replace(/{nombre}/g, nombre)
    .replace(/{empresa}/g, empresa || "tu negocio");
}

// Simula un pequeño delay para que parezca que está "pensando"
function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function POST(req: NextRequest) {
  const { nombre, empresa, estado } = await req.json();

  if (!nombre) {
    return NextResponse.json(
      { error: "El nombre del cliente es requerido" },
      { status: 400 }
    );
  }

  // Delay de 1.2 segundos para simular la llamada a la IA
  await sleep(1200);

  const estadoKey = (estado as string) in TEMPLATES ? (estado as string) : "activo";
  const variants = TEMPLATES[estadoKey];

  // Elige una variante al azar para que "Regenerar" devuelva algo distinto
  const picked = variants[Math.floor(Math.random() * variants.length)];
  const message = fillTemplate(picked, nombre, empresa);

  return NextResponse.json({ message });
}
