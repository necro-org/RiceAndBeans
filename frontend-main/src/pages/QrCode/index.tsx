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
import AddIcon from "@mui/icons-material/Add";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import PrintRoundedIcon from "@mui/icons-material/PrintRounded";
import { Link } from "react-router";

import PageContainer from "@components/PageContainer";
import SectionCard from "@components/SectionCard";
import { useStoreUrl } from "@hooks/useStoreUrl";
import { brandShadows } from "@libs/brand";
import { notifySuccess } from "@libs/notification";
import { paths } from "@libs/paths";
import { useCompany } from "@pages/Loja/queries/useCompany";
import { useTables } from "@pages/Mesas/queries/useTables";

import { formatTableName } from "@utils/index";

import { buildTableUrl } from "./helpers/buildTableUrl";
import type { PrintLayout } from "./types/PrintLayout";
import type { QrCodeTarget } from "./types/QrCodeTarget";
import QrCodeSheet from "./components/QrCodeSheet";
import QrCodeTargetSelector from "./components/QrCodeTargetSelector";

const storeTargetId = "store";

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
        [`.${printRootClassName} > *:not(:last-child)`]: {
          breakAfter: "page",
        },
        "*": {
          printColorAdjust: "exact",
          WebkitPrintColorAdjust: "exact",
        },
      },
    }}
  />
);

const layoutOptions: {
  value: PrintLayout;
  label: string;
  hint: string;
  qrCodesPerSheet: number;
}[] = [
  {
    value: "single",
    label: "1 por folha",
    hint: "Maior, para cartaz ou display de mesa",
    qrCodesPerSheet: 1,
  },
  {
    value: "quad",
    label: "4 por folha",
    hint: "Recorte e coloque cada um na sua mesa",
    qrCodesPerSheet: 4,
  },
];

function splitIntoSheets<T>(items: T[], size: number) {
  return Array.from({ length: Math.ceil(items.length / size) }, (_, index) =>
    items.slice(index * size, index * size + size),
  );
}

function pluralize(count: number, singular: string, plural: string) {
  return `${count} ${count === 1 ? singular : plural}`;
}

export default function QrCode() {
  const pageTitle = "QR Code";

  const storeUrl = useStoreUrl();
  const { data: company } = useCompany();
  const { data: tables = [], isLoading: isLoadingTables } = useTables();
  const [layout, setLayout] = useState<PrintLayout>("quad");
  const [unselectedIds, setUnselectedIds] = useState<string[]>([storeTargetId]);

  const selectedLayout =
    layoutOptions.find((option) => option.value === layout) ?? layoutOptions[0];

  const targets: QrCodeTarget[] = storeUrl
    ? [
        {
          id: storeTargetId,
          label: "QR Code da loja",
          url: storeUrl,
          tableName: null,
        },
        ...tables.map((table) => ({
          id: table.id,
          label: formatTableName(table.name),
          url: buildTableUrl(storeUrl, table.id),
          tableName: table.name,
        })),
      ]
    : [];

  const selectedTargets = targets.filter(
    (target) => !unselectedIds.includes(target.id),
  );
  const targetSheets = splitIntoSheets(
    selectedTargets,
    selectedLayout.qrCodesPerSheet,
  );

  function changeSelectedIds(selectedIds: string[]) {
    setUnselectedIds(
      targets
        .filter((target) => !selectedIds.includes(target.id))
        .map((target) => target.id),
    );
  }

  async function copyStoreUrl() {
    if (!storeUrl) return;
    await navigator.clipboard.writeText(storeUrl);
    notifySuccess("Link da loja copiado");
  }

  const sheets =
    targetSheets.length > 0
      ? targetSheets.map((sheetTargets) => (
          <QrCodeSheet
            key={sheetTargets[0].id}
            layout={layout}
            targets={sheetTargets}
            storeName={company?.name ?? ""}
            logoUrl={company?.urlImage}
          />
        ))
      : null;

  return (
    <PageContainer
      title={pageTitle}
      breadcrumbs={[{ title: pageTitle }]}
      actions={
        <Button
          size="medium"
          startIcon={<PrintRoundedIcon />}
          onClick={() => window.print()}
          disabled={!sheets}
        >
          Imprimir
        </Button>
      }
    >
      {printStyles}

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 5, lg: 4 }}>
          <Stack gap={3}>
            <SectionCard
              title="Impressão"
              subtitle="QR Code da mesa: quem pede por ele está no local. QR Code da loja: sem mesa, para balcão, vitrine ou divulgação"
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
                    {selectedLayout.hint} · folha A4
                  </Typography>
                </Stack>

                <Stack gap={1}>
                  <Typography variant="subtitle2">O que imprimir</Typography>
                  {targets.length > 0 ? (
                    <>
                      <QrCodeTargetSelector
                        targets={targets}
                        selectedIds={selectedTargets.map((target) => target.id)}
                        onChange={changeSelectedIds}
                      />
                      <Typography variant="caption" color="text.secondary">
                        {pluralize(
                          selectedTargets.length,
                          "QR Code",
                          "QR Codes",
                        )}{" "}
                        · {pluralize(targetSheets.length, "folha", "folhas")}
                      </Typography>
                    </>
                  ) : null}
                  {!isLoadingTables && tables.length === 0 ? (
                    <Alert
                      severity="info"
                      variant="outlined"
                      action={
                        <Button
                          size="small"
                          startIcon={<AddIcon />}
                          component={Link}
                          to={paths.mesasForm()}
                        >
                          Cadastrar
                        </Button>
                      }
                    >
                      Cadastre as mesas para gerar um QR Code para cada uma.
                    </Alert>
                  ) : null}
                </Stack>

                {!storeUrl ? (
                  <Alert severity="warning" variant="outlined">
                    O endereço da loja virtual não está configurado. Defina a
                    variável VITE_URL_STORE para gerar o QR Code.
                  </Alert>
                ) : null}

                <Alert severity="info" variant="outlined">
                  QR Codes impressos antes do cadastro de mesas não indicam a
                  mesa: imprima de novo. Faça o mesmo se mudar o caminho da loja
                  em Configurações › Loja.
                </Alert>
              </Stack>
            </SectionCard>

            {storeUrl ? (
              <SectionCard
                title="Para pedidos de fora"
                subtitle="Divulgue no WhatsApp ou Instagram: quem entra pelo link não está em uma mesa"
              >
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
              </SectionCard>
            ) : null}
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 7, lg: 8 }}>
          {sheets ? (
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
              <Stack
                aria-label="Pré-visualização da impressão"
                gap="12mm"
                sx={{
                  zoom: { xs: 0.38, sm: 0.6, md: 0.5, lg: 0.6 },
                  "& > *": { boxShadow: brandShadows.floating },
                }}
              >
                {sheets}
              </Stack>
            </Box>
          ) : null}
        </Grid>
      </Grid>

      {sheets ? (
        <Portal>
          <div className={printRootClassName}>{sheets}</div>
        </Portal>
      ) : null}
    </PageContainer>
  );
}
