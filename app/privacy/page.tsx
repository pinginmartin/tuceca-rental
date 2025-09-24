"use client";
import { useState } from "react";

const t = {
  en: {
    title: "Privacy Policy",
    updated: "Last updated: September 2025",
    intro:
      "We collect only the information necessary to process your booking request: name, dates, email, phone, and your message. We do not sell your data.",
    what: "What we collect",
    whatList: [
      "Contact details (name, email, phone)",
      "Travel dates and basic booking details",
      "Optional message you provide",
    ],
    how: "How we use your data",
    howText:
      "We use your data solely to confirm availability, provide a quote, and contact you regarding your booking. We may store emails for record-keeping.",
    share: "Sharing",
    shareText:
      "We do not sell or rent your data. We may share necessary details with our car provider partners only to fulfill your booking.",
    storage: "Storage & retention",
    storageText:
      "We keep booking-related records as required by law and business needs, then delete them safely. You can request deletion where applicable.",
    rights: "Your rights",
    rightsList: [
      "Access: request a copy of your data",
      "Correction: ask us to fix inaccurate data",
      "Deletion: request erasure where legally permitted",
    ],
    contact: "Contact",
    contactText:
      "For privacy requests, email hello@tucecarental.com. We aim to respond within 30 days.",
    back: "Back to home",
  },
  es: {
    title: "Política de privacidad",
    updated: "Última actualización: Septiembre de 2025",
    intro:
      "Recopilamos solo la información necesaria para procesar su solicitud: nombre, fechas, correo, teléfono y su mensaje. No vendemos sus datos.",
    what: "Qué recopilamos",
    whatList: [
      "Datos de contacto (nombre, correo, teléfono)",
      "Fechas de viaje y detalles básicos",
      "Mensaje opcional que proporcione",
    ],
    how: "Cómo usamos sus datos",
    howText:
      "Usamos sus datos únicamente para confirmar disponibilidad, ofrecer un presupuesto y contactar sobre su reserva. Podemos almacenar correos como registro.",
    share: "Cesión de datos",
    shareText:
      "No vendemos ni alquilamos sus datos. Podemos compartir lo necesario con socios de flota para cumplir su reserva.",
    storage: "Conservación",
    storageText:
      "Conservamos los registros según la ley y necesidades del negocio y luego los eliminamos. Puede solicitar la supresión cuando proceda.",
    rights: "Sus derechos",
    rightsList: [
      "Acceso: solicitar copia de sus datos",
      "Rectificación: corregir datos inexactos",
      "Supresión: solicitar eliminación cuando proceda",
    ],
    contact: "Contacto",
    contactText:
      "Para solicitudes de privacidad, escriba a hello@tucecarental.com. Respondemos en un plazo de 30 días.",
    back: "Volver al inicio",
  },
};

export default function PrivacyPage() {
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

      <h2 className="mt-8 text-xl font-semibold">{t[lang].what}</h2>
      <ul className="list-disc pl-6 mt-2 space-y-1">
        {t[lang].whatList.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>

      <h2 className="mt-8 text-xl font-semibold">{t[lang].how}</h2>
      <p className="mt-2">{t[lang].howText}</p>

      <h2 className="mt-8 text-xl font-semibold">{t[lang].share}</h2>
      <p className="mt-2">{t[lang].shareText}</p>

      <h2 className="mt-8 text-xl font-semibold">{t[lang].storage}</h2>
      <p className="mt-2">{t[lang].storageText}</p>

      <h2 className="mt-8 text-xl font-semibold">{t[lang].rights}</h2>
      <ul className="list-disc pl-6 mt-2 space-y-1">
        {t[lang].rightsList.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>

      <h2 className="mt-8 text-xl font-semibold">{t[lang].contact}</h2>
      <p className="mt-2">{t[lang].contactText}</p>

      <a href="/" className="inline-block mt-8 underline">
        {t[lang].back}
      </a>
    </main>
  );
}
