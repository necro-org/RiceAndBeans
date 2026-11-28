import {
  Avatar,
  Card,
  CardActionArea,
  CardContent,
  Stack,
  Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { Link } from "react-router";

import { brandShadows } from "@libs/brand";

interface QuickActionCardProps {
  title: string;
  description: string;
  to: string;
  icon: React.ReactNode;
  color: "primary" | "secondary" | "warning" | "info";
}

export default function QuickActionCard({
  title,
  description,
  to,
  icon,
  color,
}: QuickActionCardProps) {
  const theme = useTheme();
  const paletteColor = theme.palette[color];

  return (
    <Card
      sx={{
        height: "100%",
        transition: theme.transitions.create(["box-shadow", "transform"]),
        "&:hover": {
          boxShadow: brandShadows.cardHover,
          transform: "translateY(-2px)",
        },
        "&:hover .quick-action-arrow": {
          color: paletteColor.main,
          transform: "translateX(2px)",
        },
      }}
    >
      <CardActionArea component={Link} to={to} sx={{ height: "100%" }}>
        <CardContent sx={{ p: 2.5 }}>
          <Stack gap={2}>
            <Stack direction="row" justifyContent="space-between">
              <Avatar
                variant="rounded"
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: 3,
                  color: paletteColor.dark,
                  backgroundColor: alpha(paletteColor.main, 0.16),
                }}
              >
                {icon}
              </Avatar>
              <ArrowForwardRoundedIcon
                className="quick-action-arrow"
                sx={{
                  color: "text.disabled",
                  transition: "transform 150ms, color 150ms",
                }}
              />
            </Stack>
            <Stack gap={0.25}>
              <Typography variant="subtitle2">{title}</Typography>
              <Typography variant="body2" color="text.secondary">
                {description}
              </Typography>
            </Stack>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
