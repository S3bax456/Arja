import React, { useState, useMemo, useEffect } from 'react';
import { ShoppingBag, Plus, Minus, ChevronRight, X, Trash2, Utensils, Facebook, MapPin, Loader2, Gift, Star, Navigation, CreditCard, DollarSign, User, CheckCircle, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { fetchSheetData, submitSheetData, SheetDish, SheetCategory, SHEET_ID } from './services/googleSheets';
import { DEFAULT_MENU_DATA } from './data/menuData';

// ==========================================
// 📋 CONFIGURACIÓN DE RESTAURANT & CEVICHERÍA ARJA
// ==========================================
const RESTAURANTE_NAME = "Restaurant & Cevichería Arja";
const RESTAURANTE_SLOGAN = "Seducción Marina";
const RESTAURANTE_ADDRESS = "Jr. 28 de Julio # 274";
const WHATSAPP_NUMBER = "51991166220";
const FACEBOOK_URL = "";
const MAPS_URL = "https://maps.app.goo.gl/1jcZxLMXGqPfxGEj6";
const LOGO_FOOTER_PATH = "";
const BANNER_PATH = "";
const MARQUEE_TEXT = "🐟 SEDUCCIÓN MARINA EN CADA BOCADO • CEVICHES, LECHES DE TIGRE Y DÚOS BIEN SERVIDOS • ¡TODOS CON CHILCANO DE CORTESÍA! 🌊🍋 ";
// ==========================================

const LOCAL_IMAGES: Record<string, string> = {
  "Ceviche": "/ceviche_especial.png",
  "Ceviche Económico": "/ceviche_economico.png",
  "Ceviche Especial": "/ceviche_especial.png",
  "Leche de Tigre Clásica": "/leche_de_tigre_clasica.png",
  "Leche de Tigre Especial": "/leche_de_tigre_especial.png",
  "Ceviche con Arroz con Mariscos": "/ceviche_con_arroz_con_mariscos.jpg",
  "Ceviche con Chaufa de Mariscos": "/ceviche_con_chaufa_de_mariscos.png",
  "Ceviche con Chicharrón de Pescado": "/ceviche_con_chicharron_de_pescado.png",
  "Ceviche con Chicharrón de Pota": "/ceviche_con_chicharron_de_pota.png",
  "Ceviche con Chicharrón Mixto": "/ceviche_con_chicharron_mixto.jpg",
  "Arroz con Mariscos": "/arroz_con_mariscos.jpg",
  "Chaufa de Mariscos": "/chaufa_de_mariscos.jpg",
  "Chicharrón de Pescado": "/chicharron_de_pescado.jpg",
  "Chicharrón de Pota": "/chicharron_de_pota.jpg",
  "Chicharrón Mixto": "/chicharron_mixto.jpg",
  "Té": "/te.png",
  "Anís": "/anis.png",
  "Manzanilla": "/manzanilla.png",
  "Café": "/cafe.png",
  "Chicha Morada": "/chicha_morada.png",
  "Limonada Frozen": "/limonada_frozen.png",
  "Limonada Americana": "/limonada_americana.png",
  "Agua San Luis": "/agua_san_luis.png",
  "Gaseosa de 2 1/2 Litro": "/gaseosa_2_5l.png",
  "Gaseosa de 2 1/2 Litros": "/gaseosa_2_5l.png",
  "Gaseosa de 1 Litro": "/gaseosa_1l.png",
  "Gaseosa Personal de 600ml": "/gaseosa_600ml.png",
  "Gaseosa Personal": "/gaseosa_personal.png",
  "Chilcano Clásico": "/chilcano_clasico.png",
  "Sudado de Pescado": "/sudado_de_pescado.png",
  "Parihuela de Pescado": "/parihuela_de_pescado.png",
  "Ceviche + Arroz con Mariscos + Chicharrón de Pota": "/ceviche_arroz_chicharron_pota.jpg",
  "Ceviche + Chaufa de Mariscos + Chicharrón de Pescado": "/ceviche_chaufa_chicharron_pescado.png",
  "Ceviche + Leche de Tigre + Arroz con Mariscos": "/ceviche_leche_arroz_mariscos.png",
  "Ceviche + Leche de Tigre + Chaufa de Mariscos": "/ceviche_leche_chaufa_mariscos.jpg",
  "Ceviche + Leche de Tigre + Chicharrón Mixto": "/ceviche_leche_chicharron_mixto.jpg"
};

interface DishVariant {
  nombre: string;
  precio: string;
}

interface Dish {
  nombre: string;
  descripcion?: string;
  imagen?: string;
  precio: string;
  variantes?: DishVariant[];
}

interface Category {
  id: string;
  nombre: string;
  items: Dish[];
}

interface CartItem {
  nombre: string;
  precio: string;
  cantidad: number;
}

// Función auxiliar para agrupar platos con variantes (ej. Económico / Especial)
function processDishesWithVariants(dishesList: Dish[]): Dish[] {
  const grouped: Record<string, Dish> = {};

  dishesList.forEach(dish => {
    // Caso especial para Ceviche Especial: agregar opciones Tilapia / Trucha
    if (dish.nombre.trim() === 'Ceviche Especial') {
      grouped[dish.nombre] = {
        ...dish,
        variantes: [
          { nombre: 'Ceviche de Tilapia', precio: dish.precio || 'S/. 25.00' },
          { nombre: 'Ceviche de Trucha', precio: dish.precio || 'S/. 25.00' }
        ]
      };
      return;
    }

    // Detectar si el plato tiene (Económico), (Especial) o cualquier (Opción) en paréntesis
    const match = dish.nombre.match(/^(.*?)\s*\((.*?)\)$/i);

    if (match) {
      const baseName = match[1].trim();
      const variantName = match[2].trim();

      if (!grouped[baseName]) {
        grouped[baseName] = {
          nombre: baseName,
          descripcion: dish.descripcion,
          imagen: dish.imagen || LOCAL_IMAGES[baseName] || undefined,
          precio: dish.precio,
          variantes: [{ nombre: variantName, precio: dish.precio }]
        };
      } else {
        if (!grouped[baseName].variantes) {
          grouped[baseName].variantes = [];
        }
        grouped[baseName].variantes!.push({ nombre: variantName, precio: dish.precio });
        if (!grouped[baseName].imagen && (dish.imagen || LOCAL_IMAGES[baseName])) {
          grouped[baseName].imagen = dish.imagen || LOCAL_IMAGES[baseName];
        }
      }
    } else {
      grouped[dish.nombre] = {
        ...dish,
        imagen: dish.imagen || LOCAL_IMAGES[dish.nombre] || undefined
      };
    }
  });

  return Object.values(grouped);
}

export default function App() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showSummary, setShowSummary] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Checkout and Delivery state
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [customerData, setCustomerData] = useState({
    nombre: '',
    direccion: '',
    gpsUrl: '',
    medioPago: 'Yape' as 'Yape' | 'Tarjeta' | 'Efectivo',
    montoEfectivo: ''
  });
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [locationSuccess, setLocationSuccess] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  // States for Birthday Form
  const [showBirthdayForm, setShowBirthdayForm] = useState(false);
  const [isSubmittingBirthday, setIsSubmittingBirthday] = useState(false);
  const [birthdaySuccess, setBirthdaySuccess] = useState(false);
  const [birthdayData, setBirthdayData] = useState({
    nombre: '',
    telefono: '',
    fechaNacimiento: '',
    distrito: '',
    correo: ''
  });

  // States for Review Form
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviewData, setReviewData] = useState({
    estrellasMozo: 0,
    estrellasComida: 0,
    comentario: ''
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        if (!SHEET_ID) {
          setCategories(DEFAULT_MENU_DATA);
          if (DEFAULT_MENU_DATA.length > 0) {
            setActiveCategory(DEFAULT_MENU_DATA[0].id);
          }
          return;
        }

        const [cats, dishes] = await Promise.all([
          fetchSheetData<SheetCategory>('Categorías'),
          fetchSheetData<SheetDish>('Platos')
        ]);

        if (cats.length === 0 && dishes.length === 0) {
          const menuWithLocalImages = DEFAULT_MENU_DATA.map(cat => ({
            ...cat,
            items: processDishesWithVariants(
              cat.items.map(dish => ({
                ...dish,
                imagen: LOCAL_IMAGES[dish.nombre] || dish.imagen || undefined
              }))
            )
          }));
          setCategories(menuWithLocalImages);
          if (menuWithLocalImages.length > 0) {
            setActiveCategory(menuWithLocalImages[0].id);
          }
          return;
        }

        // Obtener categorías desde la hoja 'Categorías' o extrayéndolas dinámicamente de 'Platos'
        const sheetCatNames = cats
          .map(c => c.nombre.trim())
          .filter(name => name.toLowerCase() !== 'información del negocio' && name.toLowerCase() !== 'informacion del negocio');

        const dishCatNames = Array.from(new Set(dishes.map(d => d.categoría?.trim()).filter(Boolean)));
        
        // Mantener orden original de 'Categorías' y agregar las adicionales que aparezcan en 'Platos'
        const allCategoryNames = [...sheetCatNames];
        dishCatNames.forEach(name => {
          if (!allCategoryNames.includes(name)) {
            allCategoryNames.push(name);
          }
        });

        const formattedCategories: Category[] = allCategoryNames
          .map(catName => {
            const rawItems = dishes
              .filter(d => d.categoría?.trim() === catName)
              .map(d => ({
                nombre: d['nombre del plato'],
                descripcion: d.descripción,
                precio: d.precio,
                imagen: LOCAL_IMAGES[d['nombre del plato']] || d['URL de imagen'] || undefined
              }));

            return {
              id: catName.toLowerCase().replace(/\s+/g, '-'),
              nombre: catName,
              items: processDishesWithVariants(rawItems)
            };
          })
          .filter(c => c.items.length > 0);

        setCategories(formattedCategories);
        if (formattedCategories.length > 0) {
          setActiveCategory(formattedCategories[0].id);
        }
      } catch (error) {
        console.error("Error loading data:", error);
        const menuWithLocalImages = DEFAULT_MENU_DATA.map(cat => ({
          ...cat,
          items: cat.items.map(dish => ({
            ...dish,
            imagen: LOCAL_IMAGES[dish.nombre] || dish.imagen || undefined
          }))
        }));
        setCategories(menuWithLocalImages);
        if (menuWithLocalImages.length > 0) {
          setActiveCategory(menuWithLocalImages[0].id);
        }
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const [selectedDishForVariant, setSelectedDishForVariant] = useState<Dish | null>(null);

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.cantidad, 0), [cart]);

  const addToCart = (dish: Dish, selectedVariantName?: string, selectedVariantPrice?: string) => {
    // Si el plato tiene variantes y no se ha especificado una, abrir modal de selección
    if (dish.variantes && dish.variantes.length > 0 && !selectedVariantName) {
      setSelectedDishForVariant(dish);
      return;
    }

    const itemNombre = selectedVariantName ? `${dish.nombre} (${selectedVariantName})` : dish.nombre;
    const itemPrecio = selectedVariantPrice || dish.precio;

    setCart(prev => {
      const existing = prev.find(i => i.nombre === itemNombre && i.precio === itemPrecio);
      if (existing) {
        return prev.map(i =>
          (i.nombre === itemNombre && i.precio === itemPrecio)
            ? { ...i, cantidad: i.cantidad + 1 }
            : i
        );
      }
      return [...prev, { nombre: itemNombre, precio: itemPrecio, cantidad: 1 }];
    });

    if (selectedDishForVariant) {
      setSelectedDishForVariant(null);
    }
  };

  const updateQuantity = (nombre: string, precio: string, delta: number) => {
    setCart(prev =>
      prev
        .map(i => {
          if (i.nombre === nombre && i.precio === precio) {
            const newQty = i.cantidad + delta;
            return newQty > 0 ? { ...i, cantidad: newQty } : null;
          }
          return i;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const calculateTotal = () => {
    return cart.reduce((acc, item) => {
      const cleanPrice = item.precio.replace(/^[^\d]*/, '');
      const num = parseFloat(cleanPrice) || 0;
      return acc + num * item.cantidad;
    }, 0);
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setLocationError("Tu navegador no soporta geolocalización por GPS.");
      return;
    }
    setIsGettingLocation(true);
    setLocationError(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        const url = `https://maps.google.com/?q=${lat},${lng}`;
        setCustomerData(prev => ({ ...prev, gpsUrl: url }));
        setIsGettingLocation(false);
        setLocationSuccess(true);
      },
      (error) => {
        console.error(error);
        setIsGettingLocation(false);
        setLocationError("No se pudo obtener la ubicación. Por favor activa el GPS de tu dispositivo.");
      },
      { enableHighAccuracy: true, timeout: 12000 }
    );
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerData.nombre.trim()) {
      alert("Por favor ingresa tu nombre.");
      return;
    }

    const total = calculateTotal();
    let message = `*¡Hola ${RESTAURANTE_NAME}! Deseo realizar un pedido:*\n\n`;

    message += `👤 *DATOS PARA LA ENTREGA*\n`;
    message += `• *Nombre:* ${customerData.nombre.trim()}\n`;
    message += `• *Dirección / Ref:* ${customerData.direccion.trim() || 'Entrega en local'}\n`;
    if (customerData.gpsUrl) {
      message += `• *Ubicación GPS:* ${customerData.gpsUrl}\n`;
    }
    message += `• *Medio de Pago:* ${customerData.medioPago}${customerData.medioPago === 'Efectivo' && customerData.montoEfectivo ? ` (Paga con S/.${customerData.montoEfectivo})` : ''}\n\n`;

    message += `🛒 *DETALLE DEL PEDIDO*\n`;
    cart.forEach(item => {
      message += `• ${item.cantidad} x ${item.nombre} (${item.precio})\n`;
    });

    message += `\n*TOTAL A PAGAR: S/.${total.toFixed(2)}*`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const scrollToCategory = (catId: string) => {
    setActiveCategory(catId);
    const el = document.getElementById(`cat-${catId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBirthdaySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingBirthday(true);
    const success = await submitSheetData('Cumpleaños', {
      timestamp: new Date().toLocaleString('es-PE'),
      nombre: birthdayData.nombre,
      telefono: birthdayData.telefono,
      fechaNacimiento: birthdayData.fechaNacimiento,
      distrito: birthdayData.distrito,
      correo: birthdayData.correo || 'No indicado'
    });
    
    setIsSubmittingBirthday(false);
    if (success) {
      setBirthdaySuccess(true);
      setTimeout(() => {
        setShowBirthdayForm(false);
        setBirthdaySuccess(false);
        setBirthdayData({ nombre: '', telefono: '', fechaNacimiento: '', distrito: '', correo: '' });
      }, 3000);
    } else {
      alert("Hubo un error al enviar tus datos. Por favor, inténtalo de nuevo.");
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewData.estrellasMozo === 0 || reviewData.estrellasComida === 0) {
      alert("Por favor califica ambas opciones con estrellas.");
      return;
    }

    setIsSubmittingReview(true);
    const success = await submitSheetData('Reseñas', {
      timestamp: new Date().toLocaleString('es-PE'),
      estrellasMozo: reviewData.estrellasMozo,
      estrellasComida: reviewData.estrellasComida,
      comentario: reviewData.comentario || 'Sin comentarios'
    });
    
    setIsSubmittingReview(false);
    if (success) {
      setReviewSuccess(true);
      setTimeout(() => {
        setShowReviewForm(false);
        setReviewSuccess(false);
        setReviewData({ estrellasMozo: 0, estrellasComida: 0, comentario: '' });
      }, 3000);
    } else {
      alert("Hubo un error al enviar tu reseña. Por favor, inténtalo de nuevo.");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#0f1d24]">
        <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
        <p className="font-slogan text-primary font-bold tracking-widest uppercase text-xs">Cargando delicias...</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-[#0f1d24] text-slate-100 min-h-screen relative shadow-2xl overflow-hidden flex flex-col font-sans border-x border-slate-800">
      <header className="sticky top-0 bg-[#0f1d24]/95 backdrop-blur-md z-50 px-4 py-2.5 flex justify-between items-center border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <img 
            src="/logo.png" 
            alt={RESTAURANTE_NAME} 
            className="h-14 w-auto object-contain drop-shadow-md" 
          />
        </div>
        <div className="flex items-center gap-2">
          {FACEBOOK_URL && (
            <motion.a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 bg-primary/15 rounded-full flex items-center justify-center text-primary cursor-pointer hover:bg-primary/25 border border-primary/20"
            >
              <Facebook size={20} />
            </motion.a>
          )}
          <motion.div
            onClick={() => cartCount > 0 && setShowSummary(true)}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 bg-primary/15 rounded-full flex items-center justify-center relative cursor-pointer hover:bg-primary/25 border border-primary/20"
          >
            <ShoppingBag size={20} className="text-primary" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-4.5 bg-secondary text-slate-950 rounded-full text-[10px] font-bold flex items-center justify-center px-1 shadow-md">
                {cartCount}
              </span>
            )}
          </motion.div>
        </div>
      </header>

      {/* Address Banner */}
      <div className="bg-primary/10 border-b border-primary/20 px-5 py-2 flex items-center justify-between text-[12px] font-bold text-slate-200">
        <div className="flex items-center gap-1.5 truncate">
          <MapPin size={15} className="text-primary shrink-0 animate-bounce" />
          <span className="truncate">📍 {RESTAURANTE_ADDRESS}</span>
        </div>
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-[10px] uppercase font-extrabold shrink-0 ml-2">
          Ver mapa
        </a>
      </div>

      <div className="w-full bg-primary/90 py-2 overflow-hidden flex items-center shadow-inner">
        <div className="animate-marquee flex gap-6 text-slate-950 font-slogan font-bold text-[11px] tracking-widest uppercase whitespace-nowrap">
          {[...Array(10)].map((_, i) => (
            <span key={i}>{MARQUEE_TEXT}</span>
          ))}
        </div>
      </div>

      <div className="px-5 pt-4">
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          animate={{ 
            boxShadow: ["0px 0px 0px 0px rgba(243,194,66,0.6)", "0px 0px 20px 8px rgba(243,194,66,0)", "0px 0px 0px 0px rgba(243,194,66,0)"] 
          }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          onClick={() => setShowBirthdayForm(true)}
          className="w-full bg-gradient-to-r from-amber-600 via-secondary to-yellow-500 text-slate-950 py-3 px-4 rounded-2xl flex items-center justify-center gap-2 font-bold text-[10px] sm:text-[11px] uppercase tracking-wide border border-yellow-400/50 relative overflow-hidden group text-center shadow-lg"
        >
          <div className="absolute inset-0 shimmer opacity-30 mix-blend-overlay"></div>
          <Gift size={18} className="animate-bounce shrink-0 text-slate-950" />
          <span className="font-extrabold">🎉 ¡Registra tu cumpleaños y recibe una deliciosa sorpresa marina de Cevichería Arja! 🐟🍋🎁</span>
        </motion.button>
      </div>

      <div className="px-5 pt-4 pb-2">
        <div className="relative w-full rounded-3xl overflow-hidden shadow-2xl aspect-[16/9] border border-slate-700/60 group">
          <img 
            src="/banner.jpg" 
            alt="Banner Restaurant & Cevichería Arja" 
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent"></div>
        </div>
      </div>

      {/* Información del Negocio (Debajo del Banner) */}
      <div className="px-5 py-3">
        <div className="bg-[#1e293b] rounded-3xl p-4 border border-slate-700/60 shadow-lg">
          <div className="flex items-center gap-2 mb-3">
            <Utensils size={18} className="text-secondary" />
            <h3 className="font-category uppercase font-extrabold tracking-wider text-secondary text-base leading-none">Información del Negocio</h3>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-[#0f172a] p-3 rounded-2xl border border-slate-800 flex flex-col justify-between">
              <div>
                <p className="font-dish font-semibold text-secondary text-[11px] mb-1 flex items-center gap-1">
                  <span>🍷</span> Chilcano de Cortesía
                </p>
                <p className="font-dish font-light text-[10px] text-slate-400 leading-tight">
                  Todos tus pedidos incluyen un chilcano marino heladito de regalo.
                </p>
              </div>
              <span className="mt-2 font-price font-extrabold text-[10px] text-emerald-400 uppercase">¡De regalo!</span>
            </div>
            <div className="bg-[#0f172a] p-3 rounded-2xl border border-slate-800 flex flex-col justify-between">
              <div>
                <p className="font-dish font-semibold text-primary text-[11px] mb-1 flex items-center gap-1">
                  <span>💳</span> Medios de Pago
                </p>
                <p className="font-dish font-light text-[10px] text-slate-400 leading-tight">
                  Aceptamos Yape, Plin, Tarjeta Visa y Efectivo al entregar.
                </p>
              </div>
              <span className="mt-2 font-price font-extrabold text-[10px] text-primary uppercase">100% Seguro</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 py-3 overflow-x-auto no-scrollbar">
        <div className="flex gap-2 w-max">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => scrollToCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-[11px] font-category font-extrabold uppercase tracking-wider whitespace-nowrap transition-all duration-200 border
                ${activeCategory === cat.id
                  ? 'bg-secondary text-slate-950 border-secondary shadow-md shadow-secondary/30'
                  : 'bg-[#1e293b] text-slate-300 border-slate-700/60 hover:border-primary/50 hover:text-primary'
                }`}
            >
              {cat.nombre}
            </button>
          ))}
        </div>
      </div>

      <main className="flex-1 overflow-y-auto pb-32 px-5">
        {categories.map(cat => (
          <section key={cat.id} id={`cat-${cat.id}`} className="mb-10 scroll-mt-28">
            <div className="mb-5 pt-2">
              <div className="flex items-center gap-2 mb-1">
                <Utensils className="text-secondary wave-icon" size={22} />
                <h3 className="font-category font-extrabold uppercase tracking-wider text-slate-100 text-[20px] leading-none category-underline">
                  {cat.nombre.split(' ')[0]} <span className="text-secondary">{cat.nombre.split(' ').slice(1).join(' ')}</span>
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {cat.items.map((dish, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -4 }}
                  className="bg-[#1e293b] rounded-[2rem] overflow-hidden flex flex-col shadow-lg border border-slate-700/60 hover:border-primary/50 hover:shadow-primary/10 transition-all duration-200"
                >
                  <div 
                    onClick={() => dish.imagen && setSelectedImage(dish.imagen)}
                    className="bg-primary/10 aspect-square flex items-center justify-center relative overflow-hidden border-b border-slate-800 cursor-pointer group/img"
                  >
                    {dish.imagen ? (
                      <img 
                        src={dish.imagen} 
                        alt={dish.nombre}
                        className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <span className="font-dish font-medium text-[11px] text-primary/80 uppercase tracking-wider text-center p-4">
                        aca va a imagen
                      </span>
                    )}
                  </div>
                  
                  <div className="p-4 flex flex-col flex-1">
                    <h4 className="font-dish font-semibold text-slate-100 text-[13px] leading-tight mb-1">
                      {dish.nombre}
                    </h4>
                    {dish.descripcion && (
                      <p className="font-dish font-light text-[10px] text-slate-400 leading-tight mb-2 line-clamp-3">
                        {dish.descripcion}
                      </p>
                    )}
                    <div className="flex-1"></div>
                    {dish.variantes && dish.variantes.length > 0 && (
                      <span className="text-[9px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full w-max mb-1 border border-primary/20">
                        Opciones disponibles
                      </span>
                    )}
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-price font-bold text-secondary text-[16px] whitespace-nowrap">
                        {dish.variantes && dish.variantes.length > 0
                          ? `Desde ${dish.variantes[0].precio}`
                          : dish.precio
                        }
                      </span>
                      <motion.button
                        whileTap={{ scale: 0.8 }}
                        onClick={() => addToCart(dish)}
                        className="w-8 h-8 bg-primary/20 hover:bg-primary rounded-full flex items-center justify-center text-primary hover:text-white transition-colors duration-200 shrink-0 border border-primary/30"
                      >
                        <Plus size={16} strokeWidth={3} />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        ))}

        <section className="mt-8 mb-4 border border-slate-800 bg-[#162730] rounded-3xl p-5 text-center shadow-lg">
          <h3 className="font-title text-primary text-[22px] leading-tight mb-2">¿Cómo estuvo todo?</h3>
          <p className="text-[11px] text-slate-400 mb-4 px-4">Ayúdanos a mejorar calificando tu experiencia con nosotros</p>
          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowReviewForm(true)}
            className="bg-primary text-slate-950 px-6 py-3 rounded-2xl font-bold text-sm shadow-md shadow-primary/20 flex items-center justify-center gap-2 mx-auto w-full"
          >
            <Star size={18} className="fill-slate-950" />
            Reseña nuestra comida
          </motion.button>
        </section>

        <footer className="mt-8 pt-8 pb-10 border-t border-slate-800 flex flex-col items-center justify-center text-center px-4">
          <p className="font-title text-2xl text-primary mb-1">{RESTAURANTE_NAME}</p>
          <p className="font-slogan text-xs text-secondary font-bold mb-3">{RESTAURANTE_SLOGAN}</p>

          <a 
            href={MAPS_URL} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-primary/15 hover:bg-primary/25 text-primary font-bold text-xs px-4 py-2.5 rounded-full mb-5 transition-colors border border-primary/30 shadow-sm"
          >
            <MapPin size={16} />
            <span>{RESTAURANTE_ADDRESS}</span>
          </a>

          <div className="w-36 h-36 mb-6 rounded-2xl flex items-center justify-center text-center p-2">
            <img 
              src="/logo_footer.png" 
              alt="Logo Restaurant & Cevichería Arja" 
              className="w-full h-full object-contain drop-shadow-md" 
            />
          </div>
          <p className="text-[11px] text-slate-500 font-medium">© 2026 Todos los derechos reservados.</p>
        </footer>

        <div className="bg-[#0b151a] py-6 flex flex-col items-center justify-center border-t border-slate-800/60">
          <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-1 opacity-50 text-slate-400">Digital Menu Experience</p>
          <motion.a 
            href="https://tymasolutions.lat/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 font-bold text-sm tracking-tight group cursor-pointer"
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-slate-200 group-hover:text-[#00BFFF] transition-colors duration-200">Hecho por Tyma</span>
            <span className="text-[#00BFFF] group-hover:text-slate-100 transition-colors duration-200">Solutions</span>
          </motion.a>
        </div>
      </main>

      <AnimatePresence>
        {cartCount > 0 && !showSummary && !showCheckoutForm && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 w-full max-w-md p-5 z-40"
          >
            <div className="glass rounded-[2rem] p-4 flex items-center justify-between border border-slate-700/60 shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center relative overflow-hidden">
                  <div className="shimmer absolute inset-0 opacity-20"></div>
                  <ShoppingBag size={20} className="text-slate-955" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tu Pedido</p>
                  <p className="font-bold text-slate-100 text-lg">{cartCount} Artículos</p>
                </div>
              </div>
              <button
                onClick={() => setShowSummary(true)}
                className="bg-primary text-slate-950 px-6 py-3 rounded-2xl flex items-center gap-2 shadow-lg shadow-primary/30 font-bold text-sm"
              >
                Ver Pedido
                <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Summary Modal */}
      <AnimatePresence>
        {showSummary && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-end justify-center p-4 lg:p-0"
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="bg-[#162730] text-slate-100 w-full max-w-md rounded-t-[3rem] p-6 max-h-[85vh] overflow-y-auto border-t border-slate-800 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-title text-2xl text-primary">Mi Pedido</h2>
                <button
                  onClick={() => setShowSummary(false)}
                  className="w-10 h-10 bg-slate-800/80 hover:bg-slate-700 rounded-full flex items-center justify-center border border-slate-700/50"
                >
                  <X size={20} className="text-slate-300" />
                </button>
              </div>
              <div className="space-y-3 mb-8">
                {cart.map(item => (
                  <div
                    key={`${item.nombre}-${item.precio}`}
                    className="flex items-center gap-4 bg-[#0f1d24] p-4 rounded-2xl border border-slate-800"
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="font-dish font-semibold text-slate-200 text-sm truncate">{item.nombre}</h4>
                      <p className="font-dish text-xs text-primary font-bold">{item.precio}</p>
                    </div>
                    <div className="flex items-center gap-3 bg-[#162730] px-3 py-1.5 rounded-xl border border-slate-700/80">
                      <button onClick={() => updateQuantity(item.nombre, item.precio, -1)} className="text-slate-400 hover:text-slate-200">
                        <Minus size={16} />
                      </button>
                      <span className="font-dish font-bold text-sm w-4 text-center text-slate-100">{item.cantidad}</span>
                      <button onClick={() => updateQuantity(item.nombre, item.precio, 1)} className="text-primary">
                        <Plus size={16} />
                      </button>
                    </div>
                    <button
                      onClick={() => updateQuantity(item.nombre, item.precio, -item.cantidad)}
                      className="text-red-400 hover:text-red-300 ml-1 p-1"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
              <div className="border-t border-dashed border-slate-700/80 pt-6 mb-8">
                <div className="flex justify-between items-center">
                  <h3 className="font-dish text-xl font-bold text-slate-200">Total a pagar</h3>
                  <h3 className="font-dish text-xl font-bold text-primary">S/.{calculateTotal().toFixed(2)}</h3>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowSummary(false);
                  setShowCheckoutForm(true);
                }}
                className="w-full bg-[#25D366] text-white py-4 rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-green-950/40 hover:scale-[1.02] transition-transform font-bold text-sm uppercase tracking-wider"
              >
                Continuar al Pedido
                <ChevronRight size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Checkout / Delivery Form Modal */}
      <AnimatePresence>
        {showCheckoutForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#162730] text-slate-100 w-full max-w-sm rounded-[2rem] p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto border border-slate-800"
            >
              <button
                onClick={() => setShowCheckoutForm(false)}
                className="absolute top-4 right-4 w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700"
              >
                <X size={18} className="text-slate-400" />
              </button>

              <div className="flex flex-col items-center text-center mb-4 mt-1">
                <div className="w-12 h-12 bg-primary/15 rounded-full flex items-center justify-center mb-2 text-primary border border-primary/30">
                  <ShoppingBag size={24} />
                </div>
                <h2 className="font-title text-2xl text-slate-100 leading-none mb-1">Datos de Entrega</h2>
                <p className="text-xs text-slate-400">Ingresa tus datos para procesar el pedido vía WhatsApp</p>
              </div>

              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1 block mb-1">¿Quién recibe el pedido? *</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-3 text-slate-400" />
                    <input
                      required
                      type="text"
                      value={customerData.nombre}
                      onChange={e => setCustomerData({ ...customerData, nombre: e.target.value })}
                      className="w-full bg-[#0f1d24] border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-primary transition-colors"
                      placeholder="Tu nombre completo"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1 block mb-1">Dirección / Referencia *</label>
                  <div className="relative">
                    <MapPin size={16} className="absolute left-3.5 top-3 text-slate-400" />
                    <input
                      required
                      type="text"
                      value={customerData.direccion}
                      onChange={e => setCustomerData({ ...customerData, direccion: e.target.value })}
                      className="w-full bg-[#0f1d24] border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-primary transition-colors"
                      placeholder="Ej: Jr. Callao 123 / Frente al parque"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1 block mb-1">Ubicación GPS (Opcional)</label>
                  <button
                    type="button"
                    onClick={handleGetLocation}
                    disabled={isGettingLocation}
                    className={`w-full py-2.5 px-3 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                      locationSuccess
                        ? 'bg-emerald-950/60 border-emerald-700/60 text-emerald-400'
                        : 'bg-primary/10 border-primary/30 text-primary hover:bg-primary/20'
                    }`}
                  >
                    {isGettingLocation ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Obteniendo GPS...</span>
                      </>
                    ) : locationSuccess ? (
                      <>
                        <CheckCircle size={16} className="text-emerald-400" />
                        <span>✓ Ubicación GPS Agregada</span>
                      </>
                    ) : (
                      <>
                        <Navigation size={16} />
                        <span>Obtener mi ubicación por GPS</span>
                      </>
                    )}
                  </button>
                  {locationError && (
                    <p className="text-[10px] text-red-400 mt-1 ml-1 font-medium">{locationError}</p>
                  )}
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1 block mb-1">Medio de Pago *</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'Yape', label: 'Yape / Plin', icon: Smartphone },
                      { id: 'Tarjeta', label: 'Tarjeta (Visa)', icon: CreditCard },
                      { id: 'Efectivo', label: 'Efectivo', icon: DollarSign }
                    ].map(item => {
                      const IconComp = item.icon;
                      const selected = customerData.medioPago === item.id;
                      return (
                        <button
                          type="button"
                          key={item.id}
                          onClick={() => setCustomerData({ ...customerData, medioPago: item.id as any })}
                          className={`p-2.5 rounded-xl border flex flex-col items-center justify-center text-center transition-all ${
                            selected
                              ? 'bg-primary text-slate-950 border-primary shadow-sm font-bold'
                              : 'bg-[#0f1d24] border-slate-700/80 text-slate-300 hover:border-slate-600'
                          }`}
                        >
                          <IconComp size={18} className="mb-1" />
                          <span className="text-[11px] leading-tight">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                  {customerData.medioPago === 'Efectivo' && (
                    <div className="mt-2">
                      <input
                        type="text"
                        value={customerData.montoEfectivo}
                        onChange={e => setCustomerData({ ...customerData, montoEfectivo: e.target.value })}
                        className="w-full bg-[#0f1d24] border border-slate-700 rounded-xl px-4 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-primary"
                        placeholder="¿Con cuánto dinero cancelas? (Ej: 50 o 100)"
                      />
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#25D366] text-white py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-green-950/40 hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 mt-3"
                >
                  <span>Enviar Pedido a WhatsApp</span>
                  <ChevronRight size={18} />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
            >
              <X size={28} />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={selectedImage}
              alt="Plato ampliado"
              className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Birthday Modal */}
      <AnimatePresence>
        {showBirthdayForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#162730] text-slate-100 w-full max-w-sm rounded-[2rem] p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto border border-slate-800"
            >
              <button
                onClick={() => setShowBirthdayForm(false)}
                className="absolute top-4 right-4 w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700"
              >
                <X size={18} className="text-slate-400" />
              </button>

              <div className="flex flex-col items-center text-center mb-5 mt-2">
                <div className="w-12 h-12 bg-amber-500/15 border border-amber-500/30 rounded-full flex items-center justify-center mb-3">
                  <Gift size={24} className="text-secondary" />
                </div>
                <h2 className="font-title text-2xl text-slate-100 leading-none mb-2">¡Tu Cumpleaños!</h2>
                <p className="text-xs text-slate-400">Déjanos tus datos para enviarte una sorpresa en tu día especial.</p>
              </div>

              {birthdaySuccess ? (
                <div className="bg-emerald-950/60 text-emerald-400 p-4 rounded-2xl text-center text-sm font-bold border border-emerald-800">
                  ¡Gracias! Tus datos han sido guardados.
                </div>
              ) : (
                <form onSubmit={handleBirthdaySubmit} className="space-y-3">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Nombre Completo</label>
                    <input required type="text" value={birthdayData.nombre} onChange={e => setBirthdayData({...birthdayData, nombre: e.target.value})} className="w-full bg-[#0f1d24] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-secondary transition-colors" placeholder="Ej. Juan Pérez" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Teléfono</label>
                    <input required type="tel" minLength={9} maxLength={11} pattern="[0-9]*" value={birthdayData.telefono} onChange={e => {
                      const val = e.target.value.replace(/\D/g, '');
                      setBirthdayData({...birthdayData, telefono: val});
                    }} className="w-full bg-[#0f1d24] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-secondary transition-colors" placeholder="Ej. 987654321" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Fecha de Nacimiento</label>
                    <input required type="date" value={birthdayData.fechaNacimiento} onChange={e => setBirthdayData({...birthdayData, fechaNacimiento: e.target.value})} className="w-full bg-[#0f1d24] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-secondary transition-colors" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Distrito</label>
                    <input required type="text" value={birthdayData.distrito} onChange={e => setBirthdayData({...birthdayData, distrito: e.target.value})} className="w-full bg-[#0f1d24] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-secondary transition-colors" placeholder="Ej. Miraflores" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Correo Electrónico (Opcional)</label>
                    <input type="email" value={birthdayData.correo} onChange={e => setBirthdayData({...birthdayData, correo: e.target.value})} className="w-full bg-[#0f1d24] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-secondary transition-colors" placeholder="correo@ejemplo.com" />
                  </div>
                  
                  <button disabled={isSubmittingBirthday} type="submit" className="w-full bg-secondary text-slate-950 py-3 rounded-xl font-bold text-sm shadow-md shadow-secondary/20 mt-2 disabled:opacity-70 flex justify-center items-center">
                    {isSubmittingBirthday ? <Loader2 size={18} className="animate-spin text-slate-950" /> : "Guardar mis datos"}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Review Modal */}
      <AnimatePresence>
        {showReviewForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#162730] text-slate-100 w-full max-w-sm rounded-[2rem] p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto border border-slate-800"
            >
              <button
                onClick={() => setShowReviewForm(false)}
                className="absolute top-4 right-4 w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700"
              >
                <X size={18} className="text-slate-400" />
              </button>

              <div className="flex flex-col items-center text-center mb-5 mt-2">
                <div className="w-12 h-12 bg-primary/15 border border-primary/30 rounded-full flex items-center justify-center mb-3">
                  <Star size={24} className="text-primary fill-primary" />
                </div>
                <h2 className="font-title text-2xl text-slate-100 leading-none mb-2">¡Califícanos!</h2>
                <p className="text-xs text-slate-400">Tu opinión es muy importante para nosotros.</p>
              </div>

              {reviewSuccess ? (
                <div className="bg-emerald-950/60 text-emerald-400 p-4 rounded-2xl text-center text-sm font-bold border border-emerald-800">
                  ¡Gracias por tu reseña! Nos ayuda a mejorar.
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-5">
                  
                  <div className="bg-[#0f1d24] p-4 rounded-2xl border border-slate-800 flex flex-col items-center">
                    <p className="text-xs font-bold text-slate-300 mb-2">Atención del Mozo</p>
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map(star => (
                        <button 
                          key={star} type="button" 
                          onClick={() => setReviewData({...reviewData, estrellasMozo: star})}
                          className="p-1 transition-transform hover:scale-110"
                        >
                          <Star size={28} className={reviewData.estrellasMozo >= star ? "text-amber-400 fill-amber-400" : "text-slate-700"} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-[#0f1d24] p-4 rounded-2xl border border-slate-800 flex flex-col items-center">
                    <p className="text-xs font-bold text-slate-300 mb-2">Calidad de la Comida</p>
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map(star => (
                        <button 
                          key={star} type="button" 
                          onClick={() => setReviewData({...reviewData, estrellasComida: star})}
                          className="p-1 transition-transform hover:scale-110"
                        >
                          <Star size={28} className={reviewData.estrellasComida >= star ? "text-amber-400 fill-amber-400" : "text-slate-700"} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Comentario (Opcional)</label>
                    <textarea 
                      rows={3} 
                      value={reviewData.comentario} 
                      onChange={e => setReviewData({...reviewData, comentario: e.target.value})} 
                      className="w-full bg-[#0f1d24] border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-primary transition-colors resize-none mt-1" 
                      placeholder="Cuéntanos más sobre tu experiencia..." 
                    />
                  </div>
                  
                  <button disabled={isSubmittingReview} type="submit" className="w-full bg-primary text-slate-950 py-3 rounded-xl font-bold text-sm shadow-md shadow-primary/20 mt-2 disabled:opacity-70 flex justify-center items-center">
                    {isSubmittingReview ? <Loader2 size={18} className="animate-spin text-slate-950" /> : "Enviar Reseña"}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal de Selección de Variante (Económico / Especial) */}
      <AnimatePresence>
        {selectedDishForVariant && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#162730] text-slate-100 w-full max-w-sm rounded-[2rem] p-6 shadow-2xl relative border border-slate-800"
            >
              <button
                onClick={() => setSelectedDishForVariant(null)}
                className="absolute top-4 right-4 w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700"
              >
                <X size={18} className="text-slate-400" />
              </button>

              <div className="flex flex-col items-center text-center mb-5 mt-1">
                <div className="w-12 h-12 bg-primary/15 rounded-full flex items-center justify-center mb-2 text-primary border border-primary/30">
                  <Utensils size={24} />
                </div>
                <h2 className="font-title text-2xl text-slate-100 leading-tight mb-1">{selectedDishForVariant.nombre}</h2>
                <p className="text-xs text-slate-400">Selecciona la presentación que prefieres:</p>
              </div>

              <div className="space-y-3 mb-4">
                {selectedDishForVariant.variantes?.map((variant) => (
                  <button
                    key={variant.nombre}
                    onClick={() => addToCart(selectedDishForVariant, variant.nombre, variant.precio)}
                    className="w-full bg-[#0f1d24] hover:bg-primary/20 border border-slate-700 hover:border-primary/50 p-4 rounded-2xl flex items-center justify-between transition-all text-left group"
                  >
                    <div>
                      <h4 className="font-dish font-bold text-slate-100 text-sm group-hover:text-primary transition-colors">
                        {variant.nombre}
                      </h4>
                      <p className="font-dish text-[11px] text-slate-400">
                        {variant.nombre.toLowerCase().includes('tilapia')
                          ? 'Preparado con fresca pesca de Tilapia en su punto ideal.'
                          : variant.nombre.toLowerCase().includes('trucha')
                          ? 'Preparado con deliciosa Trucha en su punto ideal.'
                          : variant.nombre.toLowerCase() === 'económico' || variant.nombre.toLowerCase() === 'economico'
                          ? 'Porción estándar lista para disfrutar.'
                          : 'Opción seleccionada lista para disfrutar.'
                        }
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-price font-bold text-secondary text-base">
                        {variant.precio}
                      </span>
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-slate-950 shadow-md">
                        <Plus size={16} strokeWidth={3} />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
