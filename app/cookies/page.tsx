"use client";
import { useState } from "react";

const t = {
  en: {
    title: "Cookies",
    updated: "Last updated: September 2025",
    intro:
      "We use minimal cookies to ensure basic site functionality and privacy-friendly analytics.",
    types: "Types of cookies we use",
    list: [
      "Essential: language selection, basic navigation.",
      "Analytics: privacy-friendly analytics (no personal profiling).",
    ],
    control: "How to control cookies",
    controlText:
      "You can manage cookies in your browser settings. Blocking some types may impact site functionality.",
    analytics: "Analytics",
    analyticsText:
      "We may use a privacy-friendly tool (e.g., Plausible). It does not use personal identifiers or track you across sites.",
    contact: "Questions",
    contactText: "Email hello@tucecarental.com for any cookie-related questions.",
    back: "Back to home",
  },
  es: {
    title: "Cookies",
    updated: "Última actualización: Septiembre de 2025",
    intro:
      "Usamos cookies mínimas para funciones básicas y analítica respetuosa con la privacidad.",
    types: "Tipos de cookies que usamos",
    list: [
      "Esenciales: selección de idioma, navegación básica.",
      "Analítica: analítica respetuosa (sin perfiles personales).",
    ],
    control: "Cómo controlar las cookies",
    controlText:
      "Puede gestionar cookies en la configuración del navegador. Bloquear algunas puede afectar la funcionalidad.",
    analytics: "Analítica",
    analyticsText:
      "Podemos usar una herramienta respetuosa (p. ej., Plausible). No usa identificadores personales ni rastreo entre sitios.",
    contact: "Preguntas",
    contactText:
      "Escriba a hello@tucecarental.com para preguntas sobre cookies.",
    back: "Volver al inicio",
  },
};

export default function CookiesPage() {
  const [lang, setLang] = useState<"en" | "es">("en");
  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">{t[lang].title}</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setLang("en")}
            className={`text-sm border rounded-full px-3 py-1 ${
              lang === "en" ? "bg-gray-900 text-white" : "bg-white"
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLang("es")}
            className={`text-sm border rounded-full px-3 py-1 ${
              lang === "es" ? "bg-gray-900 text-white" : "bg-white"
            }`}
          >
            ES
          </button>
        </div>
      </div>

      <p className="text-gray-600">{t[lang].updated}</p>
      <p className="mt-4">{t[lang].intro}</p>

      <h2 className="mt-8 text-xl font-semibold">{t[lang].types}</h2>
      <ul className="list-disc pl-6 mt-2 space-y-1">
        {t[lang].list.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>

      <h2 className="mt-8 text-xl font-semibold">{t[lang].control}</h2>
      <p className="mt-2">{t[lang].controlText}</p>

      <h2 className="mt-8 text-xl font-semibold">{t[lang].analytics}</h2>
      <p className="mt-2">{t[lang].analyticsText}</p>

      <h2 className="mt-8 text-xl font-semibold">{t[lang].contact}</h2>
      <p className="mt-2">{t[lang].contactText}</p>

      <a href="/" className="inline-block mt-8 underline">
        {t[lang].back}
      </a>
    </main>
  );
}
