import { Box, Card, CardContent, Stack, Typography } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";

import BrandLogo from "@components/BrandLogo";
import { brandShadows } from "@libs/brand";

import AuthBrandPanel from "./components/AuthBrandPanel";

interface AuthCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export default function AuthCard({ title, subtitle, children }: AuthCardProps) {
  const theme = useTheme();
  const { primary, warning, secondary, background } = theme.palette;

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        px: 2,
        py: 4,
        background: `radial-gradient(circle at 12% 18%, ${alpha(primary.light, 0.22)}, transparent 42%),
          radial-gradient(circle at 30% 90%, ${alpha(warning.light, 0.35)}, transparent 40%),
          radial-gradient(circle at 92% 12%, ${alpha(secondary.light, 0.16)}, transparent 36%),
          ${background.default}`,
      }}
    >
      <AuthBrandPanel />

      <Card
        sx={{
          width: "100%",
          maxWidth: 440,
          borderRadius: "28px",
          boxShadow: brandShadows.floating,
        }}
      >
        <CardContent
          sx={{ p: { xs: 3, sm: 5 }, "&:last-child": { pb: { xs: 3, sm: 5 } } }}
        >
          <Stack gap={1} sx={{ mb: 3.5 }}>
            <Box sx={{ display: { md: "none" }, mb: 2 }}>
              <BrandLogo />
            </Box>
            <Typography component="h1" variant="h5">
              {title}
            </Typography>
            {subtitle ? (
              <Typography variant="body2" color="text.secondary">
                {subtitle}
              </Typography>
            ) : null}
          </Stack>
          {children}
        </CardContent>
      </Card>
    </Box>
  );
}
