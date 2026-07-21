import { Suspense } from "react";
import type { ClassKey } from "keycloakify/account";
import type { KcContext } from "./KcContext";
import { useI18n } from "./i18n";
import DefaultPage from "keycloakify/account/DefaultPage";
import Account from "./pages/Account";
import Password from "./pages/Password";
import Template from "./Template";

export default function KcPage(props: { kcContext: KcContext }) {
    const { kcContext } = props;

    const { i18n } = useI18n({ kcContext });

    return (
        <Suspense>
            {(() => {
                switch (kcContext.pageId) {
                    // Fully custom, no Keycloak default CSS at all.
                    case "account.ftl":
                        return (
                            <Account kcContext={kcContext} i18n={i18n} classes={classes} Template={Template} doUseDefaultCss={false} />
                        );
                    case "password.ftl":
                        return (
                            <Password kcContext={kcContext} i18n={i18n} classes={classes} Template={Template} doUseDefaultCss={false} />
                        );
                    // Not yet ported: still uses Keycloak's default classes for the inner content,
                    // but already wrapped in our own Template (Sidebar + Navbar + Card shell).
                    default:
                        return (
                            <DefaultPage
                                kcContext={kcContext}
                                i18n={i18n}
                                classes={classes}
                                Template={Template}
                                doUseDefaultCss={true}
                            />
                        );
                }
            })()}
        </Suspense>
    );
}

const classes = {} satisfies { [key in ClassKey]?: string };
