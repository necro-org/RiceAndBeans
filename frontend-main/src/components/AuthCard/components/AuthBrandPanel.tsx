import { Box, Stack, Typography } from "@mui/material";
import QrCode2RoundedIcon from "@mui/icons-material/QrCode2Rounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import RestaurantMenuRoundedIcon from "@mui/icons-material/RestaurantMenuRounded";

import BrandLogo from "@components/BrandLogo";

import AuthHighlight from "./AuthHighlight";

export default function AuthBrandPanel() {
  return (
    <Stack
      justifyContent="space-between"
      gap={6}
      sx={{
        display: { xs: "none", md: "flex" },
        flex: 1,
        maxWidth: 520,
        p: 6,
      }}
    >
      <BrandLogo />

      <Stack gap={4}>
        <Stack gap={1.5}>
          <Typography
            variant="overline"
            sx={{ color: "secondary.dark", lineHeight: 1.5 }}
          >
            Painel da loja
          </Typography>
          <Typography variant="h3" component="p" sx={{ lineHeight: 1.05 }}>
            Seu cardápio digital,{" "}
            <Box component="span" sx={{ color: "primary.main" }}>
              com o tempero da sua cozinha
            </Box>
          </Typography>
        </Stack>

        <Stack gap={2.5}>
          <AuthHighlight
            color="primary"
            icon={<RestaurantMenuRoundedIcon />}
            title="Monte o cardápio"
            description="Categorias, fotos e preços organizados do seu jeito"
          />
          <AuthHighlight
            color="secondary"
            icon={<QrCode2RoundedIcon />}
            title="Clientes pedem pelo celular"
            description="Direto da mesa, sem fila e sem papel"
          />
          <AuthHighlight
            color="warning"
            icon={<ReceiptLongRoundedIcon />}
            title="Comanda sempre em dia"
            description="Cada pedido chega na hora e fica registrado"
          />
        </Stack>
      </Stack>

      <Typography variant="caption" color="text.secondary">
        Rice&amp;Beans · Cardápio digital
      </Typography>
    </Stack>
  );
}
