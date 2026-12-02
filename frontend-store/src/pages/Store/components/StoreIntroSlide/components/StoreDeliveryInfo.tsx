import { useState } from "react";
import { ChevronDown, Clock, Timer, Wallet } from "lucide-react";

import type { PaymentMethod } from "../../../api/types/PaymentMethod";
import type { StoreOpeningHourResponse } from "../../../api/types/StoreOpeningHourResponse";
import { formatOpeningHoursOfDay } from "../../../utils/formatOpeningHoursOfDay";
import { paymentMethodLabels } from "../../../utils/paymentMethodLabels";
import { weekDays } from "../../../utils/weekDays";

interface StoreDeliveryInfoProps {
  deliveryEstimate?: string | null;
  acceptedPaymentMethods: PaymentMethod[];
  openingHours: StoreOpeningHourResponse[];
}

export default function StoreDeliveryInfo({
  deliveryEstimate,
  acceptedPaymentMethods,
  openingHours,
}: StoreDeliveryInfoProps) {
  const [isWeekOpen, setWeekOpen] = useState(false);

  const today = weekDays[new Date().getDay()];

  return (
    <div className="bg-paper/80 ring-divider flex w-full max-w-sm flex-col gap-3 rounded-3xl p-4 text-left text-sm ring-1 backdrop-blur-md">
      {deliveryEstimate && (
        <div className="flex items-center gap-3">
          <Timer className="text-primary size-5 shrink-0" />
          <span className="text-text-primary">
            Entrega ou retirada em <strong>{deliveryEstimate}</strong>
          </span>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={() => setWeekOpen((open) => !open)}
          className="flex items-center gap-3 text-left"
        >
          <Clock className="text-primary size-5 shrink-0" />
          <span className="text-text-primary flex-1">
            Hoje:{" "}
            <strong>
              {formatOpeningHoursOfDay(openingHours, today.value)}
            </strong>
          </span>
          <ChevronDown
            className={`text-text-secondary size-4 transition ${isWeekOpen ? "rotate-180" : ""}`}
          />
        </button>

        {isWeekOpen && (
          <ul className="flex flex-col gap-1 pl-8">
            {weekDays.map((day) => (
              <li
                key={day.value}
                className={`flex justify-between gap-4 text-xs ${
                  day.value === today.value
                    ? "text-text-primary font-bold"
                    : "text-text-secondary"
                }`}
              >
                <span>{day.label}</span>
                <span className="tabular-nums">
                  {formatOpeningHoursOfDay(openingHours, day.value)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {acceptedPaymentMethods.length > 0 && (
        <div className="flex items-start gap-3">
          <Wallet className="text-primary mt-0.5 size-5 shrink-0" />
          <div className="flex flex-wrap gap-1.5">
            {acceptedPaymentMethods.map((method) => (
              <span
                key={method}
                className="bg-muted text-text-primary rounded-full px-2.5 py-1 text-xs font-semibold"
              >
                {paymentMethodLabels[method]}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
