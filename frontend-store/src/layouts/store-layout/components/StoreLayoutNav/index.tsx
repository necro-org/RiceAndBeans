import { useLocation } from "react-router";
import { House, ReceiptText, ShoppingBag, User } from "lucide-react";

import { paths } from "@libs/paths";
import { useGoTo } from "@hooks/useGoTo";
import { useCustomerSession } from "@hooks/useCustomerSession";

import { useCart } from "@pages/Cart/queries/useCart";

import StoreLayoutNavButton from "./components/StoreLayoutNavButton";

interface StoreLayoutNavProps {
  companyPath: string;
}

export default function StoreLayoutNav({ companyPath }: StoreLayoutNavProps) {
  const { pathname } = useLocation();

  const { goToStore, goToCart, goToTab, goToProfile } = useGoTo();
  const { customer } = useCustomerSession();

  const { data: cart } = useCart(customer?.id);

  const cartQuantity =
    cart?.items.reduce((total, item) => total + item.quantity, 0) ?? 0;

  const isCart = pathname === paths.cart(companyPath);
  const isTab = pathname === paths.tab(companyPath);
  const isProfile = pathname === paths.profile(companyPath);
  const isStore = !isCart && !isTab && !isProfile;

  return (
    <nav className="border-divider bg-paper flex justify-around border-t px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
      <StoreLayoutNavButton
        icon={<House className="size-5" />}
        label="Início"
        selected={isStore}
        onClick={() => goToStore(companyPath)}
      />
      <StoreLayoutNavButton
        icon={<ShoppingBag className="size-5" />}
        label="Carrinho"
        selected={isCart}
        badge={cartQuantity}
        onClick={() => goToCart(companyPath)}
      />
      <StoreLayoutNavButton
        icon={<ReceiptText className="size-5" />}
        label="Comanda"
        selected={isTab}
        onClick={() => goToTab(companyPath)}
      />
      <StoreLayoutNavButton
        icon={<User className="size-5" />}
        label="Perfil"
        selected={isProfile}
        onClick={() => goToProfile(companyPath)}
      />
    </nav>
  );
}
