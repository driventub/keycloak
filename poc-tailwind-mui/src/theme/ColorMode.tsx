import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { getMuiTheme } from "./muiTheme";

type ColorMode = "light" | "dark";

const ColorModeContext = createContext<{ mode: ColorMode; toggleColorMode: () => void }>({
    mode: "light",
    toggleColorMode: () => {}
});

export function useColorMode() {
    return useContext(ColorModeContext);
}

/**
 * Wraps the app in a real MUI ThemeProvider whose palette actually switches with the toggle,
 * so every MUI component (Paper, TextField, Typography, Alert...) responds to dark mode —
 * not just the hand-styled Sidebar/Navbar shell.
 */
export function ColorModeProvider(props: { children: ReactNode }) {
    const [mode, setMode] = useState<ColorMode>("light");

    const value = useMemo(
        () => ({
            mode,
            toggleColorMode: () => setMode(prev => (prev === "light" ? "dark" : "light"))
        }),
        [mode]
    );

    const theme = useMemo(() => getMuiTheme(mode), [mode]);

    return (
        <ColorModeContext.Provider value={value}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {props.children}
            </ThemeProvider>
        </ColorModeContext.Provider>
    );
}
