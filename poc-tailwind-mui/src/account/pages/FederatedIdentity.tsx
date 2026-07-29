import type { PageProps } from "keycloakify/account/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { Button, TextField } from "@mui/material";
import { PageHeader } from "../components/PageHeader";
import { EmptyState } from "../../components/EmptyState";

export default function FederatedIdentity(props: PageProps<Extract<KcContext, { pageId: "federatedIdentity.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { url, federatedIdentity, stateChecker } = kcContext;

    const { msg } = i18n;

    return (
        <Template kcContext={kcContext} i18n={i18n} doUseDefaultCss={doUseDefaultCss} classes={classes} active="social">
            <PageHeader title={msg("federatedIdentitiesHtmlTitle")} />

            {federatedIdentity.identities.length === 0 ? (
                <EmptyState message={msg("federatedIdentity")} />
            ) : (
                <div className="flex flex-col">
                    {federatedIdentity.identities.map((identity, index) => (
                        <div
                            key={identity.providerId}
                            className={`grid grid-cols-1 md:grid-cols-[160px_1fr_auto] gap-4 items-center py-4 ${
                                index > 0 ? "border-t border-border" : ""
                            }`}
                        >
                            <label htmlFor={identity.providerId} className="text-sm font-semibold">
                                {identity.displayName}
                            </label>

                            <TextField id={identity.providerId} value={identity.userName} disabled fullWidth size="small" />

                            {identity.connected ? (
                                federatedIdentity.removeLinkPossible && (
                                    <form action={url.socialUrl} method="post">
                                        <input type="hidden" name="stateChecker" value={stateChecker} />
                                        <input type="hidden" name="action" value="remove" />
                                        <input type="hidden" name="providerId" value={identity.providerId} />
                                        <Button id={`remove-link-${identity.providerId}`} type="submit" variant="outlined" color="error">
                                            {msg("doRemove")}
                                        </Button>
                                    </form>
                                )
                            ) : (
                                <form action={url.socialUrl} method="post">
                                    <input type="hidden" name="stateChecker" value={stateChecker} />
                                    <input type="hidden" name="action" value="add" />
                                    <input type="hidden" name="providerId" value={identity.providerId} />
                                    <Button id={`add-link-${identity.providerId}`} type="submit" variant="contained">
                                        {msg("doAdd")}
                                    </Button>
                                </form>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </Template>
    );
}
