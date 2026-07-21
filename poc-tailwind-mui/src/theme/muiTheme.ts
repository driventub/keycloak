import { createTheme } from "@mui/material/styles";
import { tokens } from "./tokens";

export const muiTheme = createTheme({
    palette: {
        mode: "light",
        primary: {
            main: tokens.color.primary,
            light: tokens.color.primaryHover,
            dark: tokens.color.primaryActive,
            contrastText: tokens.color.primaryForeground
        },
        secondary: {
            main: tokens.color.secondary,
            light: tokens.color.secondaryHover,
            dark: tokens.color.secondaryActive,
            contrastText: tokens.color.secondaryForeground
        },
        error: { main: tokens.color.destructive },
        warning: { main: tokens.color.warning },
        info: { main: tokens.color.info },
        success: { main: tokens.color.success },
        background: { default: tokens.color.background, paper: tokens.color.card },
        text: { primary: tokens.color.foreground, secondary: tokens.color.mutedForeground },
        divider: tokens.color.border
    },
    shape: {
        borderRadius: 8 // matches tokens.radius.md (0.5rem)
    },
    typography: {
        fontFamily: tokens.font.family,
        fontWeightLight: tokens.font.weight.light,
        fontWeightRegular: tokens.font.weight.normal,
        fontWeightMedium: tokens.font.weight.semibold,
        fontWeightBold: tokens.font.weight.bold
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: "none",
                    borderRadius: tokens.radius.md
                }
            }
        },
        MuiTextField: {
            defaultProps: {
                variant: "outlined"
            }
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    borderRadius: tokens.radius.lg
                }
            }
        }
    }
});
