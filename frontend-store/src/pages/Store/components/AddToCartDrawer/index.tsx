import { useCustomerSession } from "@hooks/useCustomerSession";
import { fireToast } from "@libs/alert";

import Drawer from "@components/Drawer";

import type { GetStoreProductResponse } from "@pages/Store/api/types/GetStoreProductResponse";

import AddToCartForm from "./components/AddToCartForm";

interface AddToCartDrawerProps {
  isOpen: boolean;
  product: GetStoreProductResponse | null;
  formKey: number;
  onChange: (isOpen: boolean) => void;
}

export default function AddToCartDrawer({
  isOpen,
  product,
  formKey,
  onChange,
}: AddToCartDrawerProps) {
  const { customer } = useCustomerSession();

  function handleAdded() {
    onChange(false);
    fireToast("Adicionado ao carrinho");
  }

  return (
    <Drawer isOpen={isOpen} onChange={onChange}>
      {product && customer && (
        <AddToCartForm
          key={formKey}
          product={product}
          customerId={customer.id}
          onAdded={handleAdded}
        />
      )}
    </Drawer>
  );
}
