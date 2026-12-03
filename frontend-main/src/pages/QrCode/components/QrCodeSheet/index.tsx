import { Box } from "@mui/material";

import { brand } from "@libs/brand";
import type { PrintLayout } from "@pages/QrCode/types/PrintLayout";
import type { QrCodeTarget } from "@pages/QrCode/types/QrCodeTarget";

import QrCodeCard from "./components/QrCodeCard";

interface QrCodeSheetProps {
  layout: PrintLayout;
  targets: QrCodeTarget[];
  storeName: string;
  logoUrl?: string | null;
}

const sheetPaddingInMm = 10;
const gapInMm = 6;

export default function QrCodeSheet({
  layout,
  targets,
  storeName,
  logoUrl,
}: QrCodeSheetProps) {
  const isQuad = layout === "quad";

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
        overflow: "hidden",
      }}
    >
      {targets.map((target) => (
        <QrCodeCard
          key={target.id}
          url={target.url}
          tableName={target.tableName}
          storeName={storeName}
          logoUrl={logoUrl}
          scale={isQuad ? 0.48 : 1}
        />
      ))}
    </Box>
  );
}
