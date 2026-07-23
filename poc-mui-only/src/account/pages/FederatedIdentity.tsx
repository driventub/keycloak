import type { PageProps } from "keycloakify/account/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { Box, Button, Divider, Stack, TextField } from "@mui/material";
import { PageHeader } from "../components/PageHeader";
import { EmptyState } from "../components/EmptyState";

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
                <Stack divider={<Divider />} spacing={2}>
                    {federatedIdentity.identities.map(identity => (
                        <Box
                            key={identity.providerId}
                            sx={{
                                display: "grid",
                                gridTemplateColumns: { xs: "1fr", md: "160px 1fr auto" },
                                gap: 2,
                                alignItems: "center"
                            }}
                        >
                            <Box component="label" htmlFor={identity.providerId} sx={{ fontWeight: 600, fontSize: "0.875rem" }}>
                                {identity.displayName}
                            </Box>

                            <TextField id={identity.providerId} value={identity.userName} disabled fullWidth size="small" />

                            {identity.connected ? (
                                federatedIdentity.removeLinkPossible && (
                                    <Box component="form" action={url.socialUrl} method="post">
                                        <input type="hidden" name="stateChecker" value={stateChecker} />
                                        <input type="hidden" name="action" value="remove" />
                                        <input type="hidden" name="providerId" value={identity.providerId} />
                                        <Button id={`remove-link-${identity.providerId}`} type="submit" variant="outlined" color="error">
                                            {msg("doRemove")}
                                        </Button>
                                    </Box>
                                )
                            ) : (
                                <Box component="form" action={url.socialUrl} method="post">
                                    <input type="hidden" name="stateChecker" value={stateChecker} />
                                    <input type="hidden" name="action" value="add" />
                                    <input type="hidden" name="providerId" value={identity.providerId} />
                                    <Button id={`add-link-${identity.providerId}`} type="submit" variant="contained">
                                        {msg("doAdd")}
                                    </Button>
                                </Box>
                            )}
                        </Box>
                    ))}
                </Stack>
            )}
        </Template>
    );
}
