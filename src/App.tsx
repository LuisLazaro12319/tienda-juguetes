import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Gift,
  Heart,
  Home,
  LayoutGrid,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  Snowflake,
  Sparkles,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { BagDrawer } from './components/BagDrawer';
import { FairyLightsGarland } from './components/FairyLightsGarland';
import { HeroPerfilMovil } from './components/HeroPerfilMovil';
import { MagicSnowCanvas } from './components/MagicSnowCanvas';
import { MysteryGiftModal } from './components/MysteryGiftModal';
import { ProductModal } from './components/ProductModal';
import {
  BagItem,
  CATEGORIES,
  CategoryId,
  formatARS,
  HOLIDAY_COUPON_CODE,
  Product,
  PRODUCTS,
} from './data/storeData';

export default function App() {
  const [magicOn, setMagicOn] = useState(true);
  const [activeCat, setActiveCat] = useState<CategoryId>('todo');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [sortBy, setSortBy] = useState<'destacados' | 'menor' | 'mayor'>('destacados');

  const [selectedEditions, setSelectedEditions] = useState<Record<string, string>>({});
  const [wishlist, setWishlist] = useState<string[]>(['spider-hero-deluxe', 'kpop-lightstick-pack']);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [giftModalOpen, setGiftModalOpen] = useState(false);
  const [couponUnlocked, setCouponUnlocked] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [addedCardId, setAddedCardId] = useState<string | null>(null);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileCatsOpen, setMobileCatsOpen] = useState(false);

  const catalogRef = useRef<HTMLElement | null>(null);
  const mobileSearchRef = useRef<HTMLInputElement | null>(null);
  const base = import.meta.env.BASE_URL;

  useEffect(() => {
    const anyOverlay = bagOpen || giftModalOpen || Boolean(quickViewProduct);
    document.body.style.overflow = anyOverlay ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [bagOpen, giftModalOpen, quickViewProduct]);

  const totalBagCount = useMemo(
    () => bag.reduce((sum, item) => sum + item.quantity, 0),
    [bag],
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (onlyFavorites && !wishlist.includes(p.id)) return false;
      if (activeCat !== 'todo' && !p.tags.includes(activeCat)) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.subtitle.toLowerCase().includes(q) &&
        !p.ageLabel.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'menor') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'mayor') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCat, searchQuery, onlyFavorites, wishlist, sortBy]);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const addProductToBag = (
    product: Product,
    edition: string,
    colorName: string,
    giftWrap = true,
  ) => {
    const key = `${product.id}::${edition}::${colorName}`;
    setBag((prev) => {
      const found = prev.find((i) => i.key === key);
      if (found) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + 1, giftWrap } : i,
        );
      }
      return [
        ...prev,
        {
          key,
          product,
          edition,
          colorName,
          quantity: 1,
          giftWrap,
        },
      ];
    });

    setAddedCardId(product.id);
    window.setTimeout(() => {
      setAddedCardId((curr) => (curr === product.id ? null : curr));
    }, 1100);
  };

  const handleQuickCardAdd = (product: Product) => {
    const chosenEdition = selectedEditions[product.id] ?? product.editions[0] ?? 'Estándar';
    const defaultColor = product.colors[0]?.name ?? 'Original';
    addProductToBag(product, chosenEdition, defaultColor, true);
  };

  const updateQty = (key: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0),
    );
  };

  const removeBagItem = (key: string) => {
    setBag((prev) => prev.filter((i) => i.key !== key));
  };

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const badgeClasses = (tone?: 'red' | 'green' | 'gold') => {
    if (tone === 'green') return 'bg-[#16A34A] text-white';
    if (tone === 'gold') return 'bg-[#1F2937] text-[#FEF08A]';
    return 'bg-[#DC2626] text-white';
  };

  return (
    <div id="top" className="relative min-h-screen bg-[#F8FAFC] text-[#111827]">
      <MagicSnowCanvas enabled={magicOn} />

      {/* Barra superior promo navideña (solo PC; en móvil abre directo en el banner) */}
      <div className="relative z-40 hidden bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#15803D] px-3.5 py-2 text-[11px] text-white sm:text-xs md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5 font-semibold">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#FEF08A]" />
            {couponUnlocked ? (
              <span className="truncate">
                ¡Cupón {HOLIDAY_COUPON_CODE} (15% OFF) activo!
              </span>
            ) : (
              <>
                <span className="sm:hidden">3 y 6 cuotas s/ interés • Papel regalo gratis</span>
                <span className="hidden sm:inline">
                  Especial Reyes &amp; Navidad: 3 y 6 cuotas sin interés + Papel de regalo gratis
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMagicOn((v) => !v)}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-white transition hover:bg-white/20"
          >
            <Snowflake className="h-3 w-3 text-[#FEF08A]" />
            {magicOn ? 'Magia: ON' : 'Magia: OFF'}
          </button>
        </div>
      </div>

      {/* Header principal (solo PC; en móvil se usa HeroPerfilMovil + barra inferior) */}
      <header className="sticky top-0 z-40 hidden border-b border-gray-200/90 bg-white/95 backdrop-blur-md md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-3.5 py-3 sm:px-6">
          {/* LOGO + "TIENDA" al lado */}
          <a href="#top" className="flex shrink-0 items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#DC2626] to-[#B91C1C] shadow-xs">
              <Gift className="h-5 w-5 text-[#FEF08A]" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-extrabold tracking-tight text-[#111827] sm:text-2xl">
                TIENDA
              </span>
              <span className="rounded-md bg-[#DCFCE7] px-1.5 py-0.5 text-[10px] font-extrabold tracking-wider text-[#15803D] uppercase">
                Juguetes
              </span>
            </div>
          </a>

          {/* Buscador desktop */}
          <div className="relative hidden max-w-sm flex-1 md:block">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar Marvel, Spider-Man, K-Pop, peluches..."
              className="w-full rounded-full border border-gray-200 bg-[#F8FAFC] py-2 pr-8 pl-10 text-xs font-medium text-[#111827] outline-none transition focus:border-[#15803D] focus:bg-white"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-gray-400 hover:text-gray-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Acciones derecha */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setGiftModalOpen(true)}
              className="hidden min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E5D3A3] bg-[#FFFBEB] px-3 py-1.5 text-xs font-extrabold text-[#854D0E] transition hover:bg-[#FEF3C7] sm:inline-flex"
            >
              <Gift className="h-4 w-4 text-[#DC2626]" />
              <span>{couponUnlocked ? '15% Activo' : 'Regalo 15%'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setOnlyFavorites((v) => !v);
                scrollToCatalog();
              }}
              aria-label="Ver favoritos"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition sm:h-10 sm:w-10 ${
                onlyFavorites
                  ? 'border-[#DC2626] bg-[#FEE2E2] text-[#DC2626]'
                  : 'border-gray-200 bg-white text-[#111827] hover:border-gray-300'
              }`}
            >
              <Heart className={`h-4 w-4 ${onlyFavorites ? 'fill-[#DC2626]' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#15803D] px-3 text-xs font-bold text-white shadow-xs transition hover:bg-[#16A34A] sm:h-10 sm:gap-2 sm:px-4"
            >
              <ShoppingBag className="h-4 w-4 text-[#FEF08A]" />
              <span className="hidden sm:inline">Bolsa</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#DC2626] px-1.5 text-[11px] font-extrabold text-white">
                {totalBagCount}
              </span>
            </button>
          </div>
        </div>

        <FairyLightsGarland enabled={magicOn} />
      </header>

      {/* HERO PERFIL MÓVIL */}
      <HeroPerfilMovil magicOn={magicOn} onToggleMagic={() => setMagicOn((v) => !v)} />

      {/* HERO CAMPAÑA JUGUETERÍA NAVIDEÑA (PC) */}
      <section className="hidden px-3.5 pt-4 pb-6 sm:px-6 sm:pt-7 sm:pb-10 md:block">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#168A42] via-[#15803D] to-[#116330] text-white shadow-[0_24px_60px_-20px_rgba(21,128,61,0.45)]">
          <div className="grid items-center lg:grid-cols-12">
            {/* Imagen primero en móvil */}
            <div className="relative order-1 lg:order-2 lg:col-span-6">
              <img
                src={`${base}images/hero-toys.jpg`}
                alt="Juguetería Especial Navidad Marvel y K-Pop"
                className="aspect-[16/11] w-full object-cover sm:aspect-[16/10] lg:aspect-[5/4] lg:h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#15803D] via-transparent to-transparent lg:hidden" />
              <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 text-[11px] font-bold text-[#FEF08A] backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#FACC15]" />
                Marvel • K-Pop • Bloques • Peluches
              </div>
            </div>

            {/* Texto y botones */}
            <div className="order-2 p-5 sm:p-8 lg:order-1 lg:col-span-6 lg:p-11">
              <span className="hidden items-center gap-1.5 rounded-full border border-[#FEF08A]/40 bg-white/15 px-3 py-1 text-xs font-bold text-[#FEF08A] lg:inline-flex">
                <Sparkles className="h-3.5 w-3.5 text-[#FEF08A]" />
                Especial Arbolito de Navidad 2026
              </span>

              <h1 className="font-editorial text-3xl leading-[1.08] text-white sm:text-5xl lg:mt-4">
                Los regalos más pedidos <span className="italic text-[#FEF08A]">en un clic.</span>
              </h1>

              <p className="mt-2.5 max-w-md text-xs leading-relaxed text-[#ECFDF5] sm:mt-4 sm:text-sm">
                Figuras articuladas Marvel, lightsticks y peluches K-Pop, robots armables y sets con
                papel de regalo navideño gratis.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
                <button
                  type="button"
                  onClick={scrollToCatalog}
                  className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-xl bg-[#DC2626] px-5 py-3 text-xs font-extrabold text-white shadow-lg transition hover:bg-[#B91C1C] active:scale-[0.99] sm:text-sm"
                >
                  Ver Juguetes
                </button>
                <button
                  type="button"
                  onClick={() => setGiftModalOpen(true)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-4 py-3 text-xs font-extrabold text-[#15803D] shadow-sm transition hover:bg-gray-100 active:scale-[0.99] sm:px-5 sm:text-sm"
                >
                  <Gift className="h-4 w-4 text-[#DC2626]" />
                  {couponUnlocked ? 'Ver mi 15% OFF' : 'Abrir Regalo 15%'}
                </button>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/20 pt-4 text-center sm:text-left">
                <div>
                  <p className="whitespace-nowrap text-sm font-extrabold text-[#FEF08A] sm:text-base">
                    3 y 6 Cuotas
                  </p>
                  <p className="text-[11px] text-[#DCFCE7]">Sin interés</p>
                </div>
                <div>
                  <p className="whitespace-nowrap text-sm font-extrabold text-[#FEF08A] sm:text-base">
                    Llega p/ el 24
                  </p>
                  <p className="text-[11px] text-[#DCFCE7]">Envío Express</p>
                </div>
                <div>
                  <p className="whitespace-nowrap text-sm font-extrabold text-[#FEF08A] sm:text-base">
                    Papel Noel
                  </p>
                  <p className="text-[11px] text-[#DCFCE7]">Envoltorio gratis</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATÁLOGO INTERACTIVO MOBILE-FIRST (2 columnas en móvil, 3 en PC) */}
      <section ref={catalogRef} id="catalogo" className="mx-auto max-w-6xl px-3.5 pt-4 pb-12 sm:px-6 md:pt-0">
        {/* Encabezado catálogo */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-editorial text-2xl text-[#111827] sm:text-3xl">
              {onlyFavorites ? 'Tus Juguetes Favoritos' : 'Catálogo Navidad'}
            </h2>
            <p className="text-xs text-gray-500">
              Tocá cualquier juguete para elegir modelo, edición y papel de regalo gratis
            </p>
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <span className="text-xs font-semibold text-gray-500">Ordenar:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'destacados' | 'menor' | 'mayor')}
              className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-bold text-[#111827] outline-none focus:border-[#15803D]"
            >
              <option value="destacados">Más pedidos Navidad</option>
              <option value="menor">Precio: menor a mayor</option>
              <option value="mayor">Precio: mayor a menor</option>
            </select>
          </div>
        </div>

        {/* BARRA MÓVIL: lupa + filtros + categorías deslizantes con el dedo */}
        <div className="mt-3 md:hidden">
          <div className="flex items-center border-b border-gray-200">
            <div className="flex shrink-0 items-center gap-1 pr-2">
              <button
                type="button"
                onClick={() => {
                  setMobileSearchOpen((prev) => {
                    const next = !prev;
                    if (next) setTimeout(() => mobileSearchRef.current?.focus(), 60);
                    return next;
                  });
                }}
                aria-label="Buscar juguete"
                className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors ${
                  mobileSearchOpen || searchQuery ? 'text-[#15803D]' : 'text-[#111827]'
                }`}
              >
                <Search className="h-[19px] w-[19px]" />
              </button>

              <button
                type="button"
                onClick={() => setMobileCatsOpen(true)}
                aria-label="Ver todas las categorías"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-[#111827]"
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="4" x2="20" y1="6" y2="6" />
                  <line x1="4" x2="20" y1="12" y2="12" />
                  <line x1="4" x2="20" y1="18" y2="18" />
                  <circle cx="9" cy="6" r="1.5" fill="currentColor" />
                  <circle cx="15" cy="12" r="1.5" fill="currentColor" />
                  <circle cx="11" cy="18" r="1.5" fill="currentColor" />
                </svg>
              </button>
            </div>

            <div className="flex flex-1 items-center gap-5 overflow-x-auto px-1 whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {CATEGORIES.map((cat) => {
                const active = !onlyFavorites && activeCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setOnlyFavorites(false);
                      setActiveCat(cat.id);
                    }}
                    className={`shrink-0 border-b-2 py-2.5 text-xs font-extrabold tracking-wider uppercase transition-colors ${
                      active
                        ? 'border-[#15803D] text-[#15803D]'
                        : 'border-transparent text-gray-500 hover:text-[#111827]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {(mobileSearchOpen || searchQuery.length > 0) && (
            <div className="relative mt-3">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                ref={mobileSearchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar juguete"
                className="h-10 w-full rounded-xl border border-gray-200 bg-white pr-9 pl-10 text-sm text-[#111827] placeholder:text-gray-400 outline-none focus:border-[#15803D]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Borrar búsqueda"
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          )}

          {onlyFavorites && (
            <div className="mt-2.5">
              <button
                type="button"
                onClick={() => setOnlyFavorites(false)}
                className="rounded-full bg-[#DC2626] px-3.5 py-1 text-xs font-bold text-white"
              >
                ✕ Quitar filtro Favoritos ({wishlist.length})
              </button>
            </div>
          )}
        </div>

        {/* Categorías scrolleables (PC) */}
        <div className="no-scrollbar mt-3.5 hidden items-center gap-2 overflow-x-auto pb-1 md:flex">
          {CATEGORIES.map((cat) => {
            const active = !onlyFavorites && activeCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setOnlyFavorites(false);
                  setActiveCat(cat.id);
                }}
                className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  active
                    ? 'bg-[#15803D] text-white shadow-xs'
                    : 'border border-gray-200 bg-white text-[#1F2937] hover:border-[#15803D]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
          {onlyFavorites && (
            <button
              type="button"
              onClick={() => setOnlyFavorites(false)}
              className="min-h-[36px] shrink-0 whitespace-nowrap rounded-full bg-[#DC2626] px-4 py-1.5 text-xs font-bold text-white"
            >
              ✕ Quitar filtro Favoritos ({wishlist.length})
            </button>
          )}
        </div>

        {/* GRILLA 2 COLUMNAS EN MÓVIL, 3 EN PC */}
        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-gray-200 bg-white p-10 text-center">
            <p className="font-editorial text-2xl text-[#111827]">
              No encontramos juguetes con ese filtro
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Probá limpiando la búsqueda o volviendo a ver todo el catálogo navideño.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setOnlyFavorites(false);
                setActiveCat('todo');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center justify-center whitespace-nowrap rounded-xl bg-[#15803D] px-5 py-2 text-xs font-bold text-white hover:bg-[#16A34A]"
            >
              Ver todos los juguetes
            </button>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const wished = wishlist.includes(product.id);
              const activeEdition =
                selectedEditions[product.id] ?? product.editions[0] ?? 'Estándar';
              const isJustAdded = addedCardId === product.id;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200/90 bg-white shadow-2xs transition hover:border-gray-300 hover:shadow-md sm:rounded-3xl"
                >
                  {/* Imagen 4:5 */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F1F5F9]">
                    <button
                      type="button"
                      onClick={() => setQuickViewProduct(product)}
                      className="block h-full w-full text-left"
                      aria-label={`Ver detalle de ${product.name}`}
                    >
                      <img
                        src={`${base}${product.image}`}
                        alt={product.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </button>

                    {product.badge && (
                      <span
                        className={`pointer-events-none absolute top-2.5 left-2.5 max-w-[calc(100%-3.25rem)] truncate rounded-md px-2 py-0.5 text-[10px] font-extrabold tracking-wide shadow-xs sm:px-2.5 sm:py-1 sm:text-[11px] ${badgeClasses(
                          product.badgeTone,
                        )}`}
                      >
                        {product.badge}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={wished ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                      className="absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#111827] shadow-xs backdrop-blur-xs transition hover:scale-105 sm:h-9 sm:w-9"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          wished ? 'fill-[#DC2626] text-[#DC2626]' : 'text-gray-700'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Cuerpo tarjeta */}
                  <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <div className="flex items-center gap-1">
                          {product.colors.map((c) => (
                            <span
                              key={c.name}
                              title={c.name}
                              className="h-3 w-3 rounded-full border border-black/15"
                              style={{ backgroundColor: c.hex }}
                            />
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-gray-600">
                          <Star className="h-3 w-3 fill-[#FACC15] text-[#EAB308]" />
                          {product.rating}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setQuickViewProduct(product)}
                        className="mt-1.5 block text-left"
                      >
                        <h3 className="line-clamp-2 min-h-[2.1rem] text-xs leading-snug font-extrabold text-[#111827] group-hover:text-[#DC2626] sm:min-h-0 sm:text-base">
                          {product.name}
                        </h3>
                        <p className="mt-0.5 line-clamp-1 text-[11px] text-gray-500 sm:text-xs">
                          {product.subtitle}
                        </p>
                      </button>

                      <div className="mt-2 flex flex-wrap items-baseline gap-1.5">
                        <span className="text-sm font-extrabold text-[#111827] sm:text-lg">
                          {formatARS(product.price)}
                        </span>
                        {product.oldPrice && (
                          <span className="text-[11px] font-medium text-gray-400 line-through sm:text-xs">
                            {formatARS(product.oldPrice)}
                          </span>
                        )}
                      </div>

                      {/* Selector rápido de edición */}
                      <div className="mt-2.5 flex flex-wrap gap-1">
                        {product.editions.map((ed) => {
                          const active = activeEdition === ed;
                          return (
                            <button
                              key={ed}
                              type="button"
                              onClick={() =>
                                setSelectedEditions((prev) => ({ ...prev, [product.id]: ed }))
                              }
                              className={`h-6 rounded-md border px-1.5 text-[10px] font-bold transition sm:h-7 sm:px-2 sm:text-xs ${
                                active
                                  ? 'border-[#15803D] bg-[#15803D] text-white'
                                  : 'border-gray-200 bg-[#F8FAFC] text-gray-700 hover:border-[#15803D]'
                              }`}
                            >
                              {ed}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleQuickCardAdd(product)}
                      className={`mt-3 inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-extrabold text-white shadow-2xs transition active:scale-[0.98] sm:min-h-[42px] sm:text-sm ${
                        isJustAdded
                          ? 'bg-emerald-600'
                          : 'bg-[#DC2626] hover:bg-[#B91C1C]'
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>En tu bolsa</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="h-3.5 w-3.5" />
                          <span>Agregar</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* BENEFICIOS JUGUETERÍA */}
      <section className="border-y border-gray-200 bg-white py-10">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-3.5 sm:grid-cols-3 sm:px-6">
          <div className="flex items-start gap-3.5 rounded-2xl bg-[#F8FAFC] p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#15803D] text-[#FEF08A]">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-[#111827]">Llega antes de Nochebuena</h3>
              <p className="mt-0.5 text-xs text-gray-600">
                Envíos rápidos en el día para que ningún regalo falte bajo el arbolito.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl bg-[#F8FAFC] p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DC2626] text-white">
              <Gift className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-[#111827]">Papel de Regalo &amp; Moño Gratis</h3>
              <p className="mt-0.5 text-xs text-gray-600">
                Entregamos cada juguete envuelto y con tarjeta personalizada lista para dedicar.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl bg-[#F8FAFC] p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#15803D] text-[#FEF08A]">
              <RefreshCw className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-[#111827]">Originales &amp; Garantía Total</h3>
              <p className="mt-0.5 text-xs text-gray-600">
                Coleccionables Marvel, merch K-Pop y juguetes verificados con cambio directo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gradient-to-r from-[#146C34] via-[#15803D] to-[#146C34] pt-10 pb-24 text-white md:pb-12">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-tight text-white">TIENDA</span>
              <span className="rounded bg-[#DC2626] px-2 py-0.5 text-[10px] font-bold uppercase">
                Juguetería Navidad
              </span>
            </div>
            <p className="mt-1.5 text-xs text-[#DCFCE7]">
              Catálogo interactivo mobile-first • Marvel, K-Pop, Kawaii, Bloques &amp; Peluches.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#DCFCE7]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#FEF08A]" />
              Compra Protegida
            </span>
            <span>• © {new Date().getFullYear()} TIENDA</span>
          </div>
        </div>
      </footer>

      {/* BARRA INFERIOR MÓVIL ESTILO APP */}
      <nav
        aria-label="Navegación móvil"
        className="fixed right-0 bottom-0 left-0 z-40 border-t border-gray-200 bg-white/95 px-2 py-1.5 backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
          <a
            href="#top"
            onClick={() => {
              setOnlyFavorites(false);
              setActiveCat('todo');
            }}
            className="flex flex-col items-center justify-center rounded-xl py-1 text-[11px] font-bold text-[#15803D]"
          >
            <Home className="h-5 w-5" />
            <span className="mt-0.5">Inicio</span>
          </a>

          <button
            type="button"
            onClick={scrollToCatalog}
            className="flex flex-col items-center justify-center rounded-xl py-1 text-[11px] font-bold text-gray-600 hover:text-[#15803D]"
          >
            <LayoutGrid className="h-5 w-5" />
            <span className="mt-0.5">Juguetes</span>
          </button>

          <button
            type="button"
            onClick={() => setGiftModalOpen(true)}
            className="relative flex flex-col items-center justify-center rounded-xl py-1 text-[11px] font-bold text-[#DC2626]"
          >
            <Gift className="h-5 w-5" />
            <span className="mt-0.5">{couponUnlocked ? '15% Activo' : 'Regalo'}</span>
          </button>

          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className="relative flex flex-col items-center justify-center rounded-xl py-1 text-[11px] font-bold text-gray-700"
          >
            <div className="relative">
              <ShoppingBag className="h-5 w-5 text-[#15803D]" />
              {totalBagCount > 0 && (
                <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#DC2626] px-1 text-[10px] font-extrabold text-white">
                  {totalBagCount}
                </span>
              )}
            </div>
            <span className="mt-0.5">Mi Bolsa</span>
          </button>
        </div>
      </nav>

      {/* Modales y Drawers */}
      {mobileCatsOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 backdrop-blur-xs md:hidden"
          onClick={() => setMobileCatsOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Categorías"
            className="w-full rounded-t-3xl bg-white p-5 text-[#111827] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between border-b border-gray-200 pb-3">
              <h3 className="text-sm font-black tracking-wider uppercase">Categorías</h3>
              <button
                type="button"
                onClick={() => setMobileCatsOpen(false)}
                aria-label="Cerrar categorías"
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#111827] text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex flex-col gap-1.5">
              {CATEGORIES.map((cat) => {
                const active = !onlyFavorites && activeCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setOnlyFavorites(false);
                      setActiveCat(cat.id);
                      setMobileCatsOpen(false);
                    }}
                    className={`rounded-xl px-3.5 py-2.5 text-left text-xs font-bold tracking-wider uppercase ${
                      active ? 'bg-[#15803D] text-white' : 'bg-[#F8FAFC] text-[#111827]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <MysteryGiftModal
        open={giftModalOpen}
        unlocked={couponUnlocked}
        onUnlock={() => setCouponUnlocked(true)}
        onClose={() => setGiftModalOpen(false)}
      />

      <ProductModal
        product={quickViewProduct}
        wished={quickViewProduct ? wishlist.includes(quickViewProduct.id) : false}
        onToggleWish={toggleWishlist}
        onAdd={addProductToBag}
        onClose={() => setQuickViewProduct(null)}
      />

      <BagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        items={bag}
        couponApplied={couponUnlocked}
        onApplyCoupon={() => setCouponUnlocked(true)}
        onUpdateQty={updateQty}
        onRemove={removeBagItem}
        onClear={() => setBag([])}
      />
    </div>
  );
}
