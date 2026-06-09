"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Calendar, 
  Clock, 
  Users, 
  MapPin, 
  Star, 
  Check, 
  MessageCircle, 
  TrendingUp, 
  Info,
  ArrowLeft,
  ChevronRight,
  Activity,
  Heart
} from "lucide-react";

interface ClassType {
  id: string;
  name: string;
  intensity: number;
  duration: number;
  description: string;
  target: string;
}

interface ClassSlot {
  id: string;
  time: string;
  className: string;
  instructor: string;
  capacity: number; // Max 8
  enrolled: number;
}

const CLASS_TYPES: ClassType[] = [
  {
    id: "reformer",
    name: "Pilates Reformer",
    intensity: 3,
    duration: 55,
    description: "Entrenamiento de fuerza controlada y flexibilidad utilizando las camillas reformer. Enfoque en control postural y core.",
    target: "Todo público, ideal para rehabilitar y tonificar."
  },
  {
    id: "mat",
    name: "Mat Pilates",
    intensity: 4,
    duration: 50,
    description: "Pilates en colchoneta clásica complementado con bandas elásticas, mancuernas y aros. Mayor desafío de resistencia corporal.",
    target: "Intermedio, excelente para resistencia y abdomen."
  },
  {
    id: "funcional",
    name: "Funcional Express",
    intensity: 5,
    duration: 45,
    description: "Intervalos de alta intensidad que combinan fuerza y cardio. Quema de calorías y aumento del rendimiento físico general.",
    target: "Avanzado, para quienes buscan entrenar con ritmo."
  },
  {
    id: "mobility",
    name: "Mobility & Flex",
    intensity: 2,
    duration: 55,
    description: "Ejercicios de estiramiento asistido, descompresión articular y relajación muscular. Alivio garantizado de tensiones.",
    target: "Cualquier nivel, ideal para relajación y pos-entreno."
  }
];

// Días de lunes a sábado
const DAYS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

const SCHEDULE_DATA: Record<string, ClassSlot[]> = {
  Lunes: [
    { id: "lun-1", time: "08:00", className: "Pilates Reformer", instructor: "Natalia", capacity: 8, enrolled: 8 }, // Completo
    { id: "lun-2", time: "09:30", className: "Mat Pilates", instructor: "Valentina", capacity: 8, enrolled: 7 }, // 1 cupo (terracota)
    { id: "lun-3", time: "11:00", className: "Mobility & Flex", instructor: "Esteban", capacity: 8, enrolled: 3 }, // 5 cupos
    { id: "lun-4", time: "17:00", className: "Pilates Reformer", instructor: "Natalia", capacity: 8, enrolled: 8 },
    { id: "lun-5", time: "18:30", className: "Funcional Express", instructor: "Lucas", capacity: 8, enrolled: 5 },
    { id: "lun-6", time: "20:00", className: "Pilates Reformer", instructor: "Esteban", capacity: 8, enrolled: 2 }
  ],
  Martes: [
    { id: "mar-1", time: "08:00", className: "Funcional Express", instructor: "Lucas", capacity: 8, enrolled: 4 },
    { id: "mar-2", time: "09:30", className: "Pilates Reformer", instructor: "Natalia", capacity: 8, enrolled: 8 },
    { id: "mar-3", time: "11:00", className: "Mat Pilates", instructor: "Valentina", capacity: 8, enrolled: 6 },
    { id: "mar-4", time: "17:00", className: "Mobility & Flex", instructor: "Esteban", capacity: 8, enrolled: 2 },
    { id: "mar-5", time: "18:30", className: "Pilates Reformer", instructor: "Natalia", capacity: 8, enrolled: 7 },
    { id: "mar-6", time: "20:00", className: "Funcional Express", instructor: "Lucas", capacity: 8, enrolled: 8 }
  ],
  Miércoles: [
    { id: "mie-1", time: "08:00", className: "Pilates Reformer", instructor: "Natalia", capacity: 8, enrolled: 8 },
    { id: "mie-2", time: "09:30", className: "Mat Pilates", instructor: "Valentina", capacity: 8, enrolled: 7 },
    { id: "mie-3", time: "11:00", className: "Mobility & Flex", instructor: "Esteban", capacity: 8, enrolled: 1 },
    { id: "mie-4", time: "17:00", className: "Pilates Reformer", instructor: "Natalia", capacity: 8, enrolled: 6 },
    { id: "mie-5", time: "18:30", className: "Funcional Express", instructor: "Lucas", capacity: 8, enrolled: 8 },
    { id: "mie-6", time: "20:00", className: "Pilates Reformer", instructor: "Esteban", capacity: 8, enrolled: 4 }
  ],
  Jueves: [
    { id: "jue-1", time: "08:00", className: "Funcional Express", instructor: "Lucas", capacity: 8, enrolled: 3 },
    { id: "jue-2", time: "09:30", className: "Pilates Reformer", instructor: "Natalia", capacity: 8, enrolled: 8 },
    { id: "jue-3", time: "11:00", className: "Mat Pilates", instructor: "Valentina", capacity: 8, enrolled: 5 },
    { id: "jue-4", time: "17:00", className: "Mobility & Flex", instructor: "Esteban", capacity: 8, enrolled: 0 },
    { id: "jue-5", time: "18:30", className: "Pilates Reformer", instructor: "Natalia", capacity: 8, enrolled: 7 },
    { id: "jue-6", time: "20:00", className: "Funcional Express", instructor: "Lucas", capacity: 8, enrolled: 8 }
  ],
  Viernes: [
    { id: "vie-1", time: "08:00", className: "Pilates Reformer", instructor: "Natalia", capacity: 8, enrolled: 8 },
    { id: "vie-2", time: "09:30", className: "Mat Pilates", instructor: "Valentina", capacity: 8, enrolled: 6 },
    { id: "vie-3", time: "11:00", className: "Mobility & Flex", instructor: "Esteban", capacity: 8, enrolled: 4 },
    { id: "vie-4", time: "17:00", className: "Pilates Reformer", instructor: "Natalia", capacity: 8, enrolled: 8 },
    { id: "vie-5", time: "18:30", className: "Funcional Express", instructor: "Lucas", capacity: 8, enrolled: 7 },
    { id: "vie-6", time: "20:00", className: "Pilates Reformer", instructor: "Esteban", capacity: 8, enrolled: 3 }
  ],
  Sábado: [
    { id: "sab-1", time: "09:00", className: "Pilates Reformer", instructor: "Natalia", capacity: 8, enrolled: 8 },
    { id: "sab-2", time: "10:30", className: "Mat Pilates", instructor: "Valentina", capacity: 8, enrolled: 7 },
    { id: "sab-3", time: "12:00", className: "Mobility & Flex", instructor: "Esteban", capacity: 8, enrolled: 5 }
  ]
};

export default function PulsoClub() {
  const [activeDay, setActiveDay] = useState("Lunes");
  const [selectedSlot, setSelectedSlot] = useState<ClassSlot | null>(null);
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleStartBooking = (slot: ClassSlot) => {
    // Evitar booking si está completo
    if (slot.capacity - slot.enrolled === 0) return;
    
    setSelectedSlot(slot);
    setClientName("");
    setClientPhone("");
    setIsModalOpen(true);
  };

  const sendWhatsAppBooking = () => {
    if (!selectedSlot || !clientName || !clientPhone) {
      alert("Por favor completá todos tus datos.");
      return;
    }

    let message = `💪 *Reserva de Clase - Pulso Club* 💪\n\n`;
    message += `👤 *Socio:* ${clientName}\n`;
    message += `📞 *Celular:* ${clientPhone}\n\n`;
    message += `🗓️ *Clase:* ${selectedSlot.className}\n`;
    message += `📅 *Día:* ${activeDay}\n`;
    message += `🕒 *Horario:* ${selectedSlot.time} hs\n`;
    message += `🧘‍♀️ *Profesor:* ${selectedSlot.instructor}\n\n`;
    message += `📍 Ubicación: Gorriti 4800, Palermo Soho\n`;
    message += `⚠️ _Recordá cancelar tu cupo con un mínimo de 12 hs de anticipación si no podés asistir._\n\n`;
    message += `¡Muchas gracias! Nos vemos en la clase.`;

    const encodedText = encodeURIComponent(message);
    const phoneNumber = "5491155556666"; // WhatsApp Demo Ficticio
    window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, "_blank");
  };

  return (
    <div className="flex-1 flex flex-col font-dm-sans bg-[#FAF9F6] text-zinc-900 min-h-screen">
      {/* Local Business schema JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SportsActivityLocation",
            "name": "Pulso Club - Fitness & Pilates Boutique",
            "image": "https://demostore.ar/images/pilates.png",
            "priceRange": "$$",
            "telephone": "+541155556666",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Gorriti 4800",
              "addressLocality": "Palermo Soho, CABA",
              "addressRegion": "Buenos Aires",
              "postalCode": "C1414",
              "addressCountry": "AR"
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                "opens": "07:00",
                "closes": "21:30"
              },
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Saturday"],
                "opens": "09:00",
                "closes": "14:00"
              }
            ]
          })
        }}
      />

      {/* Header Sticky */}
      <header className="sticky top-0 z-40 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-zinc-200/80 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-zinc-200/50 transition-colors text-zinc-500 hover:text-zinc-900">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="flex items-center gap-2">
              <span className="h-6.5 w-6.5 bg-black rounded-lg flex items-center justify-center font-syne font-black text-white text-xs tracking-widest">P</span>
              <span className="font-syne font-black text-xl tracking-tight text-black">
                PULSO <span className="text-zinc-400 font-medium">CLUB</span>
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide text-zinc-500">
            <a href="#clases" className="hover:text-black transition-colors">Clases</a>
            <a href="#agenda" className="hover:text-black transition-colors">Horarios</a>
            <a href="#planes" className="hover:text-black transition-colors">Planes</a>
            <a href="#faq" className="hover:text-black transition-colors">Políticas</a>
          </nav>

          <a 
            href="#agenda" 
            className="bg-black hover:bg-zinc-800 text-white font-syne font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg active:scale-[0.96] transition-transform duration-200"
          >
            Reservar Clase
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[500px] w-full flex items-center px-6 py-16 overflow-hidden bg-zinc-900">
        <Image
          src="/images/pilates.png"
          alt="Clase de Pilates en Reformers"
          fill
          priority
          className="object-cover object-center opacity-40 brightness-75 scale-105"
        />
        {/* Subtle white outlines as per instructions */}
        <div className="absolute inset-0 border border-white/5 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />

        <div className="max-w-4xl mx-auto w-full relative z-10 text-center">
          <div className="inline-flex items-center gap-1.5 bg-zinc-900/90 border border-zinc-800 rounded-full px-4 py-1 text-xs text-lime-400 font-bold mb-6 tracking-wide">
            <Activity className="w-3.5 h-3.5" /> Boutique Fitness Studio
          </div>
          <h1 className="font-syne font-black text-4xl md:text-7xl text-white mb-6 uppercase tracking-tight leading-none text-balance">
            Entrena con cupos chicos, <span className="text-lime-300 block mt-2">seguimiento real.</span>
          </h1>
          <p className="text-zinc-300 text-base md:text-lg max-w-xl mx-auto mb-8 text-pretty font-light leading-relaxed">
            Clases de Pilates Reformer, Funcional y Movilidad en grupos reducidos de máximo 8 personas. Reservá tu cupo por la web y entrená a tu ritmo.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="#agenda" 
              className="bg-lime-400 hover:bg-lime-350 text-zinc-950 font-syne font-bold px-7 py-3 rounded-lg text-sm active:scale-[0.96] transition-transform duration-200"
            >
              Reservar Mi Clase
            </a>
            <a 
              href="#planes" 
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-semibold px-7 py-3 rounded-lg text-sm active:scale-[0.96] transition-transform duration-200"
            >
              Ver Planes Mensuales
            </a>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white border-b border-zinc-200 py-8 px-4 shadow-xs">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="font-syne font-black text-2xl text-black">MÁX. 8</p>
            <p className="text-xs text-zinc-500 font-semibold uppercase mt-0.5">Personas por Clase</p>
            <p className="text-[10px] text-zinc-400">Atención personalizada</p>
          </div>
          <div>
            <p className="font-syne font-black text-2xl text-black">4.9 ★</p>
            <p className="text-xs text-zinc-500 font-semibold uppercase mt-0.5">Rating en Google</p>
            <p className="text-[10px] text-zinc-400">+300 Socios Activos</p>
          </div>
          <div>
            <p className="font-syne font-black text-2xl text-black">07:00 hs</p>
            <p className="text-xs text-zinc-500 font-semibold uppercase mt-0.5">Primer Turno Diario</p>
            <p className="text-[10px] text-zinc-400">Flexibilidad de horarios</p>
          </div>
          <div>
            <p className="font-syne font-black text-2xl text-black">20 hs</p>
            <p className="text-xs text-zinc-500 font-semibold uppercase mt-0.5">Margen de Reserva</p>
            <p className="text-[10px] text-zinc-400">100% online y automático</p>
          </div>
        </div>
      </section>

      {/* Class Types */}
      <section id="clases" className="py-20 px-4 max-w-6xl mx-auto w-full">
        <div className="mb-12 text-center">
          <h2 className="font-syne font-black text-3xl md:text-5xl text-black uppercase mb-4">
            Nuestros Métodos
          </h2>
          <p className="text-zinc-500 text-sm max-w-lg mx-auto">
            Combinamos técnicas de alineación tradicionales con dinamismo funcional para brindarte el mejor balance corporal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {CLASS_TYPES.map((c) => (
            <div key={c.id} className="bg-white border border-zinc-200 rounded-xl p-6 shadow-xs flex flex-col justify-between hover:border-zinc-350 transition-colors duration-300">
              <div>
                <div className="flex justify-between items-start gap-4 mb-3">
                  <h3 className="font-syne font-bold text-xl text-black">{c.name}</h3>
                  <div className="flex items-center gap-1 bg-zinc-100 rounded-full px-2.5 py-0.5">
                    <span className="text-[10px] text-zinc-500 font-bold uppercase">Intensidad</span>
                    <span className="text-xs font-black text-black">{c.intensity}/5</span>
                  </div>
                </div>
                <p className="text-zinc-650 text-xs leading-relaxed mb-4">{c.description}</p>
              </div>
              <div className="border-t border-zinc-100 pt-4 flex items-center justify-between text-xs">
                <span className="text-zinc-400">
                  ⚡ {c.duration} min. Duración
                </span>
                <span className="text-zinc-500 font-medium italic">
                  🎯 {c.target}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Agenda */}
      <section id="agenda" className="py-20 px-4 bg-zinc-900 text-zinc-100 w-full border-t border-zinc-950">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 text-center">
            <h2 className="font-syne font-black text-3xl md:text-5xl text-white uppercase mb-4">
              Grilla Horaria Semanal
            </h2>
            <p className="text-zinc-400 text-sm max-w-lg mx-auto">
              Seleccioná el día y reservá tu lugar. Cupo máximo de 8 personas por turno.
            </p>
          </div>

          {/* Days selector tabs */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-8 justify-center scrollbar-none">
            {DAYS.map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`px-6 py-3 rounded-lg font-syne font-bold text-xs uppercase tracking-wider transition-all duration-200 shrink-0 ${
                  activeDay === day
                    ? "bg-lime-400 text-zinc-950 shadow-md shadow-lime-900/20"
                    : "bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-700/50"
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          {/* List of classes for active day */}
          <div className="max-w-3xl mx-auto space-y-3">
            {SCHEDULE_DATA[activeDay]?.map((slot) => {
              const spotsLeft = slot.capacity - slot.enrolled;
              return (
                <div 
                  key={slot.id} 
                  className={`bg-zinc-950/80 border p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                    spotsLeft === 0 
                      ? "border-zinc-900 opacity-60" 
                      : spotsLeft <= 2 
                      ? "border-amber-500/30 hover:border-amber-500/50" 
                      : "border-zinc-850 hover:border-zinc-750"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-16 bg-zinc-900 rounded-lg flex flex-col items-center justify-center border border-zinc-800">
                      <Clock className="w-3.5 h-3.5 text-zinc-500 mb-0.5" />
                      <span className="text-sm font-bold text-white tabular-nums">{slot.time}</span>
                    </div>
                    <div>
                      <h4 className="font-syne font-bold text-base text-white">{slot.className}</h4>
                      <p className="text-xs text-zinc-500">Instructor: {slot.instructor}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-0 border-zinc-900 pt-3 sm:pt-0">
                    <div className="text-right">
                      {spotsLeft === 0 ? (
                        <span className="text-xs text-zinc-500 font-bold px-2 py-0.5 bg-zinc-900 rounded uppercase">Completo</span>
                      ) : spotsLeft <= 2 ? (
                        <span className="text-xs text-amber-400 font-bold px-2 py-0.5 bg-amber-500/10 rounded uppercase animate-pulse">Últimos {spotsLeft} cupos</span>
                      ) : (
                        <span className="text-xs text-emerald-400 font-bold px-2 py-0.5 bg-emerald-500/10 rounded uppercase">{spotsLeft} cupos libres</span>
                      )}
                      <p className="text-[10px] text-zinc-500 mt-0.5">Máx. 8 alumnos</p>
                    </div>

                    <button
                      disabled={spotsLeft === 0}
                      onClick={() => handleStartBooking(slot)}
                      className={`px-4 py-2 rounded-lg font-syne font-bold text-xs uppercase tracking-wider transition-all duration-200 active:scale-[0.96] ${
                        spotsLeft === 0
                          ? "bg-zinc-900 text-zinc-600 cursor-not-allowed border border-zinc-800"
                          : spotsLeft <= 2
                          ? "bg-amber-500 hover:bg-amber-400 text-zinc-950"
                          : "bg-white hover:bg-zinc-100 text-zinc-950"
                      }`}
                    >
                      Reservar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Memberships and pricing */}
      <section id="planes" className="py-20 px-4 max-w-6xl mx-auto w-full">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-syne font-black text-3xl md:text-5xl text-black uppercase mb-4">
            Planes y Membresías
          </h2>
          <p className="text-zinc-500 text-sm">
            Elegí el plan que mejor se adapte a tus rutinas y entrená con abonos mensuales fijos sin contratos a largo plazo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Pase Suelto */}
          <div className="bg-white border border-zinc-200 p-6 rounded-xl flex flex-col justify-between hover:border-zinc-350 transition-all">
            <div>
              <h3 className="font-syne font-bold text-lg text-black mb-1">Clase Suelta</h3>
              <p className="text-xs text-zinc-400 mb-4">Para probar la experiencia.</p>
              <ul className="space-y-2 text-xs text-zinc-650 mb-6">
                <li className="flex items-center gap-2">✓ Acceso a 1 clase programada</li>
                <li className="flex items-center gap-2">✓ Válido por 7 días corridos</li>
                <li className="flex items-center gap-2">✓ Reserva sujeta a disponibilidad</li>
              </ul>
            </div>
            <div>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="font-syne font-black text-3xl text-black">$4.500</span>
                <span className="text-xs text-zinc-400">/ clase</span>
              </div>
              <button 
                onClick={() => alert("Simulando Mercado Pago Checkout: Clase Suelta ($4.500)")}
                className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white font-syne font-bold text-xs uppercase tracking-wider rounded-lg active:scale-[0.96] transition-transform duration-200"
              >
                Pagar Pase
              </button>
            </div>
          </div>

          {/* Pack 4 */}
          <div className="bg-white border border-zinc-200 p-6 rounded-xl flex flex-col justify-between hover:border-zinc-350 transition-all">
            <div>
              <h3 className="font-syne font-bold text-lg text-black mb-1">Pack 4 Clases</h3>
              <p className="text-xs text-zinc-400 mb-4">1 vez por semana.</p>
              <ul className="space-y-2 text-xs text-zinc-650 mb-6">
                <li className="flex items-center gap-2">✓ 4 Clases al mes (1 por semana)</li>
                <li className="flex items-center gap-2">✓ Agenda fija o variable</li>
                <li className="flex items-center gap-2">✓ Recuperación con 12h de aviso</li>
              </ul>
            </div>
            <div>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="font-syne font-black text-3xl text-black">$15.000</span>
                <span className="text-xs text-zinc-400">/ mes</span>
              </div>
              <button 
                onClick={() => alert("Simulando Mercado Pago Checkout: Pack 4 Clases ($15.000)")}
                className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white font-syne font-bold text-xs uppercase tracking-wider rounded-lg active:scale-[0.96] transition-transform duration-200"
              >
                Pagar Plan
              </button>
            </div>
          </div>

          {/* Pack 8 Recommended */}
          <div className="bg-white border-2 border-lime-400 p-6 rounded-xl flex flex-col justify-between relative shadow-md">
            <span className="absolute -top-3 right-4 bg-lime-400 text-zinc-950 font-syne font-bold text-[9px] tracking-wider uppercase px-3.5 py-1 rounded-full">
              Recomendado
            </span>
            <div>
              <h3 className="font-syne font-bold text-lg text-black mb-1">Pack 8 Clases</h3>
              <p className="text-xs text-zinc-400 mb-4">2 veces por semana.</p>
              <ul className="space-y-2 text-xs text-zinc-650 mb-6">
                <li className="flex items-center gap-2">✓ 8 Clases al mes (2 por semana)</li>
                <li className="flex items-center gap-2">✓ Acceso a todos los métodos</li>
                <li className="flex items-center gap-2">✓ Reservas prioritarias online</li>
                <li className="flex items-center gap-2">✓ Beneficios de comunidad</li>
              </ul>
            </div>
            <div>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="font-syne font-black text-3xl text-black">$26.000</span>
                <span className="text-xs text-zinc-400">/ mes</span>
              </div>
              <button 
                onClick={() => alert("Simulando Mercado Pago Checkout: Pack 8 Clases ($26.000)")}
                className="w-full py-2.5 bg-lime-400 hover:bg-lime-350 text-zinc-950 font-syne font-bold text-xs uppercase tracking-wider rounded-lg active:scale-[0.96] transition-transform duration-200"
              >
                Pagar Plan
              </button>
            </div>
          </div>

          {/* Pase Libre */}
          <div className="bg-white border border-zinc-200 p-6 rounded-xl flex flex-col justify-between hover:border-zinc-350 transition-all">
            <div>
              <h3 className="font-syne font-bold text-lg text-black mb-1">Pase Libre</h3>
              <p className="text-xs text-zinc-400 mb-4">Entrenamiento diario libre.</p>
              <ul className="space-y-2 text-xs text-zinc-650 mb-6">
                <li className="flex items-center gap-2">✓ Clases ilimitadas mensuales</li>
                <li className="flex items-center gap-2">✓ Máximo 1 reserva por día</li>
                <li className="flex items-center gap-2">✓ Acceso libre a cualquier horario</li>
              </ul>
            </div>
            <div>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="font-syne font-black text-3xl text-black">$42.000</span>
                <span className="text-xs text-zinc-400">/ mes</span>
              </div>
              <button 
                onClick={() => alert("Simulando Mercado Pago Checkout: Pase Libre ($42.000)")}
                className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white font-syne font-bold text-xs uppercase tracking-wider rounded-lg active:scale-[0.96] transition-transform duration-200"
              >
                Pagar Plan
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Rules / FAQ */}
      <section id="faq" className="py-20 px-4 bg-white border-t border-zinc-200 w-full">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-syne font-black text-3xl text-black text-center mb-12">
            Funcionamiento del Club
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-zinc-600">
            <div className="space-y-4">
              <div className="bg-[#FAF9F6] border border-zinc-200 p-5 rounded-xl">
                <h4 className="font-bold text-sm text-black mb-2 flex items-center gap-2">
                  <Info className="w-4 h-4 text-lime-600 shrink-0" /> ¿Cómo reservo y cancelo?
                </h4>
                <p>
                  Las reservas se realizan online a través de esta grilla hasta 1 hora antes de la clase. Para cancelar, debés avisar al menos 12 horas antes. Si cancelás tarde, la clase se descuenta del abono.
                </p>
              </div>
              <div className="bg-[#FAF9F6] border border-zinc-200 p-5 rounded-xl">
                <h4 className="font-bold text-sm text-black mb-2 flex items-center gap-2">
                  <Info className="w-4 h-4 text-lime-600 shrink-0" /> ¿Qué debo llevar a clase?
                </h4>
                <p>
                  Para las clases de Reformer es obligatorio el uso de medias adherentes (con grip). Traé tu botella de agua y una toalla chica de uso personal para colocar en las camillas.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-[#FAF9F6] border border-zinc-200 p-5 rounded-xl">
                <h4 className="font-bold text-sm text-black mb-2 flex items-center gap-2">
                  <Info className="w-4 h-4 text-lime-600 shrink-0" /> ¿Los packs tienen vencimiento?
                </h4>
                <p>
                  Sí, todos los abonos y packs mensuales vencen al finalizar el mes calendario y los cupos no utilizados no se acumulan para el mes siguiente.
                </p>
              </div>
              <div className="bg-[#FAF9F6] border border-zinc-200 p-5 rounded-xl">
                <h4 className="font-bold text-sm text-black mb-2 flex items-center gap-2">
                  <Info className="w-4 h-4 text-lime-600 shrink-0" /> ¿Cómo realizo los pagos?
                </h4>
                <p>
                  Aceptamos transferencias bancarias directas, pagos en efectivo en el mostrador del club, o pagos digitales a través de Mercado Pago (tarjeta de crédito/débito).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location / Horarios / Contact */}
      <section className="py-20 px-4 max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-syne font-black text-3xl text-black mb-6">
              NUESTRA SEDE
            </h2>
            <p className="text-zinc-550 text-sm mb-6 leading-relaxed">
              Ubicado en el corazón de Palermo Soho, nuestro estudio está totalmente equipado con reformers de última generación, aire acondicionado integral, vestuario y un ambiente de luz natural ideal para enfocarse.
            </p>
            <div className="space-y-4 text-sm mb-6">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-black" />
                <span>Gorriti 4800, Palermo Soho, CABA</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-black" />
                <span>Lunes a Viernes de 07:00 a 21:30 | Sábados de 09:00 a 14:00</span>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5 text-black" />
                <span>+54 11 5555-6666</span>
              </div>
            </div>
            <div className="flex gap-4">
              <Link 
                href="https://maps.google.com" 
                target="_blank" 
                className="py-2.5 px-4 bg-zinc-900 hover:bg-zinc-800 text-white font-syne font-bold text-xs uppercase tracking-wider rounded-lg active:scale-[0.96] transition-transform duration-200"
              >
                Ver en Google Maps
              </Link>
              <Link 
                href="https://instagram.com" 
                target="_blank" 
                className="py-2.5 px-4 bg-white hover:bg-zinc-50 border border-zinc-200 text-zinc-800 font-syne font-bold text-xs uppercase tracking-wider rounded-lg active:scale-[0.96] transition-transform duration-200"
              >
                Seguinos en Instagram
              </Link>
            </div>
          </div>
          {/* Map mock */}
          <div className="relative h-64 w-full bg-zinc-150 border border-zinc-250 rounded-xl overflow-hidden flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-200 via-zinc-100 to-[#FAF9F6] opacity-75 pointer-events-none" />
            <div className="text-center z-10">
              <MapPin className="w-10 h-10 text-black mx-auto mb-2 animate-bounce" />
              <p className="text-sm font-bold text-zinc-900">Gorriti 4800</p>
              <p className="text-xs text-zinc-500">Palermo Soho, CABA</p>
              <Link 
                href="https://maps.google.com" 
                target="_blank" 
                className="mt-3 inline-block py-1.5 px-3 bg-black text-white font-syne font-bold text-[10px] rounded uppercase tracking-wider active:scale-[0.96] transition-transform duration-200"
              >
                Cómo Llegar
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 border-t border-zinc-900 py-10 px-4 text-center text-zinc-500 text-xs">
        <p className="mb-2">© 2026 Pulso Club. Todos los derechos reservados.</p>
        <p className="text-[10px]">Esta es una página de demostración comercial creada por DemoStore.ar</p>
      </footer>

      {/* Booking Modal */}
      {isModalOpen && selectedSlot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden border border-zinc-200 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="p-4 bg-zinc-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-lime-400" />
                <h3 className="font-syne font-bold text-base uppercase tracking-tight">Confirmar Reserva de Cupo</h3>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="p-5 space-y-4">
              <div className="bg-[#FAF9F6] border border-zinc-250 p-4 rounded-xl space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Actividad:</span>
                  <span className="font-bold text-black">{selectedSlot.className}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Día:</span>
                  <span className="font-bold text-black">{activeDay}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Hora:</span>
                  <span className="font-bold text-black">{selectedSlot.time} hs</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Instructor:</span>
                  <span className="font-bold text-black">{selectedSlot.instructor}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1 block">Tu Nombre y Apellido</label>
                  <input
                    type="text"
                    placeholder="Ej. Cristian Gómez"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full bg-white border border-zinc-250 rounded-lg p-2.5 text-sm focus:outline-none focus:border-black text-zinc-800"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1 block">Número de Celular</label>
                  <input
                    type="tel"
                    placeholder="Ej. 11 3456 7890"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className="w-full bg-white border border-zinc-250 rounded-lg p-2.5 text-sm focus:outline-none focus:border-black text-zinc-800"
                  />
                </div>
              </div>

              <div className="p-3 bg-lime-50/50 border border-lime-400/20 rounded-lg text-[10px] text-zinc-500 leading-relaxed flex gap-2">
                <span className="text-lime-600 font-bold">💡</span>
                <span>Al enviar la solicitud, enviaremos un WhatsApp precargado al club para verificar tu abono mensual o coordinar la clase de prueba.</span>
              </div>
            </div>

            {/* Actions */}
            <div className="p-4 border-t border-zinc-150 bg-[#FAF9F6] flex gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3 border border-zinc-200 hover:bg-zinc-50 text-zinc-650 font-bold text-xs uppercase tracking-wider rounded-lg"
              >
                Cancelar
              </button>
              <button
                disabled={!clientName || !clientPhone}
                onClick={sendWhatsAppBooking}
                className={`flex-grow py-3 text-white font-syne font-bold text-xs uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 transition-colors ${
                  clientName && clientPhone 
                    ? "bg-emerald-600 hover:bg-emerald-500" 
                    : "bg-zinc-300 cursor-not-allowed"
                }`}
              >
                <MessageCircle className="w-4 h-4 fill-white" /> Reservar por WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
