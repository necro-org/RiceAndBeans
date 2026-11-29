import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  GlobalStyles,
  Grid,
  Portal,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import PrintRoundedIcon from "@mui/icons-material/PrintRounded";

import PageContainer from "@components/PageContainer";
import SectionCard from "@components/SectionCard";
import { useStoreUrl } from "@hooks/useStoreUrl";
import { brandShadows } from "@libs/brand";
import { notifySuccess } from "@libs/notification";
import { useCompany } from "@pages/Loja/queries/useCompany";

import type { PrintLayout } from "./types/PrintLayout";
import QrCodeSheet from "./components/QrCodeSheet";

const printRootClassName = "qr-code-print-root";

const printStyles = (
  <GlobalStyles
    styles={{
      [`.${printRootClassName}`]: { display: "none" },
      "@media print": {
        "@page": { size: "A4", margin: 0 },
        "html, body": { margin: 0, padding: 0, background: "#FFFFFF" },
        [`body > *:not(.${printRootClassName})`]: {
          display: "none !important",
        },
        [`.${printRootClassName}`]: { display: "block" },
        "*": {
          printColorAdjust: "exact",
          WebkitPrintColorAdjust: "exact",
        },
      },
    }}
  />
);

const layoutOptions: { value: PrintLayout; label: string; hint: string }[] = [
  {
    value: "single",
    label: "1 por folha",
    hint: "Para cartaz no balcão ou na entrada",
  },
  {
    value: "quad",
    label: "4 por folha",
    hint: "Recorte e coloque um em cada mesa",
  },
];

export default function QrCode() {
  const pageTitle = "QR Code";

  const storeUrl = useStoreUrl();
  const { data: company } = useCompany();
  const [layout, setLayout] = useState<PrintLayout>("quad");

  const selectedLayout = layoutOptions.find(
    (option) => option.value === layout,
  );

  async function copyStoreUrl() {
    if (!storeUrl) return;
    await navigator.clipboard.writeText(storeUrl);
    notifySuccess("Link da loja copiado");
  }

  const sheet = storeUrl ? (
    <QrCodeSheet
      layout={layout}
      storeUrl={storeUrl}
      storeName={company?.name ?? ""}
      logoUrl={company?.urlImage}
    />
  ) : null;

  return (
    <PageContainer
      title={pageTitle}
      breadcrumbs={[{ title: pageTitle }]}
      actions={
        <Button
          size="medium"
          startIcon={<PrintRoundedIcon />}
          onClick={() => window.print()}
          disabled={!storeUrl}
        >
          Imprimir
        </Button>
      }
    >
      {printStyles}

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 5, lg: 4 }}>
          <SectionCard
            title="Para as mesas"
            subtitle="O cliente aponta a câmera e cai direto no seu cardápio"
          >
            <Stack gap={3}>
              <Stack gap={1}>
                <Typography variant="subtitle2">
                  Formato da impressão
                </Typography>
                <ToggleButtonGroup
                  exclusive
                  fullWidth
                  size="small"
                  color="primary"
                  value={layout}
                  onChange={(_event, value: PrintLayout | null) => {
                    if (value) setLayout(value);
                  }}
                >
                  {layoutOptions.map((option) => (
                    <ToggleButton
                      key={option.value}
                      value={option.value}
                      sx={{ textTransform: "none", fontWeight: 700 }}
                    >
                      {option.label}
                    </ToggleButton>
                  ))}
                </ToggleButtonGroup>
                <Typography variant="caption" color="text.secondary">
                  {selectedLayout?.hint} · folha A4
                </Typography>
              </Stack>

              <Stack gap={1}>
                <Typography variant="subtitle2">Link do cardápio</Typography>
                {storeUrl ? (
                  <Stack direction="row" alignItems="center" gap={1}>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ flex: 1, minWidth: 0, wordBreak: "break-all" }}
                    >
                      {storeUrl}
                    </Typography>
                    <Button
                      variant="outlined"
                      startIcon={<ContentCopyRoundedIcon />}
                      onClick={copyStoreUrl}
                      sx={{ flexShrink: 0 }}
                    >
                      Copiar
                    </Button>
                  </Stack>
                ) : (
                  <Alert severity="warning" variant="outlined">
                    O endereço da loja virtual não está configurado. Defina a
                    variável VITE_URL_STORE para gerar o QR Code.
                  </Alert>
                )}
              </Stack>

              <Alert severity="info" variant="outlined">
                Se mudar o caminho da loja em Configurações › Loja, imprima os
                QR Codes de novo.
              </Alert>
            </Stack>
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, md: 7, lg: 8 }}>
          {sheet ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                p: { xs: 2, sm: 3 },
                borderRadius: "18px",
                backgroundColor: "action.hover",
                overflow: "hidden",
              }}
            >
              <Box
                aria-label="Pré-visualização da impressão"
                sx={{
                  zoom: { xs: 0.38, sm: 0.6, md: 0.5, lg: 0.6 },
                  boxShadow: brandShadows.floating,
                }}
              >
                {sheet}
              </Box>
            </Box>
          ) : null}
        </Grid>
      </Grid>

      {sheet ? (
        <Portal>
          <div className={printRootClassName}>{sheet}</div>
        </Portal>
      ) : null}
    </PageContainer>
  );
}
