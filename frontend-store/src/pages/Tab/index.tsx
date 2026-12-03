import { useParams } from "react-router";
import { BellRing, ReceiptText } from "lucide-react";

import { useGoTo } from "@hooks/useGoTo";
import { useCustomerSession } from "@hooks/useCustomerSession";
import { confirmAction } from "@libs/alert";

import PageHeader from "@components/PageHeader";
import PageTitle from "@components/PageTitle";
import EmptyState from "@components/EmptyState";
import SecondaryButton from "@components/SecondaryButton";
import { formatToCurrency } from "@utils/currency";
import { formatToTime } from "@utils/date";
import { formatTableName } from "@utils/table";

import { useCurrentTab } from "./queries/useCurrentTab";
import { useCancelOrder } from "./mutations/useCancelOrder";

import OrderCard from "./components/OrderCard";

export default function Tab() {
  const { companyPath = "" } = useParams<{ companyPath: string }>();

  const { goToStore } = useGoTo();
  const { customer } = useCustomerSession();
  const customerId = customer?.id;

  const { data, isLoading, isFetching } = useCurrentTab(customerId);
  const cancelOrder = useCancelOrder();

  const tab = data?.tab ?? null;

  function handleCancel(orderId: string) {
    if (!customerId) return;

    confirmAction({
      title: "Cancelar pedido?",
      text: "O pedido ainda não começou a ser preparado e será cancelado",
      confirmButtonText: "Cancelar pedido",
      onConfirm: async () =>
        await cancelOrder.mutateAsync({ customerId, orderId }),
    });
  }

  return (
    <div className="bg-background flex h-full w-full flex-col">
      <PageHeader onBack={() => goToStore(companyPath)} isFetching={isFetching}>
        <PageTitle>Comanda</PageTitle>
      </PageHeader>

      <div className="scrollbar-hide flex-1 overflow-y-auto">
        {isLoading || !customerId ? (
          <div className="flex flex-col gap-3 p-4">
            <div className="bg-muted-strong h-32 animate-pulse rounded-3xl" />
            <div className="rounded-card bg-muted-strong h-44 animate-pulse" />
          </div>
        ) : !tab ? (
          <EmptyState
            icon={<ReceiptText className="size-8" />}
            title="Nenhum pedido ainda"
            description="Quando você enviar um pedido pelo carrinho, ele aparece aqui para você acompanhar"
            action={
              <SecondaryButton onClick={() => goToStore(companyPath)}>
                Ver cardápio
              </SecondaryButton>
            }
          />
        ) : (
          <div className="flex flex-col gap-4 p-4">
            <section className="bg-tab-ticket relative overflow-hidden rounded-3xl p-5 text-white shadow-[0_12px_32px_rgba(169,50,18,0.3)]">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col">
                  <span className="text-xs font-semibold tracking-[0.14em] text-white/75 uppercase">
                    Comanda
                  </span>
                  <span className="font-display text-5xl leading-none font-extrabold tracking-tight tabular-nums">
                    #{tab.number}
                  </span>
                  {tab.tableName && (
                    <span className="mt-2 text-sm font-semibold text-white/90">
                      {formatTableName(tab.tableName)}
                    </span>
                  )}
                </div>
                <span className="flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-1 text-xs font-semibold backdrop-blur-sm">
                  <span className="bg-accent-light size-1.5 rounded-full" />
                  Aberta
                </span>
              </div>

              <div className="mt-5 flex items-end justify-between gap-3 border-t border-dashed border-white/30 pt-4">
                <div className="flex min-w-0 flex-col text-sm">
                  <span className="truncate font-semibold">
                    {customer?.name}
                  </span>
                  <span className="text-xs text-white/75">
                    Aberta às {formatToTime(tab.openedAt)}
                  </span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-xs text-white/75">Total</span>
                  <span className="font-display text-2xl font-extrabold tabular-nums">
                    R$ {formatToCurrency(tab.total)}
                  </span>
                </div>
              </div>
            </section>

            <ul className="flex flex-col gap-3">
              {tab.orders
                .map((order, index) => ({ order, number: index + 1 }))
                .reverse()
                .map(({ order, number }) => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    index={number}
                    isCanceling={
                      cancelOrder.isPending &&
                      cancelOrder.variables?.orderId === order.id
                    }
                    onCancel={() => handleCancel(order.id)}
                  />
                ))}
            </ul>

            <p className="bg-paper text-text-secondary ring-divider flex items-center justify-center gap-2 rounded-2xl p-3 text-center text-xs font-medium ring-1">
              <BellRing className="text-accent-dark size-4 shrink-0" />
              Para fechar a comanda, chame um atendente
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
