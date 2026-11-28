import { useState } from "react";

import type { GetStoreProductResponse } from "../api/types/GetStoreProductResponse";

export function useAddToCartDrawer() {
  const [isOpen, setOpen] = useState(false);
  const [product, setProduct] = useState<GetStoreProductResponse | null>(null);
  const [formKey, setFormKey] = useState(0);

  function open(productToAdd: GetStoreProductResponse) {
    setProduct(productToAdd);
    setFormKey((key) => key + 1);
    setOpen(true);
  }

  return { isOpen, setOpen, product, formKey, open };
}
