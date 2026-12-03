import { useParams } from "react-router";
import { Send, ShoppingBag } from "lucide-react";

import { useGoTo } from "@hooks/useGoTo";
import { useCustomerSession } from "@hooks/useCustomerSession";

import { primaryButtonClassName } from "@libs/styles";
import PageHeader from "@components/PageHeader";
import PageTitle from "@components/PageTitle";
import SecondaryButton from "@components/SecondaryButton";
import EmptyState from "@components/EmptyState";
import { formatToCurrency } from "@utils/currency";

import { useCart } from "./queries/useCart";
import { useUpdateCartItem } from "./mutations/useUpdateCartItem";
import { useRemoveCartItem } from "./mutations/useRemoveCartItem";
import { useSendCart } from "./mutations/useSendCart";
import { useStoreData } from "@pages/Store/queries/useStoreData";
import { canPlaceOrder } from "@pages/Store/utils/canPlaceOrder";
import { useTableSession } from "@hooks/useTableSession";

import CartItemRow from "./components/CartItemRow";

export default function Cart() {
  const { companyPath = "" } = useParams<{ companyPath: string }>();

  const { goToStore, goToTab } = useGoTo();
  const { customer } = useCustomerSession();
  const customerId = customer?.id;

  const { data, isLoading, isFetching } = useCart(customerId);

  const updateCartItem = useUpdateCartItem();
  const removeCartItem = useRemoveCartItem();
  const sendCart = useSendCart();

  const { tableId } = useTableSession();
  const { data: store } = useStoreData(companyPath);
  const isStoreOpen = canPlaceOrder(store);

  const items = data?.items ?? [];
  const itemsCount = items.reduce((total, item) => total + item.quantity, 0);
  const isMutating = updateCartItem.isPending || removeCartItem.isPending;

  async function handleSend() {
    if (!customerId) return;
    await sendCart.mutateAsync({ customerId, tableId });
    goToTab(companyPath);
  }

  return (
    <div className="bg-background flex h-full w-full flex-col">
      <PageHeader onBack={() => goToStore(companyPath)} isFetching={isFetching}>
        <PageTitle>Carrinho</PageTitle>
      </PageHeader>

      <div className="scrollbar-hide flex-1 overflow-y-auto">
        {isLoading || !customerId ? (
          <div className="flex flex-col gap-3 p-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="rounded-card bg-muted-strong h-26 animate-pulse"
              />
            ))}
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag className="size-8" />}
            title="Seu carrinho está vazio"
            description="Adicione produtos do cardápio e envie seu pedido quando estiver pronto"
            action={
              <SecondaryButton onClick={() => goToStore(companyPath)}>
                Ver cardápio
              </SecondaryButton>
            }
          />
        ) : (
          <ul className="flex flex-col gap-3 p-4">
            {items.map((item) => (
              <CartItemRow
                key={item.id}
                item={item}
                disabled={isMutating || sendCart.isPending}
                onChangeQuantity={async (quantity) =>
                  await updateCartItem.mutateAsync({
                    customerId: customerId,
                    cartItemId: item.id,
                    quantity,
                    note: item.note,
                  })
                }
                onRemove={async () =>
                  await removeCartItem.mutateAsync({
                    customerId: customerId,
                    cartItemId: item.id,
                  })
                }
              />
            ))}
          </ul>
        )}
      </div>

      {items.length > 0 && (
        <footer className="border-divider bg-paper flex flex-col gap-3 rounded-t-3xl border-t p-4 shadow-[0_-8px_24px_rgba(74,44,29,0.06)]">
          <div className="flex items-baseline justify-between">
            <span className="text-text-secondary text-sm font-medium">
              Total ({itemsCount} {itemsCount === 1 ? "item" : "itens"})
            </span>
            <span className="font-display text-text-primary text-2xl font-extrabold tabular-nums">
              R$ {formatToCurrency(data?.total ?? 0)}
            </span>
          </div>
          <button
            type="button"
            disabled={
              !isStoreOpen || isMutating || isFetching || sendCart.isPending
            }
            onClick={handleSend}
            className={`${primaryButtonClassName} flex items-center justify-center gap-2 text-base`}
          >
            <Send className="size-5" />
            {!isStoreOpen
              ? "Loja fechada no momento"
              : sendCart.isPending
                ? "Enviando..."
                : "Enviar pedido para a cozinha"}
          </button>
        </footer>
      )}
    </div>
  );
}
