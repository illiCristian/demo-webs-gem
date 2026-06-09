"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ShoppingBag, 
  Plus, 
  Minus, 
  X, 
  MessageCircle, 
  MapPin, 
  Clock, 
  Star, 
  Bike, 
  QrCode, 
  Share2, 
  Phone,
  ArrowLeft,
  DollarSign,
  Heart
} from "lucide-react";

interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  tag?: "Popular" | "Veggie" | "Picante" | "Nuevo";
}

interface CartItem {
  item: MenuItem;
  quantity: number;
}

const MENU_ITEMS: MenuItem[] = [
  // Pizzas
  {
    id: "pizza-margherita",
    name: "Pizza Margherita",
    price: 8500,
    description: "Salsa de tomate casera, mozzarella hilada, albahaca fresca de nuestra huerta y aceite de oliva virgen extra.",
    category: "Pizzas",
    image: "/images/pizza.png",
    tag: "Veggie"
  },
  {
    id: "pizza-fuego",
    name: "Pizza Fuego di Tono",
    price: 10500,
    description: "Salsa de tomate, mozzarella, pepperoni curado, rodajas de jalapeño fresco y un toque de miel orgánica picante.",
    category: "Pizzas",
    image: "/images/pizza.png",
    tag: "Picante"
  },
  {
    id: "pizza-fugazzeta",
    name: "Fugazzeta Rellena de Barrio",
    price: 12000,
    description: "Doble masa rellena con abundante mozzarella hilada, cebolla blanca en pluma caramelizada y orégano fresco.",
    category: "Pizzas",
    image: "/images/pizza.png",
    tag: "Popular"
  },
  // Burgers
  {
    id: "burger-classic",
    name: "Smash Burger Clásica",
    price: 9500,
    description: "Doble medallón de carne smash de pastura (120g c/u), queso cheddar derretido, lechuga capuchina, aderezo secreto y papas fritas.",
    category: "Burgers",
    image: "/images/burger.png",
    tag: "Popular"
  },
  {
    id: "burger-bacon",
    name: "Bacon Smash Burger",
    price: 11000,
    description: "Doble medallón smash, triple queso cheddar, panceta ahumada crujiente, cebolla caramelizada y salsa BBQ ahumada artesanal.",
    category: "Burgers",
    image: "/images/burger.png",
    tag: "Nuevo"
  },
  {
    id: "burger-veggie",
    name: "Veggie Burger de Lentejas",
    price: 8800,
    description: "Medallón casero de lentejas y quinoa, queso cheddar vegetal, tomate fresco, rúcula y mayonesa vegana de ajo asado.",
    category: "Burgers",
    image: "/images/burger.png",
    tag: "Veggie"
  },
  // Empanadas
  {
    id: "emp-carne",
    name: "Carne Cortada a Cuchillo",
    price: 1200,
    description: "Relleno de carne de vacío cocido a fuego lento con cebolla de verdeo, comino y ají molido de Cachi. Horneada a leña.",
    category: "Empanadas",
    image: "/images/pizza.png",
    tag: "Popular"
  },
  {
    id: "emp-jyq",
    name: "Empanada Jamón y Queso",
    price: 1100,
    description: "Jamón cocido natural cortado en cubos y mozzarella cremosa con un toque de provolone hilado.",
    category: "Empanadas",
    image: "/images/pizza.png"
  },
  {
    id: "emp-humita",
    name: "Empanada de Humita",
    price: 1150,
    description: "Choclo dulce rallado, pimiento rojo asado, salsa blanca espesa y queso parmesano rallado.",
    category: "Empanadas",
    image: "/images/pizza.png",
    tag: "Veggie"
  },
  // Bebidas
  {
    id: "beb-coca",
    name: "Coca-Cola Original 500ml",
    price: 1500,
    description: "Bebida sin alcohol gaseosa refrescante sabor cola en botella de plástico descartable.",
    category: "Bebidas",
    image: "/images/burger.png"
  },
  {
    id: "beb-ipa",
    name: "Cerveza IPA Artesanal Fuego",
    price: 2200,
    description: "Pinta de cerveza artesanal local (473ml). De aroma cítrico y amargor balanceado de lúpulos patagónicos.",
    category: "Bebidas",
    image: "/images/burger.png"
  },
  {
    id: "beb-agua",
    name: "Agua Mineral sin gas 500ml",
    price: 1200,
    description: "Agua mineralizada fresca embotellada de manantial bajo en sodio.",
    category: "Bebidas",
    image: "/images/burger.png"
  },
  // Postres
  {
    id: "postre-flan",
    name: "Flan Casero de la Abuela",
    price: 3200,
    description: "Flan horneado a baño maría con abundante caramelo líquido. Servido con dulce de leche y crema doble.",
    category: "Postres",
    image: "/images/pizza.png",
    tag: "Popular"
  },
  {
    id: "postre-volcan",
    name: "Volcán de Chocolate Belga",
    price: 4000,
    description: "Biscochuelo de chocolate relleno de fudge derretido. Servido tibio con helado de crema americana artesanal.",
    category: "Postres",
    image: "/images/pizza.png"
  },
  // Promos
  {
    id: "promo-combo",
    name: "Combo Smash + Pinta IPA",
    price: 10800,
    description: "Una Smash Burger Clásica con papas fritas crujientes y una lata de Cerveza IPA Fuego helada.",
    category: "Promos",
    image: "/images/burger.png",
    tag: "Popular"
  },
  {
    id: "promo-trio",
    name: "Trío de Pizzas Margherita",
    price: 23500,
    description: "Llevate tres Pizzas Margherita de molde de masa madre. Envío sin cargo en zona de cobertura.",
    category: "Promos",
    image: "/images/pizza.png",
    tag: "Nuevo"
  }
];

export default function FuegoBarrio() {
  const [activeCategory, setActiveCategory] = useState("Pizzas");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderMethod, setOrderMethod] = useState<"delivery" | "retire">("delivery");
  const [clientName, setClientName] = useState("");
  const [clientAddress, setClientAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Transferencia / QR");
  const [copied, setCopied] = useState(false);

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("fuego_barrio_cart");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Error reading cart from localStorage", e);
      }
    }
  }, []);

  // Save cart to localStorage
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem("fuego_barrio_cart", JSON.stringify(newCart));
  };

  const addToCart = (item: MenuItem) => {
    const existingIndex = cart.findIndex((c) => c.item.id === item.id);
    if (existingIndex > -1) {
      const newCart = [...cart];
      newCart[existingIndex].quantity += 1;
      saveCart(newCart);
    } else {
      saveCart([...cart, { item, quantity: 1 }]);
    }
  };

  const updateQuantity = (itemId: string, change: number) => {
    const newCart = cart.map((c) => {
      if (c.item.id === itemId) {
        return { ...c, quantity: Math.max(1, c.quantity + change) };
      }
      return c;
    });
    saveCart(newCart);
  };

  const removeFromCart = (itemId: string) => {
    const newCart = cart.filter((c) => c.item.id !== itemId);
    saveCart(newCart);
  };

  const cartTotal = cart.reduce((total, c) => total + c.item.price * c.quantity, 0);
  const cartItemCount = cart.reduce((count, c) => count + c.quantity, 0);

  const categories = ["Pizzas", "Burgers", "Empanadas", "Bebidas", "Postres", "Promos"];

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Fuego Barrio - Pizzas & Burgers de Masa Madre",
        text: "Mirá el menú digital de Fuego Barrio y armá tu pedido.",
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const sendWhatsAppOrder = () => {
    if (cart.length === 0) return;
    if (!clientName) {
      alert("Por favor ingresá tu nombre para armar el pedido.");
      return;
    }
    if (orderMethod === "delivery" && !clientAddress) {
      alert("Por favor ingresá tu dirección para el envío.");
      return;
    }

    let message = `🔥 *Pedido - Fuego Barrio* 🔥\n\n`;
    message += `👤 *Cliente:* ${clientName}\n`;
    message += `📍 *Método:* ${orderMethod === "delivery" ? "Envío a Domicilio" : "Retiro por Local"}\n`;
    if (orderMethod === "delivery") {
      message += `🏠 *Dirección:* ${clientAddress}\n`;
    }
    message += `💳 *Medio de Pago:* ${paymentMethod}\n\n`;
    message += `🛒 *Detalle del Pedido:*\n`;

    cart.forEach((c) => {
      message += `▪️ *${c.quantity}x* ${c.item.name} ($${(c.item.price * c.quantity).toLocaleString("es-AR")})\n`;
    });

    message += `\n💵 *Total del Pedido:* $${cartTotal.toLocaleString("es-AR")}\n\n`;
    message += `🕒 Envío estimado: 35-50 min. ¡Muchas gracias!`;

    const encodedText = encodeURIComponent(message);
    const phoneNumber = "5491133334444"; // WhatsApp Demo Ficticio
    window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, "_blank");
  };

  return (
    <div className="flex-1 flex flex-col font-plus-jakarta bg-zinc-950 text-zinc-100 min-h-screen">
      {/* Restaurant SEO JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Restaurant",
            "name": "Fuego Barrio",
            "image": "https://demostore.ar/images/pizza.png",
            "priceRange": "$$",
            "telephone": "+541133334444",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Av. Dorrego 1420",
              "addressLocality": "Palermo, CABA",
              "addressRegion": "Buenos Aires",
              "postalCode": "C1414",
              "addressCountry": "AR"
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                "opens": "19:00",
                "closes": "23:59"
              }
            ]
          })
        }}
      />

      {/* Header Sticky */}
      <header className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-900 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-zinc-900 transition-colors text-zinc-400 hover:text-zinc-100">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <span className="font-bebas text-3xl tracking-wide text-red-500">
              FUEGO BARRIO
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-zinc-400">
            <a href="#menu" className="hover:text-zinc-100 transition-colors">Menú</a>
            <a href="#promos" className="hover:text-zinc-100 transition-colors">Promos</a>
            <a href="#ubicacion" className="hover:text-zinc-100 transition-colors">Ubicación</a>
          </nav>

          <div className="flex items-center gap-2">
            <button 
              onClick={handleShare}
              className="p-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-zinc-300 active:scale-[0.96] transition-transform duration-200"
              title="Compartir Menú"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold px-4 py-2 rounded-lg relative active:scale-[0.96] transition-transform duration-200"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Pedido</span>
              {cartItemCount > 0 && (
                <span className="h-5 w-5 bg-white text-red-600 font-extrabold text-[10px] rounded-full flex items-center justify-center absolute -top-1.5 -right-1.5 shadow-md animate-pulse">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[480px] w-full flex items-end justify-start overflow-hidden px-6 pb-12">
        <Image
          src="/images/pizza.png"
          alt="Pizza de masa madre Fuego Barrio"
          fill
          priority
          className="object-cover object-center opacity-40 brightness-75 scale-105"
        />
        {/* Subtle white outlines as per instructions */}
        <div className="absolute inset-0 border border-white/5 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />

        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-3 py-1 bg-red-600/90 text-white text-xs font-bold rounded-full uppercase tracking-wider">Masa Madre</span>
            <span className="px-3 py-1 bg-zinc-900/95 text-zinc-300 text-xs font-bold rounded-full flex items-center gap-1 border border-zinc-800">
              <Clock className="w-3.5 h-3.5" /> 19:00 a 24:00 (Mar a Dom)
            </span>
          </div>
          <h1 className="font-bebas text-6xl md:text-8xl tracking-tight text-white mb-4 leading-none">
            PIZZA AL HORNO & SMASH BURGERS
          </h1>
          <p className="text-zinc-300 text-lg max-w-xl mb-6 text-pretty font-light leading-relaxed">
            Ingredientes premium seleccionados de productores locales, salsa casera y cocción directa a la leña. Pedí online y te lo mandamos al toque.
          </p>
          <div className="flex flex-wrap gap-4">
            <a 
              href="#menu" 
              className="bg-red-600 hover:bg-red-500 text-white font-bold px-6 py-3 rounded-lg flex items-center gap-2 active:scale-[0.96] transition-transform duration-200"
            >
              Armar Pedido
            </a>
            <a 
              href="#ubicacion" 
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-semibold px-6 py-3 rounded-lg active:scale-[0.96] transition-transform duration-200"
            >
              Ubicación & Horarios
            </a>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-zinc-900/40 border-b border-zinc-900 py-6 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center">
            <div className="flex text-yellow-500 gap-0.5 mb-1.5">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-500" />)}
            </div>
            <p className="text-sm font-bold text-white">4.8 en Google</p>
            <p className="text-xs text-zinc-500">+1.500 Reseñas</p>
          </div>
          <div className="flex flex-col items-center">
            <Bike className="w-6 h-6 text-red-500 mb-1.5" />
            <p className="text-sm font-bold text-white">Envío en 35 min</p>
            <p className="text-xs text-zinc-500">Reparto propio rápido</p>
          </div>
          <div className="flex flex-col items-center">
            <Clock className="w-6 h-6 text-red-500 mb-1.5" />
            <p className="text-sm font-bold text-white">Retiro sin Espera</p>
            <p className="text-xs text-zinc-500">Pick-up en local</p>
          </div>
          <div className="flex flex-col items-center">
            <DollarSign className="w-6 h-6 text-red-500 mb-1.5" />
            <p className="text-sm font-bold text-white">Pagos Digitales</p>
            <p className="text-xs text-zinc-500">Transferencia / QR</p>
          </div>
        </div>
      </section>

      {/* Interactive Category Selector (Sticky on Scroll) */}
      <section id="menu" className="sticky top-[57px] z-30 bg-zinc-950/95 backdrop-blur-md border-b border-zinc-900 py-3 overflow-x-auto scrollbar-none scroll-smooth">
        <div className="max-w-6xl mx-auto px-4 flex gap-3 min-w-max">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                const el = document.getElementById("menu-grid");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
              }}
              className={`px-5 py-2.5 rounded-lg font-bold text-sm select-none active:scale-[0.96] transition-all duration-200 ${
                activeCategory === cat 
                  ? "bg-red-600 text-white shadow-md shadow-red-900/20" 
                  : "bg-zinc-900 text-zinc-400 hover:bg-zinc-850 hover:text-zinc-100 border border-zinc-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-12 px-4 max-w-6xl mx-auto w-full flex-1">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-bebas text-4xl tracking-wider text-white">
            NUESTRO MENÚ: <span className="text-red-500">{activeCategory.toUpperCase()}</span>
          </h2>
          <span className="text-xs text-zinc-500 font-semibold">{MENU_ITEMS.filter(item => item.category === activeCategory).length} Variedades</span>
        </div>

        <div id="menu-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MENU_ITEMS.filter((item) => item.category === activeCategory).map((item) => (
            <div 
              key={item.id} 
              className="bg-zinc-900/50 border border-zinc-900 rounded-xl overflow-hidden hover:border-zinc-800 flex flex-col justify-between group transition-all duration-300"
            >
              {/* Product Info */}
              <div className="relative h-44 w-full bg-zinc-950 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-w-768px) 100vw, 33vw"
                  className="object-cover brightness-90 group-hover:scale-105 transition-transform duration-500"
                />
                {/* 1px overlay border for image outline */}
                <div className="absolute inset-0 border border-white/5 pointer-events-none" />
                {item.tag && (
                  <span className={`absolute top-3 left-3 px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider text-white ${
                    item.tag === "Popular" ? "bg-amber-600" :
                    item.tag === "Veggie" ? "bg-emerald-600" :
                    item.tag === "Picante" ? "bg-red-700" : "bg-blue-600"
                  }`}>
                    {item.tag}
                  </span>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-bold text-lg text-white group-hover:text-red-400 transition-colors line-clamp-1">
                      {item.name}
                    </h3>
                    <span className="font-bold text-red-400 shrink-0 tabular-nums">
                      ${item.price.toLocaleString("es-AR")}
                    </span>
                  </div>
                  <p className="text-zinc-400 text-xs leading-relaxed mb-6 line-clamp-3">
                    {item.description}
                  </p>
                </div>

                <button 
                  onClick={() => addToCart(item)}
                  className="w-full py-2.5 px-4 bg-zinc-900 group-hover:bg-red-600 border border-zinc-800 group-hover:border-transparent text-zinc-300 group-hover:text-white font-bold rounded-lg flex items-center justify-center gap-2 active:scale-[0.96] transition-all duration-200"
                >
                  <Plus className="w-4 h-4" /> Agregar al Pedido
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Promos Highlight */}
      <section id="promos" className="py-16 px-4 bg-gradient-to-b from-zinc-950 to-zinc-900 border-t border-b border-zinc-900 w-full">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-bebas text-4xl tracking-wider text-white text-center mb-10">
            PROMOS DEL MES DE JUNIO
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-zinc-900/70 border border-red-500/20 rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-center">
              <div className="relative h-36 w-36 shrink-0 bg-zinc-950 rounded-xl overflow-hidden">
                <Image
                  src="/images/burger.png"
                  alt="Promo Burger"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 border border-white/5 pointer-events-none" />
              </div>
              <div>
                <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase bg-red-600 text-white mb-2 inline-block">Popular</span>
                <h3 className="text-xl font-bold text-white mb-2">Combo Fuego: Burger + IPA</h3>
                <p className="text-xs text-zinc-400 mb-4">
                  Nuestra Smash Burger Clásica con porción de papas y una cerveza artesanal IPA bien helada.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-red-400 font-extrabold text-lg">$10.800</span>
                  <button 
                    onClick={() => addToCart(MENU_ITEMS.find(i => i.id === "promo-combo")!)}
                    className="py-1.5 px-4 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-lg active:scale-[0.96] transition-transform duration-200"
                  >
                    Agregar Combo
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/70 border border-red-500/20 rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-center">
              <div className="relative h-36 w-36 shrink-0 bg-zinc-950 rounded-xl overflow-hidden">
                <Image
                  src="/images/pizza.png"
                  alt="Promo Pizzas"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 border border-white/5 pointer-events-none" />
              </div>
              <div>
                <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase bg-blue-600 text-white mb-2 inline-block">Free Delivery</span>
                <h3 className="text-xl font-bold text-white mb-2">Trío Margherita Familiar</h3>
                <p className="text-xs text-zinc-400 mb-4">
                  Tres pizzas Margherita hechas con masa madre de 24 hs de fermentación. Comen 6 personas.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-red-400 font-extrabold text-lg">$23.500</span>
                  <button 
                    onClick={() => addToCart(MENU_ITEMS.find(i => i.id === "promo-trio")!)}
                    className="py-1.5 px-4 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-lg active:scale-[0.96] transition-transform duration-200"
                  >
                    Agregar Trío
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QR Menu Block (Commercial value) */}
      <section className="py-16 px-4 max-w-4xl mx-auto w-full text-center">
        <div className="bg-gradient-to-tr from-zinc-900 to-zinc-950 border border-zinc-900 p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8 text-left">
          <div className="flex-1">
            <div className="h-8 w-8 rounded-lg bg-red-600/10 text-red-500 flex items-center justify-center mb-4">
              <QrCode className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Tu carta siempre actualizada con QR</h3>
            <p className="text-sm text-zinc-400 leading-relaxed mb-4">
              Cada mesa o folleto de delivery incluye un código QR que apunta directamente a esta web. Cambiás un precio o un plato y tus clientes lo ven al instante, sin reimprimir papel y sin descargar nada.
            </p>
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block animate-ping" />
              <span>Compatible con todos los celulares</span>
            </div>
          </div>
          <div className="h-44 w-44 bg-white p-4 rounded-xl flex items-center justify-center shrink-0 border-4 border-zinc-900">
            {/* Imprimiremos un QR simulado con líneas */}
            <div className="relative w-full h-full flex flex-col justify-between p-1 bg-white">
              <div className="flex justify-between">
                <div className="h-10 w-10 border-4 border-zinc-950 rounded" />
                <div className="h-10 w-10 border-4 border-zinc-950 rounded" />
              </div>
              <div className="flex justify-center flex-1 py-1">
                {/* Simulated center pattern */}
                <div className="w-16 h-16 border-2 border-zinc-950/20 border-dashed rounded flex items-center justify-center text-zinc-950 text-[10px] font-bold">
                  MENU
                </div>
              </div>
              <div className="flex justify-between">
                <div className="h-10 w-10 border-4 border-zinc-950 rounded" />
                <div className="h-4 w-4 bg-zinc-950 rounded-full animate-pulse self-end" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Block */}
      <section className="py-16 px-4 bg-zinc-900/25 border-t border-b border-zinc-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-bebas text-4xl tracking-wider text-white text-center mb-10">
            LO QUE DICEN DEL BARRIO
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-zinc-900/50 border border-zinc-900 p-5 rounded-xl">
              <div className="flex text-yellow-500 gap-0.5 mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-yellow-500" />)}
              </div>
              <p className="text-zinc-400 text-xs italic mb-4 leading-relaxed">
                &quot;La pizza de Peperoni con miel picante es de otro mundo. Hice el pedido por WhatsApp desde el celu y llegó volando. ¡Excelente servicio!&quot;
              </p>
              <p className="text-xs font-bold text-white">— Juan Manuel M., Palermo</p>
            </div>
            <div className="bg-zinc-900/50 border border-zinc-900 p-5 rounded-xl">
              <div className="flex text-yellow-500 gap-0.5 mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-yellow-500" />)}
              </div>
              <p className="text-zinc-400 text-xs italic mb-4 leading-relaxed">
                &quot;¡La Smash Burger es excelente, carne tierna, cheddar derretido real y las papas llegaron crocantes! Recomiendo el combo con la IPA.&quot;
              </p>
              <p className="text-xs font-bold text-white">— Sofía R., Belgrano</p>
            </div>
            <div className="bg-zinc-900/50 border border-zinc-900 p-5 rounded-xl">
              <div className="flex text-yellow-500 gap-0.5 mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-yellow-500" />)}
              </div>
              <p className="text-zinc-400 text-xs italic mb-4 leading-relaxed">
                &quot;Me encanta que no tengo que bajar ninguna app de delivery. Entro a la web, selecciono las empanadas y me manda el pedido armado directo por WhatsApp.&quot;
              </p>
              <p className="text-xs font-bold text-white">— Christian F., Villa Crespo</p>
            </div>
          </div>
        </div>
      </section>

      {/* Location / Horarios / Contact */}
      <section id="ubicacion" className="py-16 px-4 max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-bebas text-4xl tracking-wider text-white mb-6">
              VENÍ A CONOCERNOS
            </h2>
            <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
              Estamos en pleno corazón de Palermo Soho. Un ambiente descontracturado, cerveza artesanal tirada y el horno encendido toda la noche.
            </p>
            <div className="space-y-4 text-sm mb-6">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-red-500 shrink-0" />
                <span>Av. Dorrego 1420, Palermo, CABA</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-red-500 shrink-0" />
                <span>Martes a Domingos de 19:00 a 24:00 hs</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-red-500 shrink-0" />
                <span>+54 11 3333-4444</span>
              </div>
            </div>
            <div className="flex gap-4">
              <Link 
                href="https://maps.google.com" 
                target="_blank" 
                className="py-2.5 px-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-zinc-300 font-bold text-xs active:scale-[0.96] transition-transform duration-200"
              >
                Ver en Google Maps
              </Link>
              <Link 
                href="https://instagram.com" 
                target="_blank" 
                className="py-2.5 px-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-zinc-300 font-bold text-xs active:scale-[0.96] transition-transform duration-200"
              >
                Seguinos en Instagram
              </Link>
            </div>
          </div>
          {/* Map Embed Placeholder (gorgeous, dark, realistic mock) */}
          <div className="relative h-64 w-full bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-800 via-zinc-900 to-zinc-950 opacity-40 pointer-events-none" />
            <div className="text-center z-10">
              <MapPin className="w-10 h-10 text-red-600 mx-auto mb-2 animate-bounce" />
              <p className="text-sm font-bold text-white">Av. Dorrego 1420</p>
              <p className="text-xs text-zinc-500">Palermo Soho, CABA</p>
              <Link 
                href="https://maps.google.com" 
                target="_blank" 
                className="mt-3 inline-block py-1.5 px-3 bg-red-600 text-white font-bold text-[10px] rounded uppercase tracking-wider active:scale-[0.96] transition-transform duration-200"
              >
                Cómo Llegar
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 border-t border-zinc-900 py-10 px-4 text-center text-zinc-650 text-xs">
        <p className="mb-2">© 2026 Fuego Barrio. Todos los derechos reservados.</p>
        <p className="text-[10px]">Esta es una página de demostración comercial creada por DemoStore.ar</p>
      </footer>

      {/* Cart Drawer Overlay */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-zinc-950 h-full border-l border-zinc-900 flex flex-col justify-between animate-in slide-in-from-right duration-200">
            {/* Cart Header */}
            <div className="p-4 border-b border-zinc-900 flex items-center justify-between">
              <div className="flex items-center gap-2 text-white">
                <ShoppingBag className="w-5 h-5 text-red-500" />
                <h3 className="font-bold text-lg">Tu Pedido</h3>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-1 rounded-lg bg-zinc-900 text-zinc-400 hover:text-zinc-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20 text-zinc-500">
                  <ShoppingBag className="w-12 h-12 mx-auto mb-4 text-zinc-700" />
                  <p>Tu carrito está vacío.</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="mt-4 text-xs font-bold text-red-500 underline"
                  >
                    Ver el Menú
                  </button>
                </div>
              ) : (
                <>
                  <div className="space-y-3">
                    {cart.map((c) => (
                      <div key={c.item.id} className="flex justify-between items-center bg-zinc-900/30 border border-zinc-900 p-3 rounded-lg">
                        <div className="flex-1 pr-3">
                          <h4 className="font-bold text-sm text-white line-clamp-1">{c.item.name}</h4>
                          <p className="text-xs text-red-400 font-semibold mt-0.5 tabular-nums">
                            ${(c.item.price * c.quantity).toLocaleString("es-AR")}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => updateQuantity(c.item.id, -1)}
                            className="h-7 w-7 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-bold text-xs flex items-center justify-center active:scale-[0.96] transition-transform duration-200"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-sm font-bold text-white w-5 text-center tabular-nums">{c.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(c.item.id, 1)}
                            className="h-7 w-7 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-bold text-xs flex items-center justify-center active:scale-[0.96] transition-transform duration-200"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                          <button 
                            onClick={() => removeFromCart(c.item.id)}
                            className="h-7 w-7 rounded bg-red-950 text-red-400 hover:text-red-300 font-bold text-xs flex items-center justify-center ml-2"
                            title="Eliminar"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Checkout Fields */}
                  <div className="border-t border-zinc-900 pt-4 space-y-3">
                    <h4 className="font-bold text-sm text-white">Datos de Entrega</h4>

                    {/* Method Toggle */}
                    <div className="flex gap-2 p-1 bg-zinc-900 rounded-lg">
                      <button
                        onClick={() => setOrderMethod("delivery")}
                        className={`flex-1 py-1.5 rounded-md text-xs font-bold transition-all ${
                          orderMethod === "delivery" ? "bg-red-600 text-white" : "text-zinc-400 hover:text-zinc-100"
                        }`}
                      >
                        Envío a Domicilio
                      </button>
                      <button
                        onClick={() => setOrderMethod("retire")}
                        className={`flex-1 py-1.5 rounded-md text-xs font-bold transition-all ${
                          orderMethod === "retire" ? "bg-red-600 text-white" : "text-zinc-400 hover:text-zinc-100"
                        }`}
                      >
                        Retiro en Local
                      </button>
                    </div>

                    {/* Form Inputs */}
                    <div className="space-y-2">
                      <div>
                        <label className="text-[10px] font-extrabold uppercase text-zinc-500 tracking-wider">Tu Nombre</label>
                        <input
                          type="text"
                          placeholder="Ej. Cristian"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-sm text-white placeholder-zinc-655 focus:outline-none focus:border-red-655"
                        />
                      </div>

                      {orderMethod === "delivery" && (
                        <div>
                          <label className="text-[10px] font-extrabold uppercase text-zinc-500 tracking-wider">Dirección de Envío</label>
                          <input
                            type="text"
                            placeholder="Ej. Av. Santa Fe 3400 4B"
                            value={clientAddress}
                            onChange={(e) => setClientAddress(e.target.value)}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-sm text-white placeholder-zinc-655 focus:outline-none focus:border-red-655"
                          />
                        </div>
                      )}

                      <div>
                        <label className="text-[10px] font-extrabold uppercase text-zinc-500 tracking-wider">Medio de Pago preferido</label>
                        <select
                          value={paymentMethod}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:outline-none focus:border-red-655"
                        >
                          <option value="Transferencia / QR">Transferencia bancaria / QR digital</option>
                          <option value="Efectivo al recibir">Efectivo contra entrega</option>
                          <option value="Mercado Pago Link">Mercado Pago (Tarjeta online)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Cart Footer */}
            {cart.length > 0 && (
              <div className="p-4 border-t border-zinc-900 bg-zinc-950 space-y-4">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-zinc-400">Total a Pagar:</span>
                  <span className="text-xl font-bold text-red-400 tabular-nums">${cartTotal.toLocaleString("es-AR")}</span>
                </div>
                <button
                  onClick={sendWhatsAppOrder}
                  className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 active:scale-[0.96] transition-transform duration-200"
                >
                  <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
                  Enviar Pedido a WhatsApp
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Cart CTA on Mobile (when cart is closed) */}
      {!isCartOpen && cartItemCount > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40 sm:hidden">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="w-full py-3 px-4 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl flex items-center justify-between shadow-xl"
          >
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              <span>Ver mi Pedido</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="bg-white text-red-600 text-xs font-black px-2 py-0.5 rounded-full">
                {cartItemCount}
              </span>
              <span className="font-extrabold text-sm">${cartTotal.toLocaleString("es-AR")}</span>
            </div>
          </button>
        </div>
      )}
    </div>
  );
}
