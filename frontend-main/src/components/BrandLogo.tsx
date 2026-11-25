import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

interface BrandLogoProps {
  size?: "small" | "large";
  direction?: "row" | "column";
}

export default function BrandLogo({
  size = "small",
  direction = "row",
}: BrandLogoProps) {
  const isLarge = size === "large";

  return (
    <Stack direction={direction} alignItems="center" gap={1}>
      <Box
        component="img"
        src="/rice-and-beans-logo.svg"
        alt="Logo Rice&Beans"
        sx={{ height: isLarge ? 64 : 40, width: "auto", display: "block" }}
      />
      <Typography
        sx={{
          color: "text.primary",
          fontSize: isLarge ? 22 : { xs: 16, sm: 18 },
          fontWeight: 700,
          letterSpacing: "-0.01em",
          lineHeight: 1,
          whiteSpace: "nowrap",
        }}
      >
        Rice&amp;Beans
      </Typography>
    </Stack>
  );
}
