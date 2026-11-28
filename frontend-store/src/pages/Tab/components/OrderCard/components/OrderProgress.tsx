import clsx from "clsx";

import type { OrderStatus } from "@pages/Tab/api/types/OrderStatus";

interface OrderProgressProps {
  status: Exclude<OrderStatus, "Canceled">;
}

const steps: { status: OrderProgressProps["status"]; label: string }[] = [
  { status: "Pending", label: "Recebido" },
  { status: "InPreparation", label: "Em preparo" },
  { status: "Delivered", label: "Entregue" },
];

export default function OrderProgress({ status }: OrderProgressProps) {
  const currentStep = steps.findIndex((step) => step.status === status);

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex gap-1.5">
        {steps.map((step, index) => (
          <span
            key={step.status}
            className={clsx(
              "h-1.5 flex-1 rounded-full transition-colors",
              index > currentStep && "bg-muted-strong",
              index <= currentStep &&
                (status === "Delivered" ? "bg-secondary" : "bg-primary"),
              index === currentStep &&
                status === "InPreparation" &&
                "animate-pulse",
            )}
          />
        ))}
      </div>
      <div className="flex">
        {steps.map((step, index) => (
          <span
            key={step.status}
            className={clsx(
              "flex-1 text-[11px] font-semibold",
              index === 1 && "text-center",
              index === 2 && "text-right",
              index <= currentStep ? "text-text-primary" : "text-text-disabled",
            )}
          >
            {step.label}
          </span>
        ))}
      </div>
    </div>
  );
}
