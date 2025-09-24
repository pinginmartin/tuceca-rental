// app/page.tsx
"use client";

import { useState } from "react";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/manpyrpz";

const t = {
  en: {
    h1: "Car Rental in Tuceca – Simple and Reliable",
    sub: "Book your car in minutes. Clear prices. English-speaking support. No hidden fees.",
    book: "Book Now",
    how: "How it works",
    step1: "Book online",
    step1d: "Send your dates and contact details.",
    step2: "Confirm your details",
    step2d: "We confirm availability and price.",
    step3: "Pick up your car",
    step3d: "Collect in Tuceca or nearby.",
    why: "Why choose us",
    why1: "Easy booking",
    why2: "English-speaking team",
    why3: "Transparent prices",
    pricing: "Pricing",
    daily: "Daily",
    weekly: "Weekly",
    monthly: "Monthly",
    fromDay: "From €25/day",
    fromWeek: "From €150/week",
    askQuote: "Ask for a quote",
    testimonials: "What customers say",
    t1: "“Very easy to use and clear instructions.”",
    t1by: "— John, UK",
    t2: "“Reliable service and friendly support.”",
    t2by: "— Mary, UK",
    contact: "Contact & Booking",
    name: "Name",
    dates: "Dates",
    email: "Email",
    phone: "Phone",
    message: "Message (optional)",
    send: "Send request",
    confirmNote: "We will confirm availability and final price by email or phone.",
    map: "Location",
    footerNote: "© Tuceca Car Rental. All rights reserved.",
    privacy: "Privacy Policy",
    cookies: "Cookies",
  },
  es: {
    h1: "Alquiler de coches en Tuceca – Simple y fiable",
    sub: "Reserve su coche en minutos. Precios claros. Atención en inglés. Sin costes ocultos.",
    book: "Reservar",
    how: "Cómo funciona",
    step1: "Reserve en línea",
    step1d: "Envíe sus fechas y datos de contacto.",
    step2: "Confirme sus datos",
    step2d: "Confirmamos disponibilidad y precio.",
    step3: "Recoga su coche",
    step3d: "Recogida en Tuceca o cerca.",
    why: "Por qué elegirnos",
    why1: "Reserva sencilla",
    why2: "Equipo que habla inglés",
    why3: "Precios transparentes",
    pricing: "Precios",
    daily: "Día",
    weekly: "Semana",
    monthly: "Mes",
    fromDay: "Desde 25 €/día",
    fromWeek: "Desde 150 €/semana",
    askQuote: "Pida presupuesto",
    testimonials: "Opiniones de clientes",
    t1: "“Muy fácil de usar e instrucciones claras.”",
    t1by: "— John, UK",
    t2: "“Servicio fiable y soporte amable.”",
    t2by: "— Mary, UK",
    contact: "Contacto y reserva",
    name: "Nombre",
    dates: "Fechas",
    email: "Correo",
    phone: "Teléfono",
    message: "Mensaje (opcional)",
    send: "Enviar solicitud",
    confirmNote:
      "Confirmaremos disponibilidad y precio final por email o teléfono.",
    map: "Ubicación",
    footerNote: "© Tuceca Car Rental. Todos los derechos reservados.",
    privacy: "Política de privacidad",
    cookies: "Cookies",
  },
};

export default function Page() {
  const [lang, setLang] = useState<"en" | "es">("en");

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Top bar / Lang switch */}
      <header className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="font-semibold text-lg">Tuceca Car Rental</div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setLang("en")}
            className={`text-sm border rounded-full px-3 py-1 ${
              lang === "en" ? "bg-gray-900 text-white" : "bg-white"
            }`}
            aria-pressed={lang === "en"}
          >
            EN
          </button>
          <button
            onClick={() => setLang("es")}
            className={`text-sm border rounded-full px-3 py-1 ${
              lang === "es" ? "bg-gray-900 text-white" : "bg-white"
            }`}
            aria-pressed={lang === "es"}
          >
            ES
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-8 pb-12">
        <div className="grid md:grid-cols-2 items-center gap-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              {t[lang].h1}
            </h1>
            <p className="mt-4 text-lg text-gray-700">{t[lang].sub}</p>
            <a
              href="#contact"
              className="inline-block mt-6 rounded-xl bg-green-600 px-6 py-3 text-white font-semibold hover:bg-green-700 transition"
            >
              {t[lang].book}
            </a>
          </div>
          <div className="rounded-3xl border p-6">
            <h2 className="text-xl font-semibold">{t[lang].how}</h2>
            <ol className="mt-4 space-y-3">
              <li className="flex gap-3">
                <div className="shrink-0 w-8 h-8 rounded-full border flex items-center justify-center font-semibold">
                  1
                </div>
                <div>
                  <div className="font-medium">{t[lang].step1}</div>
                  <div className="text-gray-600">{t[lang].step1d}</div>
                </div>
              </li>
              <li className="flex gap-3">
                <div className="shrink-0 w-8 h-8 rounded-full border flex items-center justify-center font-semibold">
                  2
                </div>
                <div>
                  <div className="font-medium">{t[lang].step2}</div>
                  <div className="text-gray-600">{t[lang].step2d}</div>
                </div>
              </li>
              <li className="flex gap-3">
                <div className="shrink-0 w-8 h-8 rounded-full border flex items-center justify-center font-semibold">
                  3
                </div>
                <div>
                  <div className="font-medium">{t[lang].step3}</div>
                  <div className="text-gray-600">{t[lang].step3d}</div>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold">{t[lang].why}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[t[lang].why1, t[lang].why2, t[lang].why3].map((item) => (
            <div
              key={item}
              className="rounded-2xl border p-5 text-center font-medium"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold">{t[lang].pricing}</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border p-6">
            <div className="text-lg font-semibold">{t[lang].daily}</div>
            <div className="mt-2 text-2xl font-bold">{t[lang].fromDay}</div>
          </div>
          <div className="rounded-2xl border p-6">
            <div className="text-lg font-semibold">{t[lang].weekly}</div>
            <div className="mt-2 text-2xl font-bold">{t[lang].fromWeek}</div>
          </div>
          <div className="rounded-2xl border p-6">
            <div className="text-lg font-semibold">{t[lang].monthly}</div>
            <div className="mt-2 text-2xl font-bold">{t[lang].askQuote}</div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold">{t[lang].testimonials}</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <blockquote className="rounded-2xl border p-6">
            <p className="text-lg">{t[lang].t1}</p>
            <footer className="mt-3 text-gray-600">{t[lang].t1by}</footer>
          </blockquote>
          <blockquote className="rounded-2xl border p-6">
            <p className="text-lg">{t[lang].t2}</p>
            <footer className="mt-3 text-gray-600">{t[lang].t2by}</footer>
          </blockquote>
        </div>
      </section>

      {/* Contact + Map */}
      <section
        id="contact"
        className="max-w-6xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-2"
      >
        {/* Contact */}
        <div className="rounded-3xl border p-6">
          <h2 className="text-2xl font-bold">{t[lang].contact}</h2>
          <p className="mt-2 text-gray-600">
            Phone: <a href="tel:+34600000000">+34 600 000 000</a>
            <br />
            Email:{" "}
            <a className="underline" href="mailto:hello@tucecarental.com">
              hello@tucecarental.com
            </a>
            <br />
            Address: Tuceca, Málaga
          </p>

          {/* SINGLE, valid form */}
          <form
            method="POST"
            action={FORMSPREE_ENDPOINT}
            className="mt-6 space-y-4"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium">
                {t[lang].name}
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className="mt-1 w-full rounded-xl border px-4 py-2"
                placeholder="John Smith"
              />
            </div>

            <div>
              <label htmlFor="dates" className="block text-sm font-medium">
                {t[lang].dates}
              </label>
              <input
                id="dates"
                name="dates"
                type="text"
                className="mt-1 w-full rounded-xl border px-4 py-2"
                placeholder="10–15 Oct"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className="block text-sm font-medium">
                  {t[lang].email}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="mt-1 w-full rounded-xl border px-4 py-2"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium">
                  {t[lang].phone}
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="mt-1 w-full rounded-xl border px-4 py-2"
                  placeholder="+34 ..."
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium">
                {t[lang].message}
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="mt-1 w-full rounded-xl border px-4 py-2"
                placeholder="Car type, pickup time, special requests…"
              />
            </div>

            {/* Hidden fields – MUST be inside the form */}
            <input type="hidden" name="_redirect" value="/thank-you" />
            <input
              type="hidden"
              name="_subject"
              value="New rental request from website"
            />
            {/* Honeypot */}
            <input
              type="text"
              name="_gotcha"
              style={{ display: "none" }}
              tabIndex={-1}
              autoComplete="off"
            />

            <p className="text-xs text-gray-500">{t[lang].confirmNote}</p>

            <button
              type="submit"
              className="w-full rounded-xl bg-green-600 px-6 py-3 text-white font-semibold hover:bg-green-700 transition"
            >
              {t[lang].send}
            </button>
          </form>
        </div>

        {/* Map */}
        <div className="rounded-3xl overflow-hidden border">
          <div className="p-6">
            <h2 className="text-2xl font-bold">{t[lang].map}</h2>
            <p className="text-gray-600 mt-1">Tuceca, Málaga</p>
          </div>
          <iframe
            title="Tuceca Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3200.3711417425543!2d-4.567941116127464!3d36.6655765038335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd72e5010ec5d5bf%3A0x3b2561bc7390e67b!2sTUCANA%20Lounge%20pub!5e0!3m2!1set!2see!4v1758733254227!5m2!1set!2see"
            width="100%"
            height="380"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="text-sm text-gray-600">
            <div>
              Phone: <a href="tel:+34600000000">+34 600 000 000</a> · Email:{" "}
              <a className="underline" href="mailto:hello@tucecarental.com">
                hello@tucecarental.com
              </a>
            </div>
            <div className="mt-1">{t[lang].footerNote}</div>
          </div>
          <nav className="flex gap-4 text-sm">
            <a className="underline" href="/privacy">
              {t[lang].privacy}
            </a>
            <a className="underline" href="/cookies">
              {t[lang].cookies}
            </a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
