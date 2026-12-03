import { ArrowDown, Store } from "lucide-react";

import { primaryButtonClassName } from "@libs/styles";

import type { PaymentMethod } from "../../api/types/PaymentMethod";
import type { StoreOpeningHourResponse } from "../../api/types/StoreOpeningHourResponse";

import StoreDeliveryInfo from "./components/StoreDeliveryInfo";
import StoreStatusBadge from "./components/StoreStatusBadge";
import StoreTableBadge from "./components/StoreTableBadge";

interface StoreIntroSlideProps {
  name: string;
  description?: string | null;
  urlImage?: string | null;
  productsCount: number;
  isOpen: boolean;
  deliveryEnabled: boolean;
  deliveryEstimate?: string | null;
  acceptedPaymentMethods: PaymentMethod[];
  openingHours: StoreOpeningHourResponse[];
  tableName?: string | null;
  onClickStart: () => void;
}

export default function StoreIntroSlide({
  name,
  description,
  urlImage,
  productsCount,
  isOpen,
  deliveryEnabled,
  deliveryEstimate,
  acceptedPaymentMethods,
  openingHours,
  tableName,
  onClickStart,
}: StoreIntroSlideProps) {
  const showDeliveryInfo = deliveryEnabled && !tableName;

  return (
    <section className="bg-brand-glow relative flex h-full w-full snap-start snap-always flex-col items-center justify-center gap-8 overflow-hidden px-8 text-center">
      <div className="flex flex-col items-center gap-5">
        {urlImage ? (
          <img
            src={urlImage}
            alt={name}
            loading="lazy"
            className="bg-paper ring-paper size-28 rounded-full object-cover shadow-[0_12px_32px_rgba(74,44,29,0.18)] ring-4"
          />
        ) : (
          <div className="bg-paper ring-paper text-primary flex size-28 items-center justify-center rounded-full shadow-[0_12px_32px_rgba(74,44,29,0.18)] ring-4">
            <Store className="size-11" />
          </div>
        )}

        <div className="flex flex-col items-center gap-2">
          <h1
            title={name}
            className="font-display text-text-primary line-clamp-2 text-3xl leading-tight font-extrabold tracking-tight"
          >
            {name}
          </h1>
          {description && (
            <p className="text-text-secondary line-clamp-4 text-sm leading-relaxed">
              {description}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {tableName && <StoreTableBadge tableName={tableName} />}
          {showDeliveryInfo && <StoreStatusBadge isOpen={isOpen} />}
          {productsCount > 0 && (
            <span className="bg-paper/80 text-text-primary ring-divider flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold ring-1">
              <span className="bg-secondary size-2 rounded-full" />
              {productsCount} {productsCount === 1 ? "produto" : "produtos"} no
              cardápio
            </span>
          )}
        </div>

        {showDeliveryInfo && (
          <StoreDeliveryInfo
            deliveryEstimate={deliveryEstimate}
            acceptedPaymentMethods={acceptedPaymentMethods}
            openingHours={openingHours}
          />
        )}
      </div>

      {productsCount > 0 && (
        <button
          type="button"
          onClick={onClickStart}
          className={`${primaryButtonClassName} flex items-center gap-2 px-7 text-base`}
        >
          Ver cardápio
          <ArrowDown className="size-5" />
        </button>
      )}
    </section>
  );
}
