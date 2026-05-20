import { createTheme } from "@mui/material/styles";

// ── Arthur Design System — MUI Theme ──────────────────────────
// Source: tokens.json v2.0.0
// Overrides MUI defaults with Arthur brand tokens.
// ──────────────────────────────────────────────────────────────

const arthur = {
  // Primitive
  blue: {
    50: "#EFF6FF", 100: "#DBEAFE", 200: "#BFDBFE", 300: "#93C5FD",
    400: "#3B82F6", 500: "#2563EB", 600: "#1D4ED8", 700: "#1E40AF",
    800: "#1E3A8A", 900: "#172554",
  },
  purple: {
    50: "#F5F3FF", 100: "#EDE9FE", 200: "#DDD6FE", 300: "#C4B5FD",
    400: "#A78BFA", 500: "#8B5CF6", 600: "#7C3AED", 700: "#6D28D9",
    800: "#5B21B6", 900: "#4C1D95",
  },
  gray: {
    0: "#FFFFFF", 50: "#F9FAFB", 100: "#F3F4F6", 200: "#E5E7EB",
    300: "#D1D5DB", 400: "#9CA3AF", 500: "#6B7280", 600: "#4B5563",
    700: "#374151", 800: "#1F2937", 900: "#111827",
  },
  green: {
    50: "#ECFDF5", 500: "#10B981", 600: "#059669", 800: "#065F46",
  },
  amber: {
    50: "#FFFBEB", 500: "#F59E0B", 600: "#D97706",
  },
  red: {
    50: "#FEF2F2", 500: "#EF4444", 600: "#DC2626",
  },
  sky: {
    50: "#F0F9FF", 500: "#0EA5E9", 600: "#0284C7",
  },
  // Semantic
  primary:   "#2563EB",
  secondary: "#7C3AED",
  success:   "#10B981",
  warning:   "#F59E0B",
  error:     "#EF4444",
  info:      "#0EA5E9",
  // Fonts
  fontSans: '"Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  fontMono: '"Geist Mono", "SF Mono", "Menlo", "Consolas", monospace',
};

const createAppTheme = (mode: "light" | "dark") =>
  createTheme({
    palette: {
      mode,
      primary: {
        main:         arthur.primary,
        light:        arthur.blue[300],
        dark:         arthur.blue[700],
        contrastText: "#FFFFFF",
      },
      secondary: {
        main:         arthur.secondary,
        light:        arthur.purple[400],
        dark:         arthur.purple[800],
        contrastText: "#FFFFFF",
      },
      success: {
        main:         arthur.success,
        light:        arthur.green[50],
        dark:         arthur.green[800],
        contrastText: "#FFFFFF",
      },
      warning: {
        main:         arthur.warning,
        light:        arthur.amber[50],
        dark:         arthur.amber[600],
        contrastText: "#FFFFFF",
      },
      error: {
        main:         arthur.error,
        light:        arthur.red[50],
        dark:         arthur.red[600],
        contrastText: "#FFFFFF",
      },
      info: {
        main:         arthur.info,
        light:        arthur.sky[50],
        dark:         arthur.sky[600],
        contrastText: "#FFFFFF",
      },
      background:
        mode === "light"
          ? { default: arthur.gray[50], paper: arthur.gray[0] }
          : { default: "#0a0a0a",       paper: arthur.gray[900] },
      text:
        mode === "light"
          ? {
              primary:   arthur.gray[900],
              secondary: arthur.gray[500],
              disabled:  arthur.gray[400],
            }
          : {
              primary:   arthur.gray[50],
              secondary: arthur.gray[400],
              disabled:  arthur.gray[600],
            },
      divider: arthur.gray[200],
      grey: {
        50:  arthur.gray[50],
        100: arthur.gray[100],
        200: arthur.gray[200],
        300: arthur.gray[300],
        400: arthur.gray[400],
        500: arthur.gray[500],
        600: arthur.gray[600],
        700: arthur.gray[700],
        800: arthur.gray[800],
        900: arthur.gray[900],
      },
    },

    typography: {
      fontFamily:    arthur.fontSans,
      fontSize:      14,
      fontWeightLight:   300,
      fontWeightRegular: 400,
      fontWeightMedium:  500,
      fontWeightBold:    700,
      // MUI semantic variants
      h1: { fontSize: "32px", fontWeight: 700, lineHeight: 1.25, letterSpacing: "-0.025em" },
      h2: { fontSize: "24px", fontWeight: 600, lineHeight: 1.25, letterSpacing: "-0.025em" },
      h3: { fontSize: "20px", fontWeight: 600, lineHeight: 1.375 },
      h4: { fontSize: "18px", fontWeight: 500, lineHeight: 1.375 },
      h5: { fontSize: "16px", fontWeight: 500, lineHeight: 1.5 },
      h6: { fontSize: "14px", fontWeight: 500, lineHeight: 1.5 },
      body1: { fontSize: "14px", fontWeight: 400, lineHeight: 1.5 },
      body2: { fontSize: "12px", fontWeight: 400, lineHeight: 1.5 },
      caption: { fontSize: "12px", fontWeight: 400, lineHeight: 1.5, color: arthur.gray[500] },
      overline: { fontSize: "11px", fontWeight: 500, lineHeight: 1.5, letterSpacing: "0.1em", textTransform: "uppercase" },
      button: { fontSize: "14px", fontWeight: 500, textTransform: "none" },
      subtitle1: { fontSize: "15px", fontWeight: 500, lineHeight: 1.5 },
      subtitle2: { fontSize: "12px", fontWeight: 500, lineHeight: 1.5 },
    },

    shape: {
      borderRadius: 8, // Arthur override of MUI default 6px
    },

    components: {
      // ── Button ──────────────────────────────────────────────
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            textTransform: "none",
            fontWeight: 500,
            fontSize: "14px",
            borderRadius: "8px",
            padding: "8px 20px",
            transition: "background-color 100ms cubic-bezier(0.4,0,0.2,1), border-color 100ms cubic-bezier(0.4,0,0.2,1)",
          },
          sizeSmall:  { padding: "4px 12px",  fontSize: "12px" },
          sizeLarge:  { padding: "12px 24px", fontSize: "16px" },
          contained: {
            boxShadow: "none",
            "&:hover":  { boxShadow: "none" },
            "&:active": { boxShadow: "none" },
          },
          outlined: {
            borderColor: arthur.gray[300],
            color: arthur.gray[700],
            "&:hover": {
              backgroundColor: arthur.gray[50],
              borderColor: arthur.gray[400],
            },
          },
        },
      },

      // ── IconButton ──────────────────────────────────────────
      MuiIconButton: {
        styleOverrides: {
          root: {
            borderRadius: "8px",
            color: arthur.gray[500],
          },
        },
      },

      // ── Chip ────────────────────────────────────────────────
      MuiChip: {
        styleOverrides: {
          root: {
            height: "24px",
            borderRadius: "6px",
            fontSize: "12px",
            fontWeight: 500,
          },
          label: { padding: "0 8px" },
        },
      },

      // ── TextField / OutlinedInput ───────────────────────────
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            fontSize: "14px",
            borderRadius: "8px",
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: arthur.gray[300],
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: arthur.gray[400],
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: arthur.blue[400],
              borderWidth: "1px",
              boxShadow: "0 0 0 3px rgba(59,130,246,0.15)",
            },
            "&.Mui-error .MuiOutlinedInput-notchedOutline": {
              borderColor: arthur.red[500],
            },
            "&.Mui-disabled": {
              backgroundColor: arthur.gray[100],
            },
          },
          sizeSmall: { fontSize: "13px" },
          input: { padding: "10px 14px" },
          inputSizeSmall: { padding: "6px 12px" },
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: {
            fontSize: "14px",
            color: arthur.gray[700],
          },
        },
      },

      // ── Select ──────────────────────────────────────────────
      MuiSelect: {
        styleOverrides: {
          select: { fontSize: "14px" },
        },
      },

      // ── Card / Paper ────────────────────────────────────────
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            border: `1px solid ${arthur.gray[200]}`,
            borderRadius: "12px",
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
          },
          elevation1: {
            boxShadow: "0 1px 3px rgba(0,0,0,0.08), 0 4px 6px rgba(0,0,0,0.08)",
          },
        },
      },

      // ── Table ────────────────────────────────────────────────
      MuiTableContainer: {
        styleOverrides: {
          root: { borderRadius: "8px", border: `1px solid ${arthur.gray[200]}` },
        },
      },
      MuiTableHead: {
        styleOverrides: {
          root: { backgroundColor: arthur.gray[50] },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            fontSize: "14px",
            borderBottom: `1px solid ${arthur.gray[200]}`,
            padding: "12px 16px",
          },
          head: {
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            color: arthur.gray[500],
            backgroundColor: arthur.gray[50],
          },
          stickyHeader: { backgroundColor: arthur.gray[50] },
        },
      },
      MuiTableRow: {
        styleOverrides: {
          root: {
            "&:hover": { backgroundColor: arthur.gray[50] },
            "&:last-child td": { borderBottom: "none" },
          },
        },
      },

      // ── Alert ───────────────────────────────────────────────
      MuiAlert: {
        styleOverrides: {
          root: {
            borderRadius: "8px",
            fontSize: "14px",
            border: "1px solid",
          },
          standardInfo: {
            backgroundColor: "#EFF6FF",
            borderColor: "#BFDBFE",
            color: arthur.blue[700],
          },
          standardSuccess: {
            backgroundColor: "#ECFDF5",
            borderColor: "#A7F3D0",
            color: arthur.green[800],
          },
          standardWarning: {
            backgroundColor: "#FFFBEB",
            borderColor: "#FDE68A",
            color: arthur.amber[600],
          },
          standardError: {
            backgroundColor: "#FEF2F2",
            borderColor: "#FECACA",
            color: arthur.red[600],
          },
        },
      },

      // ── Tabs ─────────────────────────────────────────────────
      MuiTab: {
        styleOverrides: {
          root: {
            textTransform: "none",
            fontWeight: 500,
            fontSize: "14px",
            minHeight: "44px",
            color: arthur.gray[500],
            "&.Mui-selected": { color: arthur.primary, fontWeight: 600 },
          },
        },
      },
      MuiTabs: {
        styleOverrides: {
          indicator: { height: "2px", backgroundColor: arthur.primary },
        },
      },

      // ── Dialog ──────────────────────────────────────────────
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: "12px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)",
          },
        },
      },
      MuiDialogTitle: {
        styleOverrides: {
          root: { fontSize: "18px", fontWeight: 600 },
        },
      },

      // ── Tooltip ─────────────────────────────────────────────
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: arthur.gray[800],
            color: "#FFFFFF",
            fontSize: "12px",
            borderRadius: "6px",
            padding: "6px 10px",
          },
          arrow: { color: arthur.gray[800] },
        },
      },

      // ── Menu ────────────────────────────────────────────────
      MuiMenu: {
        styleOverrides: {
          paper: {
            borderRadius: "8px",
            border: `1px solid ${arthur.gray[200]}`,
            boxShadow: "0 4px 6px rgba(0,0,0,0.07), 0 10px 15px rgba(0,0,0,0.10)",
            minWidth: "160px",
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: {
            fontSize: "14px",
            padding: "8px 16px",
            "&:hover": { backgroundColor: arthur.gray[50] },
            "&.Mui-selected": {
              backgroundColor: arthur.blue[50],
              color: arthur.primary,
              "&:hover": { backgroundColor: arthur.blue[100] },
            },
          },
        },
      },

      // ── Divider ─────────────────────────────────────────────
      MuiDivider: {
        styleOverrides: {
          root: { borderColor: arthur.gray[200] },
        },
      },

      // ── Drawer ──────────────────────────────────────────────
      MuiDrawer: {
        styleOverrides: {
          paper: {
            border: "none",
            boxShadow: "0 10px 25px rgba(0,0,0,0.12), 0 20px 48px rgba(0,0,0,0.10)",
          },
        },
      },

      // ── Checkbox ────────────────────────────────────────────
      MuiCheckbox: {
        styleOverrides: {
          root: { color: arthur.gray[400] },
        },
      },

      // ── Radio ────────────────────────────────────────────────
      MuiRadio: {
        styleOverrides: {
          root: { color: arthur.gray[400] },
        },
      },

      // ── Switch ──────────────────────────────────────────────
      MuiSwitch: {
        styleOverrides: {
          track: {
            backgroundColor: arthur.gray[300],
            opacity: 1,
          },
        },
      },

      // ── Breadcrumbs ─────────────────────────────────────────
      MuiBreadcrumbs: {
        styleOverrides: {
          root: { fontSize: "14px" },
          separator: { color: arthur.gray[400] },
        },
      },

      // ── CircularProgress / LinearProgress ───────────────────
      MuiLinearProgress: {
        styleOverrides: {
          root: { borderRadius: "9999px", backgroundColor: arthur.gray[200] },
          bar:  { borderRadius: "9999px" },
        },
      },
      MuiCircularProgress: {
        styleOverrides: {
          circle: { strokeLinecap: "round" },
        },
      },

      // ── Skeleton ─────────────────────────────────────────────
      MuiSkeleton: {
        defaultProps: { animation: "wave" },
        styleOverrides: {
          root: {
            backgroundColor: arthur.gray[100],
            borderRadius: "4px",
          },
        },
      },

      // ── Snackbar ────────────────────────────────────────────
      MuiSnackbarContent: {
        styleOverrides: {
          root: {
            backgroundColor: arthur.gray[800],
            borderRadius: "8px",
            fontSize: "14px",
          },
        },
      },

      // ── List ─────────────────────────────────────────────────
      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: "8px",
            fontSize: "14px",
            "&:hover": { backgroundColor: arthur.gray[50] },
            "&.Mui-selected": {
              backgroundColor: arthur.blue[50],
              color: arthur.blue[600],
              "&:hover": { backgroundColor: arthur.blue[100] },
            },
          },
        },
      },

      // ── Accordion ───────────────────────────────────────────
      MuiAccordion: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            border: `1px solid ${arthur.gray[200]}`,
            borderRadius: "8px !important",
            "&:before": { display: "none" },
            "&.Mui-expanded": { margin: 0 },
          },
        },
      },
      MuiAccordionSummary: {
        styleOverrides: {
          root: {
            fontSize: "14px",
            fontWeight: 500,
            minHeight: "48px",
          },
        },
      },
    },
  });

export const lightTheme = createAppTheme("light");
export const darkTheme  = createAppTheme("dark");
