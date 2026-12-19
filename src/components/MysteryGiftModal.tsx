import React from 'react';
import { Check, Gift, Sparkles, X } from 'lucide-react';
import { HOLIDAY_COUPON_CODE } from '../data/storeData';

interface MysteryGiftModalProps {
  open: boolean;
  unlocked: boolean;
  onUnlock: () => void;
  onClose: () => void;
}

export const MysteryGiftModal: React.FC<MysteryGiftModalProps> = ({
  open,
  unlocked,
  onUnlock,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Regalo sorpresa de Papá Noel"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-[#FDE047]/45 bg-gradient-to-b from-[#168A42] to-[#126330] p-6 text-center text-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar regalo"
          className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE047]/40 bg-white/15 px-3 py-1 text-[11px] font-bold text-[#FEF08A]">
          <Sparkles className="h-3.5 w-3.5 text-[#FEF08A]" />
          Sorpresa de Papá Noel
        </span>

        {!unlocked ? (
          <>
            <h3 className="mt-3 font-editorial text-3xl text-white">
              ¡Abrí tu Caja Sorpresa!
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#ECFDF5]">
              Tocá el regalo mágico para desbloquear un descuento inmediato en figuras Marvel, K-Pop y juguetes.
            </p>

            <button
              type="button"
              onClick={onUnlock}
              className="gift-wiggle mx-auto my-6 flex h-28 w-28 items-center justify-center rounded-3xl border-2 border-[#FEF08A] bg-gradient-to-br from-[#DC2626] to-[#991B1B] shadow-[0_16px_40px_-8px_rgba(220,38,38,0.8)] transition hover:scale-105 active:scale-95"
              aria-label="Abrir regalo navideño"
            >
              <Gift className="h-14 w-14 text-[#FEF08A]" />
            </button>

            <button
              type="button"
              onClick={onUnlock}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#DC2626] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#B91C1C] active:scale-[0.99]"
            >
              <Sparkles className="h-4 w-4" />
              Abrir mi Regalo Ahora
            </button>
          </>
        ) : (
          <>
            <div className="mx-auto mt-5 flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-[#FEF08A]">
              <Check className="h-9 w-9" />
            </div>
            <h3 className="mt-3 font-editorial text-3xl text-[#FEF08A]">
              ¡Ganaste 15% OFF!
            </h3>
            <p className="mt-1.5 text-xs text-[#ECFDF5]">
              Tu descuento especial de juguetería ya quedó activo automáticamente en tu bolsa:
            </p>

            <div className="my-5 rounded-2xl border border-dashed border-[#FEF08A] bg-black/15 py-3">
              <span className="text-xs text-[#DCFCE7]">CUPÓN APLICADO</span>
              <p className="mt-0.5 text-xl font-extrabold tracking-widest text-[#FEF08A]">
                {HOLIDAY_COUPON_CODE}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] w-full items-center justify-center whitespace-nowrap rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-[#15803D] transition hover:bg-[#F3F4F6]"
            >
              Elegir Juguetes con 15% OFF
            </button>
          </>
        )}
      </div>
    </div>
  );
};
