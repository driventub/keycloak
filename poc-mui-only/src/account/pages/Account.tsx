import type { PageProps } from "keycloakify/account/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { Box, TextField } from "@mui/material";
import { PageHeader } from "../components/PageHeader";
import { FormActions } from "../components/FormActions";

export default function Account(props: PageProps<Extract<KcContext, { pageId: "account.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { url, realm, messagesPerField, stateChecker, account, referrer } = kcContext;

    const { msg } = i18n;

    return (
        <Template kcContext={kcContext} i18n={i18n} doUseDefaultCss={doUseDefaultCss} classes={classes} active="account">
            <PageHeader title={msg("editAccountHtmlTitle")} description={<>* {msg("requiredFields")}</>} />

            <Box component="form" action={url.accountUrl} method="post">
                <input type="hidden" id="stateChecker" name="stateChecker" value={stateChecker} />

                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, columnGap: 3, rowGap: 2.5 }}>
                    {!realm.registrationEmailAsUsername && (
                        <TextField
                            id="username"
                            name="username"
                            label={msg("username")}
                            disabled={!realm.editUsernameAllowed}
                            defaultValue={account.username ?? ""}
                            error={messagesPerField.existsError("username")}
                            helperText={messagesPerField.existsError("username") ? messagesPerField.get("username") : undefined}
                            fullWidth
                        />
                    )}

                    <TextField
                        id="email"
                        name="email"
                        type="email"
                        label={msg("email")}
                        autoFocus
                        defaultValue={account.email ?? ""}
                        error={messagesPerField.existsError("email")}
                        helperText={messagesPerField.existsError("email") ? messagesPerField.get("email") : undefined}
                        required
                        fullWidth
                    />

                    <TextField
                        id="firstName"
                        name="firstName"
                        label={msg("firstName")}
                        defaultValue={account.firstName ?? ""}
                        error={messagesPerField.existsError("firstName")}
                        helperText={messagesPerField.existsError("firstName") ? messagesPerField.get("firstName") : undefined}
                        required
                        fullWidth
                    />

                    <TextField
                        id="lastName"
                        name="lastName"
                        label={msg("lastName")}
                        defaultValue={account.lastName ?? ""}
                        error={messagesPerField.existsError("lastName")}
                        helperText={messagesPerField.existsError("lastName") ? messagesPerField.get("lastName") : undefined}
                        required
                        fullWidth
                    />
                </Box>

                <FormActions
                    saveLabel={msg("doSave")}
                    cancelLabel={msg("doCancel")}
                    backHref={referrer?.url}
                    backLabel={msg("backToApplication")}
                />
            </Box>
        </Template>
    );
}
