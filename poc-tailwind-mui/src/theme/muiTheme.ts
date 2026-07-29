import { createTheme } from "@mui/material/styles";
import { tokens } from "./tokens";

export function getMuiTheme(mode: "light" | "dark") {
    const modeColor = mode === "dark" ? tokens.darkColor : tokens.color;

    return createTheme({
        breakpoints: {
            values: tokens.breakpoints
        },
        palette: {
            mode,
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
            background: { default: modeColor.background, paper: modeColor.card },
            text: { primary: modeColor.foreground, secondary: modeColor.mutedForeground },
            divider: modeColor.border
        },
        shape: {
            borderRadius: 8
        },
        typography: {
            fontFamily: tokens.font.family,
            fontWeightLight: tokens.font.weight.light,
            fontWeightRegular: tokens.font.weight.normal,
            fontWeightMedium: tokens.font.weight.semibold,
            fontWeightBold: tokens.font.weight.bold,
            // Page/section titles (PageHeading, login welcome message, navbar realm name) are bold
            // by convention across the app — set once here instead of on every Typography instance.
            h4: { fontWeight: tokens.font.weight.bold },
            h5: { fontWeight: tokens.font.weight.bold },
            h6: { fontWeight: tokens.font.weight.semibold }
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
            },
            MuiTableContainer: {
                styleOverrides: {
                    root: {
                        border: `1px solid ${modeColor.border}`,
                        borderRadius: tokens.radius.md
                    }
                }
            },
            MuiTableCell: {
                styleOverrides: {
                    root: {
                        borderColor: modeColor.border,
                        fontSize: tokens.font.size.sm
                    },
                    head: {
                        fontWeight: tokens.font.weight.semibold,
                        backgroundColor: modeColor.muted,
                        color: modeColor.foreground
                    }
                }
            },
            MuiTableRow: {
                styleOverrides: {
                    root: {
                        "&:last-child td": {
                            borderBottom: 0
                        }
                    }
                }
            },
            MuiDivider: {
                styleOverrides: {
                    // Only targets dividers with a text label (e.g. the "or" separator above social
                    // login buttons) via MUI's own auto-applied class — plain <Divider /> instances
                    // elsewhere are unaffected.
                    withChildren: {
                        color: modeColor.mutedForeground,
                        fontSize: tokens.font.size.sm
                    }
                }
            }
        }
    });
}
