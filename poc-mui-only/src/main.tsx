import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { KcPage } from "./kc.gen";
import { ColorModeProvider } from "./theme/ColorMode";

function render() {
    createRoot(document.getElementById("root")!).render(
        <StrictMode>
            <ColorModeProvider>
                {!window.kcContext ? (
                    <h1>No Keycloak Context</h1>
                ) : (
                    <KcPage kcContext={window.kcContext} />
                )}
            </ColorModeProvider>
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
