import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { KcPage } from "./kc.gen";
import { ColorModeProvider } from "./theme/ColorMode";
import "./styles/tailwind.css";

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
