import { Avatar, Stack, Typography } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";

interface AuthHighlightProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: "primary" | "secondary" | "warning";
}

export default function AuthHighlight({
  icon,
  title,
  description,
  color,
}: AuthHighlightProps) {
  const theme = useTheme();
  const paletteColor = theme.palette[color];

  return (
    <Stack direction="row" gap={1.75} alignItems="flex-start">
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
      <Stack gap={0.25}>
        <Typography variant="subtitle2">{title}</Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      </Stack>
    </Stack>
  );
}
