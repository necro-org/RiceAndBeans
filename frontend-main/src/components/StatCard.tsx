import {
  Avatar,
  Card,
  CardContent,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";

export type StatCardColor =
  "primary" | "secondary" | "success" | "error" | "warning" | "info";

interface StatCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  color?: StatCardColor;
  caption?: React.ReactNode;
  loading?: boolean;
}

export default function StatCard({
  label,
  value,
  icon,
  color = "primary",
  caption,
  loading = false,
}: StatCardProps) {
  const theme = useTheme();
  const paletteColor = theme.palette[color];

  return (
    <Card
      sx={{
        height: "100%",
        background: `linear-gradient(160deg, ${alpha(paletteColor.main, 0.08)} 0%, ${theme.palette.background.paper} 55%)`,
      }}
    >
      <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
        <Stack gap={2}>
          <Stack direction="row" alignItems="center" gap={1.25}>
            <Avatar
              variant="rounded"
              sx={{
                width: 40,
                height: 40,
                borderRadius: 3,
                color: paletteColor.dark,
                backgroundColor: alpha(paletteColor.main, 0.16),
              }}
            >
              {icon}
            </Avatar>
            <Typography
              variant="overline"
              color="text.secondary"
              lineHeight={1.5}
            >
              {label}
            </Typography>
          </Stack>
          <Stack gap={0.25} sx={{ minWidth: 0 }}>
            {loading ? (
              <Skeleton variant="text" width={120} sx={{ fontSize: "2rem" }} />
            ) : (
              <Typography variant="h4" noWrap sx={{ color: "text.primary" }}>
                {value}
              </Typography>
            )}
            {caption ? (
              <Typography variant="body2" color="text.secondary" noWrap>
                {caption}
              </Typography>
            ) : null}
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
