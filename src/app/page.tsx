"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Utensils, 
  Sparkles, 
  Activity, 
  Smartphone, 
  MessageCircle, 
  Zap, 
  Search, 
  Check, 
  ArrowRight,
  TrendingUp,
  Award
} from "lucide-react";

export default function Home() {
  const demos = [
    {
      id: "fuego-barrio",
      title: "Fuego Barrio",
      subtitle: "Gastronomía & Pedidos",
      description: "Menú digital interactivo de alta velocidad con carrito de compras y envío de pedido directo a WhatsApp. Ideal para pizzerías, hamburgueserías y rotiserías.",
      image: "/images/pizza.png",
      icon: Utensils,
      color: "from-orange-500/20 to-red-500/20 border-red-500/30",
      accent: "text-red-400 bg-red-500/10",
      ctaColor: "bg-red-600 hover:bg-red-500 text-white",
      painPoints: [
        "Menú desordenado en fotos de Instagram o PDFs pesados",
        "Pérdida de ventas por no mostrar precios actualizados",
        "Comisiones altas de aplicaciones de delivery"
      ],
      features: [
        "Filtros de categoría sin recarga",
        "Carrito persistente (localStorage)",
        "Generador de mensaje WhatsApp automatizado",
        "QR imprimible listo para mesa/delivery"
      ],
      url: "/fuego-barrio"
    },
    {
      id: "aura-studio",
      title: "Aura Studio",
      subtitle: "Estética, Peluquería & Spa",
      description: "Catálogo de servicios premium y asistente de reserva de turnos interactivo en 3 pasos con confirmación inmediata. Reduce el tiempo de chat y organiza tu agenda.",
      image: "/images/nails.png",
      icon: Sparkles,
      color: "from-teal-500/20 to-emerald-500/20 border-teal-500/30",
      accent: "text-teal-400 bg-teal-500/10",
      ctaColor: "bg-teal-600 hover:bg-teal-500 text-white",
      painPoints: [
        "Horas respondiendo precios y disponibilidad por chat",
        "Ausencias sin aviso y turnos duplicados",
        "Imagen informal o desactualizada frente a competidores"
      ],
      features: [
        "Selector interactivo de servicios con precio/duración",
        "Asistente de turnos intuitivo (3 pasos)",
        "Pre-reserva con recordatorio por WhatsApp",
        "Diseño editorial sofisticado que eleva la marca"
      ],
      url: "/aura-studio"
    },
    {
      id: "pulso-club",
      title: "Pulso Club",
      subtitle: "Fitness Boutique & Pilates",
      description: "Grilla horaria interactiva con control visual de cupos, reserva de clases y comparativa de membresías recurrentes. Ideal para estudios de pilates, yoga y funcional.",
      image: "/images/pilates.png",
      icon: Activity,
      color: "from-sky-500/20 to-indigo-500/20 border-sky-500/30",
      accent: "text-sky-400 bg-sky-500/10",
      ctaColor: "bg-sky-600 hover:bg-sky-500 text-white",
      painPoints: [
        "Límites de cupo sobrepasados o clases vacías",
        "Dificultad para cobrar abonos mensuales a término",
        "Falta de un canal propio que demuestre exclusividad"
      ],
      features: [
        "Calendario semanal responsive con cupos en tiempo real",
        "Selector de membresías y simulador Mercado Pago",
        "Confirmación de clase y ficha de cliente automática",
        "Estructura liviana optimizada para celulares"
      ],
      url: "/pulso-club"
    }
  ];

  const benefits = [
    {
      icon: Zap,
      title: "Carga Instantánea",
      desc: "Lighthouse 90+ garantizado. Los clientes no esperan; tocan y compran."
    },
    {
      icon: MessageCircle,
      title: "Integración con WhatsApp",
      desc: "Canal preferido por el 80% de los argentinos para cerrar ventas sin fricción."
    },
    {
      icon: Search,
      title: "SEO Local Optimizado",
      desc: "Código estructurado para aparecer en Google Maps y búsquedas locales de tu barrio."
    },
    {
      icon: Smartphone,
      title: "Diseño Mobile-First",
      desc: "El 85% de las visitas entra por celular. Nuestras webs se ven impecables en pantalla chica."
    }
  ];

  return (
    <div className="flex-1 flex flex-col font-outfit min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-zinc-950/80 border-b border-zinc-900 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-rose-600 flex items-center justify-center font-bold text-white tracking-wider text-lg">
              D
            </div>
            <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-zinc-100 to-zinc-400 bg-clip-text text-transparent">
              DemoStore<span className="text-rose-500">.ar</span>
            </span>
          </div>
          <Link
            href="https://wa.me/5491112345678?text=Hola,%20vi%20las%20demos%20web%20y%20me%20gustaría%20solicitar%20un%20presupuesto%20para%20mi%20negocio."
            target="_blank"
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm px-4 py-2.5 rounded-lg active:scale-[0.96] transition-all duration-200"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span className="hidden sm:inline">Solicitar Web Personalizada</span>
            <span className="sm:hidden">Consultar</span>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 px-6 border-b border-zinc-900 bg-gradient-to-b from-zinc-950 via-zinc-950 to-zinc-900/40">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-rose-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 rounded-full px-3 py-1 text-xs text-rose-400 font-semibold mb-6">
            <Award className="w-3.5 h-3.5" /> Demos Comerciales - Actualizado Junio 2026
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 text-balance leading-tight">
            Páginas Web de Alto Impacto para Negocios Argentinos
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 text-pretty">
            Elegí una demo en vivo y probá el flujo comercial diseñado para vender más, reducir el soporte repetitivo y profesionalizar tu marca.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#demos"
              className="bg-white hover:bg-zinc-100 text-zinc-950 font-semibold px-6 py-3 rounded-lg flex items-center gap-2 active:scale-[0.96] transition-all duration-200"
            >
              Probar Demos en Vivo <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="https://wa.me/5491112345678?text=Hola,%20me%20gustaría%20saber%20más%20sobre%20las%20webs%20con%20pedido%20por%20WhatsApp%20y%20turnos."
              target="_blank"
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-semibold px-6 py-3 rounded-lg active:scale-[0.96] transition-all duration-200"
            >
              Hablar con un Asesor
            </Link>
          </div>
        </div>
      </section>

      {/* Tech Stats / Benefits */}
      <section className="py-16 px-6 max-w-7xl mx-auto w-full">
        <h2 className="text-xs uppercase tracking-widest text-zinc-500 font-bold text-center mb-10">
          Por qué nuestras webs venden más que una plantilla común
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((b, i) => (
            <div key={i} className="bg-zinc-900/50 border border-zinc-900 rounded-xl p-6 relative group hover:border-zinc-800 transition-all duration-300">
              <div className="h-10 w-10 rounded-lg bg-zinc-800 flex items-center justify-center mb-4 text-rose-500 group-hover:scale-110 transition-transform duration-300">
                <b.icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-white mb-2">{b.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Live Demos Section */}
      <section id="demos" className="py-16 px-6 max-w-7xl mx-auto w-full border-t border-zinc-900">
        <div className="mb-12 text-center md:text-left">
          <h2 className="text-3xl font-bold text-white mb-3">Catálogo de Demos en Vivo</h2>
          <p className="text-zinc-400 max-w-xl">
            Hacé click en cualquiera de las opciones para navegar y probar la experiencia interactiva como si fueras un cliente real.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {demos.map((d) => {
            const Icon = d.icon;
            return (
              <div 
                key={d.id} 
                className={`flex flex-col bg-gradient-to-b ${d.color} border rounded-2xl overflow-hidden hover:scale-[1.01] hover:shadow-2xl hover:shadow-zinc-950/50 transition-all duration-300`}
              >
                {/* Image Wrap */}
                <div className="relative h-48 w-full bg-zinc-950 overflow-hidden group">
                  <Image
                    src={d.image}
                    alt={d.title}
                    fill
                    sizes="(max-w-768px) 100vw, 33vw"
                    className="object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                    priority
                  />
                  {/* Image border outline overlay as per design engineering guidelines */}
                  <div className="absolute inset-0 border border-white/10 pointer-events-none" />
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-zinc-950/80 backdrop-blur-sm border border-zinc-800 text-white">
                    <Icon className="w-3.5 h-3.5 text-rose-500" />
                    {d.subtitle}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{d.title}</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed mb-6">{d.description}</p>

                    {/* Pain points */}
                    <div className="mb-6">
                      <h4 className="text-xs uppercase font-bold text-zinc-400 tracking-wider mb-2">Dolores que resuelve:</h4>
                      <ul className="space-y-1.5">
                        {d.painPoints.map((pain, pi) => (
                          <li key={pi} className="text-xs text-zinc-400 flex items-start gap-2">
                            <span className="text-red-500 font-bold shrink-0">✕</span>
                            <span>{pain}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Features */}
                    <div className="mb-6">
                      <h4 className="text-xs uppercase font-bold text-zinc-400 tracking-wider mb-2">Funciones de la Demo:</h4>
                      <ul className="space-y-1.5">
                        {d.features.map((feat, fi) => (
                          <li key={fi} className="text-xs text-zinc-300 flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Link
                    href={d.url}
                    className={`w-full py-3 px-4 rounded-xl font-bold text-center block ${d.ctaColor} active:scale-[0.96] transition-transform duration-200`}
                  >
                    Probar Demo en Vivo
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* PWA & Conversion highlight */}
      <section className="bg-zinc-900/30 border-t border-b border-zinc-900 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">¿Cómo funciona la venta de estas demos?</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="h-10 w-10 rounded-lg bg-zinc-800 flex items-center justify-center shrink-0 text-rose-500">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Impacto Visual Inmediato</h3>
                  <p className="text-sm text-zinc-400">
                    Las fotos reales de alta calidad y la velocidad del sitio generan confianza al instante en el usuario. Olvidate de plantillas lentas o despersonalizadas.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="h-10 w-10 rounded-lg bg-zinc-800 flex items-center justify-center shrink-0 text-rose-500">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">WhatsApp como Cierre de Ventas</h3>
                  <p className="text-sm text-zinc-400">
                    Integramos WhatsApp enviando resúmenes de pedidos estructurados, consultas de turnos o registros a membresías. Sin comisiones y directo a tu celular.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="h-10 w-10 rounded-lg bg-zinc-800 flex items-center justify-center shrink-0 text-rose-500">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Instalable como PWA</h3>
                  <p className="text-sm text-zinc-400">
                    Los comercios pueden ofrecer a sus clientes instalar la web como una app móvil, apareciendo con un ícono en su pantalla de inicio sin pasar por App Store.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-tr from-zinc-900 to-zinc-950 border border-zinc-800 p-8 rounded-2xl relative">
            <div className="absolute -top-3 -right-3 bg-emerald-600 text-white font-bold text-xs px-3 py-1 rounded-full shadow-lg">
              VENDIBLE
            </div>
            <h3 className="text-xl font-bold text-white mb-4">Propuesta de Valor Comercial</h3>
            <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
              En Argentina, el comercio online de PyMEs físicas creció <strong>+15.2%</strong> (CAME mayo 2026), y 8 de cada 10 clientes prefieren WhatsApp para comunicarse con empresas (El Cronista).
            </p>
            <div className="space-y-3 border-t border-zinc-800 pt-6 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Comisión por venta</span>
                <span className="text-emerald-400 font-bold">0% (Es tuyo)</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Costo de mantenimiento</span>
                <span className="text-zinc-300">Bajísimo (Hosting libre)</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Soporte automático</span>
                <span className="text-zinc-300">WhatsApp precargado</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Filtro de Google Maps</span>
                <span className="text-rose-400 font-bold">Local SEO Incluido</span>
              </div>
            </div>
            <Link
              href="https://wa.me/5491112345678?text=Hola,%20me%20interesa%20adquirir%20la%20solución%20de..."
              target="_blank"
              className="w-full py-3 px-4 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-center block active:scale-[0.96] transition-transform duration-200"
            >
              Consultar Precios de Desarrollo
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-zinc-950 border-t border-zinc-900 py-12 px-6 text-center text-zinc-500 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 DemoStore.ar. Creado para comercialización de sitios web premium en Argentina.</p>
          <div className="flex gap-4">
            <Link href="/fuego-barrio" className="hover:text-zinc-300 transition-colors">Menú Gastronomía</Link>
            <Link href="/aura-studio" className="hover:text-zinc-300 transition-colors">Turnos Estética</Link>
            <Link href="/pulso-club" className="hover:text-zinc-300 transition-colors">Membresías Pilates</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
