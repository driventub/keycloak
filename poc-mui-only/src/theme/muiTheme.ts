import { createTheme } from "@mui/material/styles";
import { tokens } from "./tokens";

export function getMuiTheme(mode: "light" | "dark") {
    const palette = mode === "dark" ? tokens.darkColor : tokens.color;

    return createTheme({
        // Matches Tailwind v4's default breakpoints (MUI's own defaults are sm:600/md:900/lg:1200,
        // which don't line up with Tailwind's sm:640/md:768/lg:1024 — without this, the two POCs
        // switch between stacked/split layouts at different viewport widths and look mismatched.
        breakpoints: {
            values: {
                xs: 0,
                sm: 640,
                md: 768,
                lg: 1024,
                xl: 1280
            }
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
            background: { default: palette.background, paper: palette.card },
            text: { primary: palette.foreground, secondary: palette.mutedForeground },
            divider: palette.border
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
            },
            MuiTableContainer: {
                styleOverrides: {
                    root: {
                        border: `1px solid ${palette.border}`,
                        borderRadius: tokens.radius.md
                    }
                }
            },
            MuiTableCell: {
                styleOverrides: {
                    root: {
                        borderColor: palette.border,
                        fontSize: tokens.font.size.sm
                    },
                    head: {
                        fontWeight: tokens.font.weight.semibold,
                        backgroundColor: palette.muted,
                        color: palette.foreground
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
            }
        }
    });
}
