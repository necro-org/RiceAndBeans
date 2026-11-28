import {
  ThemeProvider as ThemeProviderLib,
  alpha,
  createTheme,
} from "@mui/material/styles";
import type {} from "@mui/x-data-grid/themeAugmentation";

import { brand, brandFonts, brandShadows } from "@libs/brand";

interface ThemeProviderProps {
  children: React.ReactNode;
}

const displayHeading = {
  fontFamily: brandFonts.display,
  fontWeight: 800,
  letterSpacing: "-0.02em",
};

export default function ThemeProvider({ children }: ThemeProviderProps) {
  const baseTheme = createTheme({
    palette: {
      primary: {
        light: brand.tomatoLight,
        main: brand.tomato,
        dark: brand.tomatoDark,
        contrastText: "#FFFFFF",
      },
      secondary: {
        light: brand.collardLight,
        main: brand.collard,
        dark: brand.collardDark,
        contrastText: "#FFFFFF",
      },
      success: {
        light: brand.collardLight,
        main: brand.collard,
        dark: brand.collardDark,
        contrastText: "#FFFFFF",
      },
      warning: {
        light: brand.farofaLight,
        main: brand.farofa,
        dark: brand.farofaDark,
        contrastText: brand.textPrimary,
      },
      error: {
        light: "#F97066",
        main: "#B42318",
        dark: "#912018",
        contrastText: "#FFFFFF",
      },
      info: {
        light: "#8FB8DE",
        main: "#2F6FAB",
        dark: "#1F4E7A",
        contrastText: "#FFFFFF",
      },
      background: {
        default: brand.background,
        paper: brand.paper,
      },
      text: {
        primary: brand.textPrimary,
        secondary: brand.textSecondary,
        disabled: brand.textDisabled,
      },
      divider: brand.divider,
    },
    shape: {
      borderRadius: 12,
    },
    typography: {
      fontFamily: brandFonts.sans,
      h1: displayHeading,
      h2: displayHeading,
      h3: displayHeading,
      h4: displayHeading,
      h5: displayHeading,
      h6: { ...displayHeading, fontWeight: 700 },
      subtitle1: { fontWeight: 700 },
      subtitle2: { fontWeight: 700 },
      button: { fontWeight: 700 },
      overline: { fontWeight: 700, letterSpacing: "0.12em" },
    },
  });

  const { palette } = baseTheme;

  const theme = createTheme(baseTheme, {
    components: {
      MuiButton: {
        defaultProps: {
          variant: "contained",
          size: "small",
          disableElevation: true,
          style: { textTransform: "none" },
        },
        styleOverrides: {
          root: {
            borderRadius: 999,
            paddingInline: 16,
            minHeight: 36,
          },
          sizeMedium: {
            minHeight: 44,
            fontSize: 15,
          },
          outlined: {
            borderColor: brand.mutedStrong,
            backgroundColor: palette.background.paper,
            "&:hover": {
              borderColor: alpha(palette.primary.main, 0.4),
              backgroundColor: alpha(palette.primary.main, 0.04),
            },
          },
        },
      },
      MuiSvgIcon: {
        defaultProps: {
          fontSize: "small",
        },
      },
      MuiIconButton: {
        defaultProps: {
          size: "small",
        },
        styleOverrides: {
          root: {
            fontSize: "1rem",
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          size: "small",
          fullWidth: true,
        },
      },
      MuiTooltip: {
        defaultProps: {
          arrow: true,
        },
        styleOverrides: {
          tooltip: {
            backgroundColor: brand.bean,
            fontWeight: 600,
            borderRadius: 8,
          },
          arrow: {
            color: brand.bean,
          },
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: {
            fontSize: 14,
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            minHeight: 40,
            fontSize: 14,
            borderRadius: 12,
            backgroundColor: palette.background.paper,
            transition: "box-shadow 150ms",
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: alpha(palette.primary.main, 0.4),
            },
            "&.Mui-focused": {
              boxShadow: `0 0 0 4px ${alpha(palette.primary.main, 0.12)}`,
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderWidth: 1,
            },
          },
          input: {
            padding: "10px 12px",
          },
          notchedOutline: {
            borderColor: brand.mutedStrong,
          },
        },
      },
      MuiCard: {
        defaultProps: {
          elevation: 0,
        },
        styleOverrides: {
          root: {
            borderRadius: 18,
            border: `1px solid ${palette.divider}`,
            boxShadow: brandShadows.card,
          },
        },
      },
      MuiCardActionArea: {
        styleOverrides: {
          root: {
            transition: "background-color 150ms",
          },
          focusHighlight: {
            backgroundColor: palette.primary.main,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          rounded: {
            borderRadius: 18,
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            border: `1px solid ${palette.divider}`,
            boxShadow: brandShadows.floating,
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: alpha(palette.background.paper, 0.85),
            backdropFilter: "blur(12px)",
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundColor: palette.background.paper,
            borderRightColor: palette.divider,
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 700,
            borderRadius: 999,
          },
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: {
            borderRadius: 999,
          },
        },
      },
      MuiBreadcrumbs: {
        styleOverrides: {
          root: {
            fontSize: 13,
            fontWeight: 600,
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          head: {
            fontWeight: 700,
            color: palette.text.secondary,
          },
        },
      },
      MuiDataGrid: {
        styleOverrides: {
          root: {
            backgroundColor: palette.background.paper,
            borderRadius: 18,
            borderColor: palette.divider,
            boxShadow: brandShadows.card,
            "--DataGrid-containerBackground": brand.muted,
            "--DataGrid-rowBorderColor": palette.divider,
          },
          columnHeaderTitle: {
            fontWeight: 700,
            fontSize: 12,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: palette.text.secondary,
          },
          row: {
            "&:hover": {
              backgroundColor: alpha(palette.primary.main, 0.035),
            },
          },
          cell: {
            display: "flex",
            alignItems: "center",
          },
          footerContainer: {
            borderColor: palette.divider,
          },
        },
      },
    },
  });

  return <ThemeProviderLib theme={theme}>{children}</ThemeProviderLib>;
}
