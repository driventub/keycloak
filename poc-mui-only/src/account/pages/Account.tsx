import type { PageProps } from "keycloakify/account/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { Box, Stack, TextField, Button, Typography, Link } from "@mui/material";
import { tokens } from "../../theme/tokens";

export default function Account(props: PageProps<Extract<KcContext, { pageId: "account.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { url, realm, messagesPerField, stateChecker, account, referrer } = kcContext;

    const { msg } = i18n;

    return (
        <Template kcContext={kcContext} i18n={i18n} doUseDefaultCss={doUseDefaultCss} classes={classes} active="account">
            <Stack spacing={0.5} sx={{ mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: tokens.font.weight.bold, color: tokens.color.foreground }}>
                    {msg("editAccountHtmlTitle")}
                </Typography>
                <Typography variant="body2" sx={{ color: tokens.color.mutedForeground }}>
                    * {msg("requiredFields")}
                </Typography>
            </Stack>

            <Box component="form" action={url.accountUrl} method="post">
                <input type="hidden" id="stateChecker" name="stateChecker" value={stateChecker} />

                <Stack spacing={2.5}>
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

                    <Stack direction="row" spacing={2} alignItems="center" sx={{ pt: 1 }}>
                        <Button type="submit" name="submitAction" value="Save" variant="contained" size="large">
                            {msg("doSave")}
                        </Button>
                        <Button type="submit" name="submitAction" value="Cancel" variant="outlined" color="secondary" size="large">
                            {msg("doCancel")}
                        </Button>
                        {referrer?.url && (
                            <Link href={referrer.url} sx={{ ml: "auto" }}>
                                {msg("backToApplication")}
                            </Link>
                        )}
                    </Stack>
                </Stack>
            </Box>
        </Template>
    );
}
