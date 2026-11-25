import { Skeleton, Stack, Typography } from "@mui/material";

import AuthCard from "@components/AuthCard";

import { useVersion } from "./queries/useVersion";

export default function Version() {
  const { data, isLoading } = useVersion();

  const rows = [
    { label: "Aplicação", value: data?.name },
    { label: "Versão", value: data?.version },
    { label: "Commit", value: data?.commit },
    { label: "Build", value: data?.buildTime },
    { label: "Ambiente", value: data?.environment },
  ];

  return (
    <AuthCard title="Versão da API">
      <Stack gap={1}>
        {rows.map((row) => (
          <Stack
            key={row.label}
            direction="row"
            justifyContent="space-between"
            gap={2}
          >
            <Typography variant="body2" color="text.secondary">
              {row.label}
            </Typography>
            {isLoading ? (
              <Skeleton width={120} />
            ) : (
              <Typography variant="body2" fontWeight={600} noWrap>
                {row.value || "-"}
              </Typography>
            )}
          </Stack>
        ))}
      </Stack>
    </AuthCard>
  );
}
