import { Avatar, Button, Card, Stack, Typography } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import QrCode2RoundedIcon from "@mui/icons-material/QrCode2Rounded";
import { Link } from "react-router";

import { useStoreUrl } from "@hooks/useStoreUrl";
import { notifySuccess } from "@libs/notification";
import { paths } from "@libs/paths";

import type { CompanyResponse } from "@pages/Loja/api/types/CompanyResponse";
import OnlineSalesButton from "@pages/Loja/components/OnlineSalesButton";

interface PainelHeroProps {
  firstName?: string;
  company?: CompanyResponse;
}

export default function PainelHero({ firstName, company }: PainelHeroProps) {
  const theme = useTheme();
  const storeUrl = useStoreUrl();
  const { primary, warning, secondary } = theme.palette;

  async function copyStoreUrl() {
    if (!storeUrl) return;
    await navigator.clipboard.writeText(storeUrl);
    notifySuccess("Link da loja copiado");
  }

  return (
    <Card
      sx={{
        p: { xs: 2.5, sm: 4 },
        background: `radial-gradient(circle at 92% 0%, ${alpha(warning.light, 0.55)}, transparent 45%),
          radial-gradient(circle at 70% 120%, ${alpha(primary.light, 0.3)}, transparent 45%),
          radial-gradient(circle at 0% 100%, ${alpha(secondary.light, 0.18)}, transparent 40%),
          ${theme.palette.background.paper}`,
      }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        alignItems={{ xs: "flex-start", md: "center" }}
        justifyContent="space-between"
        gap={3}
      >
        <Stack
          direction="row"
          alignItems="center"
          gap={2.5}
          sx={{ minWidth: 0, maxWidth: "100%" }}
        >
          <Avatar
            src={company?.urlImage ?? "/rice-and-beans-mark.svg"}
            alt={company?.name}
            sx={{
              width: { xs: 64, sm: 80 },
              height: { xs: 64, sm: 80 },
              flexShrink: 0,
              backgroundColor: "background.paper",
              border: `4px solid ${theme.palette.background.paper}`,
              boxShadow: `0 8px 24px ${alpha(primary.main, 0.2)}`,
            }}
          />
          <Stack gap={0.5} sx={{ minWidth: 0 }}>
            <Typography
              variant="overline"
              sx={{ color: "secondary.dark", lineHeight: 1.5 }}
            >
              {firstName ? `Olá, ${firstName}!` : "Bem-vindo!"}
            </Typography>
            <Typography
              variant="h4"
              component="h1"
              noWrap
              sx={{ fontSize: { xs: 26, sm: 34 } }}
            >
              {company?.name ?? "Sua loja"}
            </Typography>
            {company?.path ? (
              <Typography variant="body2" color="text.secondary" noWrap>
                /{company.path}
              </Typography>
            ) : null}
          </Stack>
        </Stack>

        {storeUrl ? (
          <Stack direction="row" gap={1} flexWrap="wrap" sx={{ flexShrink: 0 }}>
            {company?.deliveryEnabled ? (
              <OnlineSalesButton paused={company.onlineSalesPaused} />
            ) : null}
            <Button
              variant="outlined"
              size="medium"
              startIcon={<QrCode2RoundedIcon />}
              component={Link}
              to={paths.qrCode()}
            >
              QR Code
            </Button>
            <Button
              variant="outlined"
              size="medium"
              startIcon={<ContentCopyRoundedIcon />}
              onClick={copyStoreUrl}
            >
              Copiar link
            </Button>
            <Button
              size="medium"
              startIcon={<OpenInNewRoundedIcon />}
              href={storeUrl}
              target="_blank"
              rel="noreferrer"
            >
              Abrir loja
            </Button>
          </Stack>
        ) : null}
      </Stack>
    </Card>
  );
}
