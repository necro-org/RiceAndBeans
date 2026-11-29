import { Box } from "@mui/material";

import { brand } from "@libs/brand";
import type { PrintLayout } from "@pages/QrCode/types/PrintLayout";

import QrCodeCard from "./components/QrCodeCard";

interface QrCodeSheetProps {
  layout: PrintLayout;
  storeUrl: string;
  storeName: string;
  logoUrl?: string | null;
}

const sheetPaddingInMm = 10;
const gapInMm = 6;

export default function QrCodeSheet({
  layout,
  storeUrl,
  storeName,
  logoUrl,
}: QrCodeSheetProps) {
  const isQuad = layout === "quad";
  const cards = isQuad ? 4 : 1;

  return (
    <Box
      sx={{
        width: "210mm",
        height: "297mm",
        boxSizing: "border-box",
        p: `${sheetPaddingInMm}mm`,
        display: "grid",
        gap: `${gapInMm}mm`,
        gridTemplateColumns: isQuad ? "1fr 1fr" : "1fr",
        gridTemplateRows: isQuad ? "1fr 1fr" : "1fr",
        backgroundColor: brand.paper,
      }}
    >
      {Array.from({ length: cards }, (_, index) => (
        <QrCodeCard
          key={index}
          storeUrl={storeUrl}
          storeName={storeName}
          logoUrl={logoUrl}
          scale={isQuad ? 0.48 : 1}
        />
      ))}
    </Box>
  );
}
