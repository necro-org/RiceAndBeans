import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { brandFonts } from "@libs/brand";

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
    <Stack direction={direction} alignItems="center" gap={isLarge ? 1.5 : 1}>
      <Box
        component="img"
        src="/rice-and-beans-mark.svg"
        alt=""
        aria-hidden
        sx={{ height: isLarge ? 72 : 36, width: "auto", display: "block" }}
      />
      <Typography
        component="span"
        sx={{
          color: "text.primary",
          fontFamily: brandFonts.display,
          fontSize: isLarge ? 26 : { xs: 17, sm: 19 },
          fontWeight: 800,
          letterSpacing: "-0.03em",
          lineHeight: 1,
          whiteSpace: "nowrap",
        }}
      >
        Rice
        <Box component="span" sx={{ color: "primary.main" }}>
          &amp;
        </Box>
        Beans
      </Typography>
    </Stack>
  );
}
