import { Suspense } from "react";
import type { ClassKey } from "keycloakify/account";
import type { KcContext } from "./KcContext";
import { useI18n } from "./i18n";
import DefaultPage from "keycloakify/account/DefaultPage";
import Account from "./pages/Account";
import Password from "./pages/Password";
import Totp from "./pages/Totp";
import Sessions from "./pages/Sessions";
import Applications from "./pages/Applications";
import Log from "./pages/Log";
import FederatedIdentity from "./pages/FederatedIdentity";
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
                    case "totp.ftl":
                        return (
                            <Totp kcContext={kcContext} i18n={i18n} classes={classes} Template={Template} doUseDefaultCss={false} />
                        );
                    case "sessions.ftl":
                        return (
                            <Sessions kcContext={kcContext} i18n={i18n} classes={classes} Template={Template} doUseDefaultCss={false} />
                        );
                    case "applications.ftl":
                        return (
                            <Applications kcContext={kcContext} i18n={i18n} classes={classes} Template={Template} doUseDefaultCss={false} />
                        );
                    case "log.ftl":
                        return (
                            <Log kcContext={kcContext} i18n={i18n} classes={classes} Template={Template} doUseDefaultCss={false} />
                        );
                    case "federatedIdentity.ftl":
                        return (
                            <FederatedIdentity kcContext={kcContext} i18n={i18n} classes={classes} Template={Template} doUseDefaultCss={false} />
                        );
                    // Not yet ported: e.g. resources.ftl (User-Managed Access / "My resources"),
                    // only relevant when the realm has UMA enabled. Still uses Keycloak's default
                    // classes for the inner content, but already wrapped in our own Template.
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
