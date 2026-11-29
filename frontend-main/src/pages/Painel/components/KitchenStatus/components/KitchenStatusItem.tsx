import { Box, Stack, Typography } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";

interface KitchenStatusItemProps {
  label: string;
  value: number;
  color: "primary" | "warning" | "error";
  loading: boolean;
}

export default function KitchenStatusItem({
  label,
  value,
  color,
  loading,
}: KitchenStatusItemProps) {
  const theme = useTheme();
  const paletteColor = theme.palette[color];
  const isHighlighted = value > 0;

  return (
    <Box
      sx={{
        flex: 1,
        p: 2,
        borderRadius: "16px",
        backgroundColor: isHighlighted
          ? alpha(paletteColor.main, 0.1)
          : theme.palette.background.default,
      }}
    >
      <Stack gap={0.5}>
        <Typography
          variant="h4"
          sx={{ color: isHighlighted ? paletteColor.dark : "text.disabled" }}
        >
          {loading ? "–" : value}
        </Typography>
        <Typography variant="body2" color="text.secondary" fontWeight={600}>
          {label}
        </Typography>
      </Stack>
    </Box>
  );
}
