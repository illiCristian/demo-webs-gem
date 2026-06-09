"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Calendar, 
  Clock, 
  Sparkles, 
  Star, 
  User, 
  MapPin, 
  ChevronRight, 
  Check, 
  MessageCircle, 
  Phone,
  ArrowLeft,
  Info,
  DollarSign
} from "lucide-react";

interface Service {
  id: string;
  name: string;
  price: number;
  duration: number;
  description: string;
  category: string;
  stylist: string;
}

interface Stylist {
  id: string;
  name: string;
  role: string;
  rating: number;
  image: string;
  instagram: string;
}

const SERVICES: Service[] = [
  // Uñas
  {
    id: "unas-kapping",
    name: "Kapping en Gel + Nail Art",
    price: 15000,
    duration: 90,
    description: "Capa protectora de gel para fortalecer tus uñas naturales, incluye esmaltado semipermanente y diseño a mano alzada en 2 uñas.",
    category: "Uñas",
    stylist: "Sofía"
  },
  {
    id: "unas-semi",
    name: "Esmaltado Semipermanente",
    price: 11000,
    duration: 60,
    description: "Limpieza profunda de cutículas, limado anatómico y esmaltado semipermanente de alta duración con brillo cristal.",
    category: "Uñas",
    stylist: "Sofía"
  },
  {
    id: "unas-pedicuria",
    name: "Spa Pedicuría Premium",
    price: 13500,
    duration: 75,
    description: "Exfoliación con sales minerales, máscara nutritiva de fango, remoción de asperezas, masajes relajantes y esmaltado.",
    category: "Uñas",
    stylist: "Sofía"
  },
  // Barbería
  {
    id: "barber-combo",
    name: "Corte de Autor + Diseño de Barba",
    price: 12000,
    duration: 60,
    description: "Corte de cabello a tijera/máquina adaptado a tu estilo + perfilado y rebajado de barba con toalla caliente y loción calmante.",
    category: "Barbería",
    stylist: "Mateo"
  },
  {
    id: "barber-shave",
    name: "Afeitado Tradicional a Navaja",
    price: 9000,
    duration: 45,
    description: "Ritual clásico con aceites suavizantes pre-shave, doble toalla caliente, afeitado fino a navaja y masaje facial hidratante.",
    category: "Barbería",
    stylist: "Mateo"
  },
  // Pelo
  {
    id: "pelo-corte",
    name: "Corte de Pelo de Autor",
    price: 14000,
    duration: 60,
    description: "Diagnóstico capilar preliminar, lavado nutritivo revitalizante, corte personalizado según fisonomía y modelado final.",
    category: "Pelo",
    stylist: "Valentina"
  },
  {
    id: "pelo-nutricion",
    name: "Nutrición de Keratina Profunda",
    price: 18000,
    duration: 90,
    description: "Tratamiento intensivo antifrizz de hidratación profunda que devuelve el brillo, suavidad y elasticidad natural a tu cabello.",
    category: "Pelo",
    stylist: "Valentina"
  },
  // Faciales
  {
    id: "facial-limpieza",
    name: "Limpieza Facial Profunda",
    price: 16000,
    duration: 75,
    description: "Higiene facial con exfoliación física, extracción manual de impurezas, peeling ultrasónico y máscara nutritiva descongestiva.",
    category: "Faciales",
    stylist: "Valentina"
  },
  {
    id: "facial-glow",
    name: "Tratamiento Anti-age Glow",
    price: 20000,
    duration: 60,
    description: "Iluminación facial inmediata con suero concentrado de vitamina C pura, masaje tensor manual y máscara de colágeno.",
    category: "Faciales",
    stylist: "Sofía"
  }
];

const STYLISTS: Stylist[] = [
  {
    id: "sofia",
    name: "Sofía",
    role: "Especialista en Uñas & Estética",
    rating: 4.9,
    image: "/images/nails.png",
    instagram: "https://instagram.com"
  },
  {
    id: "mateo",
    name: "Mateo",
    role: "Estilista Masculino & Barbero",
    rating: 4.9,
    image: "/images/nails.png",
    instagram: "https://instagram.com"
  },
  {
    id: "valentina",
    name: "Valentina",
    role: "Colorista & Cuidado Capilar/Facial",
    rating: 4.8,
    image: "/images/nails.png",
    instagram: "https://instagram.com"
  }
];

const TIME_SLOTS = ["09:00", "10:30", "12:00", "13:30", "15:00", "16:30", "18:00", "19:30"];

export default function AuraStudio() {
  const [activeCategory, setActiveCategory] = useState("Uñas");
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedStylist, setSelectedStylist] = useState<Stylist | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [isWizardOpen, setIsWizardOpen] = useState(false);

  const categories = ["Uñas", "Barbería", "Pelo", "Faciales"];

  // Generar próximos 7 días hábiles (excluye domingos)
  const getNextDays = () => {
    const days = [];
    const date = new Date();
    const formatter = new Intl.DateTimeFormat("es-AR", { weekday: "short", day: "numeric", month: "short" });
    
    for (let i = 0; i < 10; i++) {
      const tempDate = new Date(date);
      tempDate.setDate(date.getDate() + i);
      if (tempDate.getDay() !== 0) { // No domingos
        days.push({
          raw: tempDate.toISOString().split("T")[0],
          formatted: formatter.format(tempDate)
        });
      }
    }
    return days;
  };

  const daysList = getNextDays();

  // Reset reservation state
  const resetBooking = () => {
    setSelectedService(null);
    setSelectedStylist(null);
    setSelectedDate("");
    setSelectedTime("");
    setClientName("");
    setClientPhone("");
    setStep(1);
  };

  const handleStartBooking = (service: Service) => {
    resetBooking();
    setSelectedService(service);
    // Auto select default stylist for service
    const stylist = STYLISTS.find(s => s.name === service.stylist) || STYLISTS[0];
    setSelectedStylist(stylist);
    setStep(2);
    setIsWizardOpen(true);
  };

  const sendWhatsAppBooking = () => {
    if (!selectedService || !selectedStylist || !selectedDate || !selectedTime || !clientName || !clientPhone) {
      alert("Por favor completa todos tus datos.");
      return;
    }

    const formattedDate = daysList.find(d => d.raw === selectedDate)?.formatted || selectedDate;

    let message = `🌸 *Reserva de Turno - Aura Studio* 🌸\n\n`;
    message += `👤 *Cliente:* ${clientName}\n`;
    message += `📞 *Teléfono:* ${clientPhone}\n\n`;
    message += `💅 *Servicio:* ${selectedService.name} ($${selectedService.price.toLocaleString("es-AR")})\n`;
    message += `⏰ *Duración:* ${selectedService.duration} min\n`;
    message += `💆‍♀️ *Profesional:* ${selectedStylist.name}\n`;
    message += `📅 *Fecha:* ${formattedDate}\n`;
    message += `🕒 *Horario:* ${selectedTime} hs\n\n`;
    message += `📍 Dirección: Av. Libertador 2200, Palermo\n`;
    message += `⚠️ _Recuerda que para confirmar tu turno solicitamos una seña del 20%._\n\n`;
    message += `¡Muchas gracias! Espero la confirmación.`;

    const encodedText = encodeURIComponent(message);
    const phoneNumber = "5491144445555"; // WhatsApp Demo Ficticio
    window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, "_blank");
  };

  return (
    <div className="flex-1 flex flex-col font-mulish bg-[#faf9f6] text-zinc-800 min-h-screen">
      {/* Local SEO Schema.org */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HealthAndBeautyBusiness",
            "name": "Aura Studio - Belleza y Estética",
            "image": "https://demostore.ar/images/nails.png",
            "priceRange": "$$$",
            "telephone": "+541144445555",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Av. Libertador 2200",
              "addressLocality": "Palermo, CABA",
              "addressRegion": "Buenos Aires",
              "postalCode": "C1425",
              "addressCountry": "AR"
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                "opens": "09:00",
                "closes": "20:00"
              }
            ]
          })
        }}
      />

      {/* Header Sticky */}
      <header className="sticky top-0 z-40 bg-[#faf9f6]/95 backdrop-blur-md border-b border-zinc-200/80 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-zinc-200/50 transition-colors text-zinc-500 hover:text-zinc-900">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <span className="font-cormorant font-bold text-2xl md:text-3xl tracking-wide text-zinc-900">
              AURA <span className="font-light text-zinc-500 italic">Studio</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide text-zinc-500">
            <a href="#servicios" className="hover:text-zinc-900 transition-colors">Servicios</a>
            <a href="#profesionales" className="hover:text-zinc-900 transition-colors">Equipo</a>
            <a href="#galeria" className="hover:text-zinc-900 transition-colors">Trabajos</a>
            <a href="#faq" className="hover:text-zinc-900 transition-colors">Políticas</a>
          </nav>

          <a 
            href="#servicios" 
            className="bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-sm px-5 py-2.5 rounded-lg tracking-wider uppercase active:scale-[0.96] transition-transform duration-200"
          >
            Reservar Turno
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[500px] w-full flex items-center px-6 py-16 overflow-hidden">
        <div className="absolute inset-0 bg-[#f4f2ee]/50 pointer-events-none" />
        <Image
          src="/images/nails.png"
          alt="Spa de uñas Aura Studio"
          fill
          priority
          className="object-cover object-center opacity-40 mix-blend-multiply brightness-[1.02]"
        />
        {/* Subtle white outlines as per instructions */}
        <div className="absolute inset-0 border border-white/10 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#faf9f6] via-[#faf9f6]/95 to-transparent" />

        <div className="max-w-3xl mx-auto lg:mx-0 lg:ml-24 w-full relative z-10 text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 bg-[#e6e8e3] border border-[#5a6b5c]/10 rounded-full px-3.5 py-1 text-xs text-[#5a6b5c] font-bold tracking-wider uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5 fill-[#5a6b5c]" /> Bienestar y Estética Premium
          </div>
          <h1 className="font-cormorant text-5xl md:text-7xl font-light text-zinc-900 mb-6 tracking-tight leading-tight text-pretty">
            Turnos de belleza, piel y estilo <span className="font-semibold italic block text-[#d67b6b]">sin vueltas.</span>
          </h1>
          <p className="text-zinc-650 text-base md:text-lg max-w-lg mb-8 text-pretty leading-relaxed">
            Elegí tu servicio favorito, seleccioná al profesional y reservá tu horario al instante desde el celular. Rápido, transparente y a tu medida.
          </p>
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
            <a 
              href="#servicios" 
              className="bg-zinc-900 hover:bg-zinc-800 text-white font-bold px-7 py-3 rounded-lg tracking-wider uppercase text-sm active:scale-[0.96] transition-transform duration-200"
            >
              Ver Servicios & Precios
            </a>
            <a 
              href="#contacto" 
              className="bg-white hover:bg-zinc-50 border border-zinc-200 text-zinc-800 font-semibold px-7 py-3 rounded-lg text-sm active:scale-[0.96] transition-transform duration-200"
            >
              Cómo Llegar
            </a>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white border-t border-b border-zinc-100 py-8 px-4 shadow-sm">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="flex text-yellow-500 gap-0.5 justify-center mb-1.5">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-500" />)}
            </div>
            <p className="text-sm font-bold text-zinc-900">4.9 en Google</p>
            <p className="text-xs text-zinc-400">+1.200 Turnos Agendados</p>
          </div>
          <div className="flex flex-col items-center">
            <Calendar className="w-5.5 h-5.5 text-[#d67b6b] mb-1.5" />
            <p className="text-sm font-bold text-zinc-900">Reserva 24/7</p>
            <p className="text-xs text-zinc-400">Sin llamadas ni esperas</p>
          </div>
          <div className="flex flex-col items-center">
            <Clock className="w-5.5 h-5.5 text-[#d67b6b] mb-1.5" />
            <p className="text-sm font-bold text-zinc-900">Puntualidad Absoluta</p>
            <p className="text-xs text-zinc-400">Atención en tu horario</p>
          </div>
          <div className="flex flex-col items-center">
            <MessageCircle className="w-5.5 h-5.5 text-[#d67b6b] mb-1.5" />
            <p className="text-sm font-bold text-zinc-900">Atención Directa</p>
            <p className="text-xs text-zinc-400">Soporte rápido por WhatsApp</p>
          </div>
        </div>
      </section>

      {/* Service Selection */}
      <section id="servicios" className="py-20 px-4 max-w-6xl mx-auto w-full">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-cormorant text-4xl md:text-5xl font-light text-zinc-900 mb-4 tracking-tight">
            Nuestros <span className="font-semibold italic text-[#5a6b5c]">Servicios</span>
          </h2>
          <p className="text-zinc-500 text-sm">
            Elegí una categoría y tocá en &quot;Reservar Turno&quot; para abrir la agenda interactiva y elegir tu slot disponible.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-200 ${
                activeCategory === cat 
                  ? "bg-[#5a6b5c] text-white shadow-md shadow-zinc-800/10" 
                  : "bg-white text-zinc-500 hover:text-zinc-900 border border-zinc-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {SERVICES.filter((s) => s.category === activeCategory).map((service) => (
            <div 
              key={service.id} 
              className="bg-white border border-zinc-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start gap-4 mb-2">
                  <h3 className="font-bold text-lg text-zinc-900">{service.name}</h3>
                  <span className="font-bold text-zinc-900 text-lg tabular-nums">
                    ${service.price.toLocaleString("es-AR")}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-zinc-400 mb-4">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {service.duration} minutos
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5" /> Profesional: {service.stylist}
                  </span>
                </div>
                <p className="text-zinc-500 text-xs leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <button
                onClick={() => handleStartBooking(service)}
                className="w-full py-2.5 bg-[#fcf3f0] hover:bg-[#fae6e0] text-[#d67b6b] font-bold text-xs tracking-wider uppercase rounded-lg active:scale-[0.96] transition-all duration-250 flex items-center justify-center gap-1.5"
              >
                Reservar Turno <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Styled Professionals */}
      <section id="profesionales" className="py-20 px-4 bg-white border-t border-b border-zinc-150/40 w-full">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="font-cormorant text-4xl md:text-5xl font-light text-zinc-900 mb-4 tracking-tight">
              Especialistas en <span className="font-semibold italic text-[#d67b6b]">Detalles</span>
            </h2>
            <p className="text-zinc-500 text-sm">
              Contamos con un equipo enfocado en el cuidado personalizado y las últimas tendencias.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {STYLISTS.map((s) => (
              <div key={s.id} className="bg-[#faf9f6] border border-zinc-100 rounded-xl overflow-hidden p-5 text-center flex flex-col justify-between group">
                <div className="relative h-44 w-44 mx-auto rounded-full overflow-hidden mb-4 bg-zinc-200">
                  <Image
                    src={s.image}
                    alt={s.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Subtle 1px overlay border for image outline */}
                  <div className="absolute inset-0 rounded-full border border-black/10 pointer-events-none" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-zinc-900 mb-1">{s.name}</h3>
                  <p className="text-xs text-zinc-400 mb-3">{s.role}</p>
                  <div className="flex items-center justify-center gap-1 text-yellow-500 text-xs font-bold mb-4">
                    <Star className="w-4 h-4 fill-yellow-500" /> {s.rating}
                  </div>
                </div>
                <Link
                  href={s.instagram}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 text-xs text-[#5a6b5c] font-bold justify-center hover:underline"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                  <span>Instagram</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Styled Packages */}
      <section className="py-20 px-4 max-w-6xl mx-auto w-full">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-cormorant text-4xl md:text-5xl font-light text-zinc-900 mb-4 tracking-tight">
            Packs de <span className="font-semibold italic text-[#5a6b5c]">Mantenimiento</span>
          </h2>
          <p className="text-zinc-500 text-sm">
            Ahorrá con nuestros abonos de membresía mensual y garantizá tu glow durante todo el año.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="bg-white border border-zinc-100 p-6 rounded-xl flex flex-col justify-between relative">
            <div>
              <span className="absolute -top-3 right-4 bg-[#e6e8e3] text-[#5a6b5c] font-bold text-[10px] tracking-wider uppercase px-3.5 py-1 rounded-full border border-[#5a6b5c]/10">
                Ahorro 15%
              </span>
              <h3 className="font-bold text-lg text-zinc-900 mb-2">Mantenimiento Uñas</h3>
              <p className="text-zinc-400 text-xs mb-4">Abono mensual recurrente.</p>
              <ul className="space-y-2 text-xs text-zinc-650 mb-6">
                <li className="flex items-center gap-2">✓ 2 Esmaltados Semipermanentes</li>
                <li className="flex items-center gap-2">✓ 1 Spa Pedicuría Premium</li>
                <li className="flex items-center gap-2">✓ Turnos preferenciales asegurados</li>
              </ul>
            </div>
            <div>
              <div className="flex items-baseline gap-1.5 mb-4">
                <span className="font-bold text-2xl text-zinc-900">$31.000</span>
                <span className="text-xs text-zinc-400">/ mes</span>
              </div>
              <button 
                onClick={() => {
                  alert("Turno pre-seleccionado: Pack Uñas Mensual. Te redirigiremos al booking.");
                  handleStartBooking(SERVICES[1]); // Default esmalte
                }}
                className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs tracking-wider uppercase rounded-lg active:scale-[0.96] transition-transform duration-200"
              >
                Suscribirme
              </button>
            </div>
          </div>

          <div className="bg-white border-2 border-[#d67b6b]/30 p-6 rounded-xl flex flex-col justify-between relative">
            <div>
              <span className="absolute -top-3 right-4 bg-[#fcf3f0] text-[#d67b6b] font-bold text-[10px] tracking-wider uppercase px-3.5 py-1 rounded-full border border-[#d67b6b]/10">
                Recomendado
              </span>
              <h3 className="font-bold text-lg text-zinc-900 mb-2">Facial Glow Pack</h3>
              <p className="text-zinc-400 text-xs mb-4">Renovación mensual de piel.</p>
              <ul className="space-y-2 text-xs text-zinc-650 mb-6">
                <li className="flex items-center gap-2">✓ 2 Limpiezas Faciales Profundas</li>
                <li className="flex items-center gap-2">✓ 1 Tratamiento Hidratante Labios</li>
                <li className="flex items-center gap-2">✓ 10% OFF en productos cosméticos</li>
              </ul>
            </div>
            <div>
              <div className="flex items-baseline gap-1.5 mb-4">
                <span className="font-bold text-2xl text-zinc-900">$28.000</span>
                <span className="text-xs text-zinc-400">/ mes</span>
              </div>
              <button 
                onClick={() => {
                  alert("Turno pre-seleccionado: Glow Facial Pack.");
                  handleStartBooking(SERVICES[7]); // Limpieza facial
                }}
                className="w-full py-2.5 bg-[#d67b6b] hover:bg-[#c46a5b] text-white font-bold text-xs tracking-wider uppercase rounded-lg active:scale-[0.96] transition-transform duration-200"
              >
                Suscribirme
              </button>
            </div>
          </div>

          <div className="bg-white border border-zinc-100 p-6 rounded-xl flex flex-col justify-between relative">
            <div>
              <span className="absolute -top-3 right-4 bg-[#e6e8e3] text-[#5a6b5c] font-bold text-[10px] tracking-wider uppercase px-3.5 py-1 rounded-full border border-[#5a6b5c]/10">
                Ahorro 12%
              </span>
              <h3 className="font-bold text-lg text-zinc-900 mb-2">Corte + Barba Mensual</h3>
              <p className="text-zinc-400 text-xs mb-4">Para el cuidado constante.</p>
              <ul className="space-y-2 text-xs text-zinc-650 mb-6">
                <li className="flex items-center gap-2">✓ 2 Turnos de Corte + Barba</li>
                <li className="flex items-center gap-2">✓ Perfumado y toalla caliente</li>
                <li className="flex items-center gap-2">✓ Atención prioritaria de agenda</li>
              </ul>
            </div>
            <div>
              <div className="flex items-baseline gap-1.5 mb-4">
                <span className="font-bold text-2xl text-zinc-900">$21.000</span>
                <span className="text-xs text-zinc-400">/ mes</span>
              </div>
              <button 
                onClick={() => {
                  alert("Turno pre-seleccionado: Corte + Barba.");
                  handleStartBooking(SERVICES[3]); // Corte barbero
                }}
                className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs tracking-wider uppercase rounded-lg active:scale-[0.96] transition-transform duration-200"
              >
                Suscribirme
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Policies / FAQ */}
      <section id="faq" className="py-20 px-4 bg-white border-t border-zinc-100 w-full">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-cormorant text-4xl font-light text-zinc-900 text-center mb-12">
            Políticas del Studio & <span className="font-semibold italic text-[#5a6b5c]">Reservas</span>
          </h2>
          <div className="space-y-6">
            <div className="bg-[#faf9f6] border border-zinc-100 p-5 rounded-xl">
              <h4 className="font-bold text-sm text-zinc-900 mb-2 flex items-center gap-2">
                <Info className="w-4 h-4 text-[#d67b6b] shrink-0" /> ¿Cómo confirmo mi turno?
              </h4>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Para asegurar el compromiso del slot horario, solicitamos una seña equivalente al 20% del servicio mediante transferencia bancaria o Mercado Pago. El saldo se cancela en el local.
              </p>
            </div>
            <div className="bg-[#faf9f6] border border-zinc-100 p-5 rounded-xl">
              <h4 className="font-bold text-sm text-zinc-900 mb-2 flex items-center gap-2">
                <Info className="w-4 h-4 text-[#d67b6b] shrink-0" /> ¿Qué pasa si necesito cancelar?
              </h4>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Podés reprogramar o cancelar sin cargo avisando al menos 24 horas antes del turno. Pasado ese lapso de tiempo, la seña no es reembolsable.
              </p>
            </div>
            <div className="bg-[#faf9f6] border border-zinc-100 p-5 rounded-xl">
              <h4 className="font-bold text-sm text-zinc-900 mb-2 flex items-center gap-2">
                <Info className="w-4 h-4 text-[#d67b6b] shrink-0" /> ¿Tienen tolerancia de demora?
              </h4>
              <p className="text-xs text-zinc-500 leading-relaxed">
                La tolerancia máxima es de 10 minutos para no comprometer el turno del siguiente cliente. Si demorás más, es posible que debamos reajustar el servicio o reprogramar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location / Payment */}
      <section id="contacto" className="py-20 px-4 max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-cormorant text-4xl font-light text-zinc-900 mb-6">
              NUESTRO <span className="font-semibold italic text-[#d67b6b]">STUDIO</span>
            </h2>
            <p className="text-zinc-550 text-sm mb-6 leading-relaxed">
              Ubicado en una hermosa zona residencial de Palermo, con un diseño cálido e iluminación pensada para que te sientas en paz desde el primer segundo.
            </p>
            <div className="space-y-4 text-sm mb-6">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#d67b6b]" />
                <span>Av. Libertador 2200, Palermo, CABA</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#d67b6b]" />
                <span>Lunes a Sábados de 09:00 a 20:00 hs</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#d67b6b]" />
                <span>+54 11 4444-5555</span>
              </div>
            </div>
            <div className="flex gap-4">
              <Link 
                href="https://maps.google.com" 
                target="_blank" 
                className="py-2.5 px-4 bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-wider rounded-lg active:scale-[0.96] transition-transform duration-200"
              >
                Cómo Llegar
              </Link>
              <Link 
                href="https://instagram.com" 
                target="_blank" 
                className="py-2.5 px-4 bg-white hover:bg-zinc-50 border border-zinc-200 text-zinc-800 font-bold text-xs uppercase tracking-wider rounded-lg active:scale-[0.96] transition-transform duration-200"
              >
                Instagram
              </Link>
            </div>
          </div>
          {/* Map placeholder */}
          <div className="relative h-64 w-full bg-[#f4f2ee] border border-zinc-200 rounded-xl overflow-hidden flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-100 via-[#f4f2ee] to-[#faf9f6] opacity-60 pointer-events-none" />
            <div className="text-center z-10">
              <MapPin className="w-10 h-10 text-[#d67b6b] mx-auto mb-2 animate-bounce" />
              <p className="text-sm font-bold text-zinc-900">Av. Libertador 2200</p>
              <p className="text-xs text-zinc-400">Palermo, CABA</p>
              <Link 
                href="https://maps.google.com" 
                target="_blank" 
                className="mt-3 inline-block py-1.5 px-3 bg-[#5a6b5c] text-white font-bold text-[10px] rounded uppercase tracking-widest active:scale-[0.96] transition-transform duration-200"
              >
                Cómo Llegar
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-zinc-200 py-10 px-4 text-center text-zinc-400 text-xs">
        <p className="mb-2">© 2026 Aura Studio. Todos los derechos reservados.</p>
        <p className="text-[10px]">Esta es una página de demostración comercial creada por DemoStore.ar</p>
      </footer>

      {/* Scheduling Wizard Drawer */}
      {isWizardOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white h-full border-l border-zinc-200 flex flex-col justify-between animate-in slide-in-from-right duration-250">
            {/* Header */}
            <div className="p-4 border-b border-zinc-150 flex items-center justify-between bg-[#faf9f6]">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#d67b6b]" />
                <h3 className="font-cormorant font-bold text-lg text-zinc-900">Reserva de Turno</h3>
              </div>
              <button 
                onClick={() => setIsWizardOpen(false)}
                className="p-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-500 hover:text-zinc-800"
              >
                ✕
              </button>
            </div>

            {/* Stepper Wizard */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {/* Step counter */}
              <div className="flex items-center justify-between border-b border-zinc-100 pb-3 mb-2">
                <span className="text-xs text-zinc-400 uppercase font-bold tracking-wider">Paso {step} de 3</span>
                <span className="text-xs text-[#5a6b5c] font-bold">
                  {step === 2 && "Elegir Día y Hora"}
                  {step === 3 && "Confirmar Turno"}
                </span>
              </div>

              {/* SERVICE SELECTED SUMMARY ALWAYS VISIBLE */}
              {selectedService && (
                <div className="bg-[#faf9f6] border border-zinc-100 p-3 rounded-lg flex justify-between items-center text-xs">
                  <div>
                    <p className="font-bold text-zinc-900">{selectedService.name}</p>
                    <p className="text-zinc-400 font-medium">{selectedService.duration} min — con {selectedStylist?.name}</p>
                  </div>
                  <span className="font-bold text-zinc-900">${selectedService.price.toLocaleString("es-AR")}</span>
                </div>
              )}

              {/* STEP 2: STYLIST (AUTOSELECT) + DATE & HOUR */}
              {step === 2 && (
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2 block">
                      Profesional Asignado:
                    </label>
                    <div className="flex gap-3 items-center bg-[#faf9f6] p-3 border border-zinc-100 rounded-lg">
                      <div className="h-10 w-10 bg-zinc-200 rounded-full overflow-hidden relative">
                        <Image src="/images/nails.png" fill alt="Stylist" className="object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-sm text-zinc-900">{selectedStylist?.name}</p>
                        <p className="text-[10px] text-zinc-400">{selectedStylist?.role}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2 block">
                      Seleccionar Fecha:
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {daysList.map((day) => (
                        <button
                          key={day.raw}
                          onClick={() => setSelectedDate(day.raw)}
                          className={`p-2.5 rounded-lg text-center flex flex-col items-center justify-center border transition-all duration-200 ${
                            selectedDate === day.raw
                              ? "bg-[#5a6b5c] text-white border-transparent"
                              : "bg-white border-zinc-200 text-zinc-650 hover:border-zinc-350"
                          }`}
                        >
                          <span className="text-[9px] font-extrabold uppercase opacity-80">{day.formatted.split(" ")[0]}</span>
                          <span className="text-sm font-bold mt-0.5">{day.formatted.split(" ")[1]}</span>
                          <span className="text-[8px] font-medium uppercase mt-0.5 opacity-80">{day.formatted.split(" ")[2]}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {selectedDate && (
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2 block">
                        Horarios Disponibles:
                      </label>
                      <div className="grid grid-cols-4 gap-2">
                        {TIME_SLOTS.map((time) => (
                          <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`py-2 text-center rounded-lg text-xs font-bold border transition-all duration-200 ${
                              selectedTime === time
                                ? "bg-[#d67b6b] text-white border-transparent"
                                : "bg-white border-zinc-250 text-zinc-700 hover:border-zinc-350"
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 3: CLIENT DETAILS */}
              {step === 3 && (
                <div className="space-y-4">
                  <div className="bg-[#fcf3f0]/50 border border-[#d67b6b]/10 p-4 rounded-xl space-y-2 text-xs">
                    <p className="font-bold text-zinc-900">Resumen del Turno:</p>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Día:</span>
                      <span className="font-bold text-zinc-900">
                        {daysList.find(d => d.raw === selectedDate)?.formatted}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Hora:</span>
                      <span className="font-bold text-zinc-900">{selectedTime} hs</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Especialista:</span>
                      <span className="font-bold text-zinc-900">{selectedStylist?.name}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1 block">Tu Nombre Completo</label>
                      <input
                        type="text"
                        placeholder="Ej. Cristian Gómez"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        className="w-full bg-white border border-zinc-250 rounded-lg p-2.5 text-sm focus:outline-none focus:border-[#5a6b5c] text-zinc-800"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1 block">Número de Celular</label>
                      <input
                        type="tel"
                        placeholder="Ej. 11 3456 7890"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        className="w-full bg-white border border-zinc-250 rounded-lg p-2.5 text-sm focus:outline-none focus:border-[#5a6b5c] text-zinc-800"
                      />
                    </div>
                    <div className="p-3 bg-[#faf9f6] border border-zinc-150 rounded-lg text-[10px] text-zinc-500 leading-relaxed">
                      💡 Enviaremos esta información por WhatsApp para coordinar el pago de la seña (20%) y asegurar tu turno de forma automática.
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Buttons */}
            <div className="p-4 border-t border-zinc-150 bg-[#faf9f6] flex gap-3">
              {step > 2 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="flex-1 py-3 border border-zinc-200 hover:bg-zinc-50 text-zinc-650 font-bold text-xs tracking-wider uppercase rounded-lg"
                >
                  Volver
                </button>
              )}
              {step === 2 && (
                <button
                  disabled={!selectedDate || !selectedTime}
                  onClick={() => setStep(3)}
                  className={`flex-grow py-3 text-white font-bold text-xs tracking-wider uppercase rounded-lg transition-colors duration-200 ${
                    selectedDate && selectedTime 
                      ? "bg-zinc-900 hover:bg-zinc-800" 
                      : "bg-zinc-300 cursor-not-allowed"
                  }`}
                >
                  Continuar
                </button>
              )}
              {step === 3 && (
                <button
                  disabled={!clientName || !clientPhone}
                  onClick={sendWhatsAppBooking}
                  className={`flex-grow py-3 text-white font-bold text-xs tracking-wider uppercase rounded-lg flex items-center justify-center gap-2 transition-colors duration-200 ${
                    clientName && clientPhone 
                      ? "bg-emerald-600 hover:bg-emerald-500" 
                      : "bg-zinc-300 cursor-not-allowed"
                  }`}
                >
                  <MessageCircle className="w-4 h-4 fill-white" /> Enviar por WhatsApp
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
