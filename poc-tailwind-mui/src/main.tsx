import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { KcPage } from "./kc.gen";
import { muiTheme } from "./theme/muiTheme";
import "./styles/tailwind.css";

function render() {
    createRoot(document.getElementById("root")!).render(
        <StrictMode>
            <ThemeProvider theme={muiTheme}>
                <CssBaseline />
                {!window.kcContext ? (
                    <h1>No Keycloak Context</h1>
                ) : (
                    <KcPage kcContext={window.kcContext} />
                )}
            </ThemeProvider>
        </StrictMode>
    );
}

// Dev-only mock so `npm run dev` (and docker-compose.yml) shows a page without a real Keycloak
// backend — the dynamic import keeps ./login/KcPageStory out of the production theme bundle.
// Swap pageId to preview another page, e.g. "account.ftl"/"password.ftl" (from
// ./account/KcPageStory instead) or "register.ftl".
if (import.meta.env.DEV) {
    import("./login/KcPageStory").then(({ getKcContextMock }) => {
        window.kcContext = getKcContextMock({
            pageId: "login.ftl",
            overrides: {}
        });
        render();
    });
} else {
    render();
}
