import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronDown,
  Clock,
  ExternalLink,
  Gift,
  Info,
  Share2,
  Snowflake,
  X,
} from 'lucide-react';

const DIAS_HORARIO = [
  'Domingo',
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
];

type SeccionAcordeon = 'horario' | 'descripcion' | 'redes' | null;

export function HeroPerfilMovil({
  magicOn,
  onToggleMagic,
}: {
  magicOn: boolean;
  onToggleMagic: () => void;
}) {
  const [verMasAbierto, setVerMasAbierto] = useState(false);
  const [seccionAbierta, setSeccionAbierta] = useState<SeccionAcordeon>('redes');
  const [copiado, setCopiado] = useState(false);
  const base = import.meta.env.BASE_URL;

  const toggleSeccion = (sec: Exclude<SeccionAcordeon, null>) => {
    setSeccionAbierta((actual) => (actual === sec ? null : sec));
  };

  const compartir = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'TIENDA Juguetes',
          text: 'Catálogo Navidad de juguetes con envío express y papel regalo gratis.',
          url,
        });
        return;
      } catch {
        // Cancelado; pasamos a copiar.
      }
    }
    if (typeof navigator !== 'undefined' && navigator.clipboard && url) {
      try {
        await navigator.clipboard.writeText(url);
        setCopiado(true);
        setTimeout(() => setCopiado(false), 2000);
      } catch {
        // Sin permisos.
      }
    }
  };

  return (
    <section className="bg-[#F8FAFC] text-[#111827] md:hidden">
      {/* BANNER SUPERIOR (proporción completa) */}
      <div className="relative w-full overflow-hidden bg-[#15803D]">
        <img
          src={`${base}images/hero-toys.jpg`}
          alt="TIENDA Juguetes Navidad"
          className="block h-auto w-full"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/35" />

        {/* Botones flotantes arriba a la derecha (Compartir + Nieve) */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
          <button
            type="button"
            onClick={compartir}
            aria-label="Compartir catálogo"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#111827] shadow-md backdrop-blur-xs transition hover:scale-105"
          >
            <Share2 className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onToggleMagic}
            aria-label={magicOn ? 'Desactivar nieve' : 'Activar nieve'}
            className={`flex h-9 w-9 items-center justify-center rounded-full shadow-md backdrop-blur-xs transition hover:scale-105 ${
              magicOn
                ? 'bg-[#15803D] text-[#FEF08A]'
                : 'bg-white/95 text-[#111827]'
            }`}
          >
            <Snowflake className="h-4 w-4" />
          </button>
        </div>

        {copiado && (
          <div className="absolute top-3 left-3 z-10 rounded-full bg-[#15803D] px-3 py-1 text-[11px] font-bold text-white shadow">
            Link copiado
          </div>
        )}
      </div>

      {/* TARJETA DE PERFIL SUPERPUESTA */}
      <div className="relative -mt-5 rounded-t-3xl border-t border-gray-200 bg-white px-4 pb-5">
        <button
          type="button"
          onClick={() => {
            setSeccionAbierta('redes');
            setVerMasAbierto(true);
          }}
          className="absolute top-3 right-4 rounded-xl bg-[#15803D] px-3.5 py-1.5 text-xs font-bold text-white shadow transition active:scale-95"
        >
          Ver Más
        </button>

        {/* Logo circular centrado justo en el punto medio de la línea de corte */}
        <div className="pointer-events-none -mt-12 mb-3 flex justify-center">
          <div className="pointer-events-auto flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#15803D] bg-gradient-to-br from-[#DC2626] to-[#B91C1C] shadow-xl ring-4 ring-white">
            <Gift className="h-10 w-10 text-[#FEF08A]" />
          </div>
        </div>

        <div className="space-y-1 text-center">
          <h1 className="text-2xl font-black tracking-tight text-[#111827] uppercase">
            TIENDA Juguetes
          </h1>

          <p className="text-xs text-gray-500">
            Showroom Centro · Envíos a todo el país
          </p>

          <p className="text-xs text-gray-700">
            <span className="font-bold text-[#15803D]">Abierto</span>
            <span className="mx-1.5 text-gray-400">·</span>
            <span>9:00 AM - 8:00 PM</span>
          </p>

          <p className="mx-auto max-w-xs pt-1 text-xs leading-relaxed text-gray-500">
            3 y 6 cuotas sin interés · Papel de regalo navideño gratis
          </p>
        </div>
      </div>

      {/* MODAL "MÁS SOBRE TIENDA JUGUETES" CON ACORDEONES */}
      {verMasAbierto &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
            onClick={() => setVerMasAbierto(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Más sobre TIENDA Juguetes"
              className="max-h-[85dvh] w-full max-w-sm overflow-y-auto rounded-3xl bg-white p-5 text-[#111827] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-base font-extrabold text-[#111827]">
                  Más sobre TIENDA Juguetes
                </h2>
                <button
                  type="button"
                  onClick={() => setVerMasAbierto(false)}
                  aria-label="Cerrar información"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mb-3 rounded-xl bg-[#F1F5F9] px-3.5 py-2.5 text-xs text-gray-700">
                <span className="font-bold text-[#111827]">TIENDA Juguetes</span> está{' '}
                <span className="font-bold text-[#15803D]">Abierto</span> · 9:00 AM - 8:00 PM
              </div>

              {/* Acordeón 1: Horario */}
              <div className="border-b border-gray-200">
                <button
                  type="button"
                  onClick={() => toggleSeccion('horario')}
                  className="flex w-full items-center justify-between py-3.5 text-left text-sm font-bold text-[#111827]"
                >
                  <span className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-[#15803D]" />
                    Horario
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-gray-500 transition-transform ${
                      seccionAbierta === 'horario' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {seccionAbierta === 'horario' && (
                  <div className="mb-3 divide-y divide-gray-100 rounded-xl border border-gray-200 bg-[#F8FAFC] px-3">
                    {DIAS_HORARIO.map((dia) => (
                      <div key={dia} className="flex items-center justify-between py-2 text-xs">
                        <span className="font-medium text-[#111827]">{dia}</span>
                        <span className="rounded-md bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#15803D] uppercase">
                          Abierto
                        </span>
                        <span className="text-gray-500">9:00 AM - 8:00 PM</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Acordeón 2: Descripción */}
              <div className="border-b border-gray-200">
                <button
                  type="button"
                  onClick={() => toggleSeccion('descripcion')}
                  className="flex w-full items-center justify-between py-3.5 text-left text-sm font-bold text-[#111827]"
                >
                  <span className="flex items-center gap-2.5">
                    <Info className="h-4 w-4 text-[#15803D]" />
                    Descripción
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-gray-500 transition-transform ${
                      seccionAbierta === 'descripcion' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {seccionAbierta === 'descripcion' && (
                  <div className="mb-3 space-y-1.5 rounded-xl border border-gray-200 bg-[#F8FAFC] p-3 text-xs leading-relaxed text-gray-600">
                    <p>
                      Juguetería online con envío express a todo el país, 3 y 6 cuotas sin interés
                      y envoltorio navideño sin cargo.
                    </p>
                  </div>
                )}
              </div>

              {/* Acordeón 3: Redes sociales */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleSeccion('redes')}
                  className="flex w-full items-center justify-between py-3.5 text-left text-sm font-bold text-[#111827]"
                >
                  <span className="flex items-center gap-2.5">
                    <Share2 className="h-4 w-4 text-[#15803D]" />
                    Redes sociales
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-gray-500 transition-transform ${
                      seccionAbierta === 'redes' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {seccionAbierta === 'redes' && (
                  <div className="divide-y divide-gray-100 rounded-xl border border-gray-200 bg-[#F8FAFC]">
                    <a
                      href="https://www.instagram.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-3.5 py-3 text-xs font-semibold text-[#111827] hover:text-[#15803D]"
                    >
                      <span>Instagram</span>
                      <ExternalLink className="h-3.5 w-3.5 text-gray-400" />
                    </a>
                    <a
                      href="https://www.tiktok.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-3.5 py-3 text-xs font-semibold text-[#111827] hover:text-[#15803D]"
                    >
                      <span>TikTok</span>
                      <ExternalLink className="h-3.5 w-3.5 text-gray-400" />
                    </a>
                    <a
                      href="https://wa.me/5491156199449"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-3.5 py-3 text-xs font-semibold text-[#111827] hover:text-[#15803D]"
                    >
                      <span>WhatsApp</span>
                      <ExternalLink className="h-3.5 w-3.5 text-gray-400" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
