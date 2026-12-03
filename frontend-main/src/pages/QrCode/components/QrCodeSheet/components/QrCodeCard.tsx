import { Box, Typography } from "@mui/material";
import { QRCodeSVG } from "qrcode.react";

import { brand, brandFonts } from "@libs/brand";
import { formatTableName } from "@utils/index";

interface QrCodeCardProps {
  url: string;
  tableName: string | null;
  storeName: string;
  logoUrl?: string | null;
  scale: number;
}

export default function QrCodeCard({
  url,
  tableName,
  storeName,
  logoUrl,
  scale,
}: QrCodeCardProps) {
  const mm = (value: number) => `${value * scale}mm`;
  const textScale = Math.min(1, scale * 1.45);
  const pt = (value: number) => `${value * textScale}pt`;

  return (
    <Box
      sx={{
        height: "100%",
        minHeight: 0,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        textAlign: "center",
        p: mm(12),
        borderRadius: mm(10),
        border: `${mm(0.5)} solid ${brand.mutedStrong}`,
        color: brand.textPrimary,
        background: `radial-gradient(circle at 100% 0%, ${brand.farofaLight}66, transparent 40%),
          radial-gradient(circle at 0% 100%, ${brand.tomatoLight}33, transparent 40%),
          ${brand.background}`,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: mm(3),
        }}
      >
        <Box
          component="img"
          src={logoUrl || "/rice-and-beans-mark.svg"}
          alt=""
          sx={{
            width: mm(26),
            height: mm(26),
            objectFit: "cover",
            borderRadius: "50%",
            backgroundColor: brand.paper,
            border: `${mm(1.2)} solid ${brand.paper}`,
          }}
        />
        <Typography
          sx={{
            fontFamily: brandFonts.display,
            fontWeight: 800,
            fontSize: pt(30),
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          {storeName}
        </Typography>
        {tableName ? (
          <Typography
            sx={{
              maxWidth: "100%",
              px: mm(8),
              py: mm(2),
              borderRadius: mm(20),
              backgroundColor: brand.tomato,
              color: brand.paper,
              fontFamily: brandFonts.display,
              fontWeight: 800,
              fontSize: pt(24),
              lineHeight: 1.15,
              wordBreak: "break-word",
            }}
          >
            {formatTableName(tableName)}
          </Typography>
        ) : (
          <Typography
            sx={{
              fontWeight: 800,
              fontSize: pt(12),
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: brand.tomato,
            }}
          >
            Cardápio digital
          </Typography>
        )}
      </Box>

      <Box
        sx={{
          p: mm(6),
          borderRadius: mm(8),
          backgroundColor: brand.paper,
          border: `${mm(1.5)} solid ${brand.tomato}`,
          lineHeight: 0,
          "& svg": { width: mm(100), height: mm(100) },
        }}
      >
        <QRCodeSVG
          value={url}
          level="H"
          marginSize={0}
          fgColor={brand.textPrimary}
          bgColor={brand.paper}
          imageSettings={{
            src: "/rice-and-beans-mark.svg",
            height: 22,
            width: 22,
            excavate: true,
          }}
        />
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: mm(2),
        }}
      >
        <Typography
          sx={{
            fontFamily: brandFonts.display,
            fontWeight: 800,
            fontSize: pt(18),
            lineHeight: 1.2,
          }}
        >
          Aponte a câmera do celular
        </Typography>
        <Typography
          sx={{
            fontSize: pt(12),
            color: brand.textSecondary,
            maxWidth: mm(140),
          }}
        >
          Veja o cardápio, faça seu pedido e acompanhe a comanda direto pelo
          celular
        </Typography>
      </Box>
    </Box>
  );
}
