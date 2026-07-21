import { useState } from "react";
import type { PageProps } from "keycloakify/account/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { Box, Stack, TextField, Button, Typography } from "@mui/material";
import { tokens } from "../../theme/tokens";

export default function Password(props: PageProps<Extract<KcContext, { pageId: "password.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { url, password, account, stateChecker } = kcContext;

    const { msgStr, msg } = i18n;

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [newPasswordConfirm, setNewPasswordConfirm] = useState("");
    const [newPasswordError, setNewPasswordError] = useState("");
    const [newPasswordConfirmError, setNewPasswordConfirmError] = useState("");
    const [hasNewPasswordBlurred, setHasNewPasswordBlurred] = useState(false);
    const [hasNewPasswordConfirmBlurred, setHasNewPasswordConfirmBlurred] = useState(false);

    const checkNewPassword = (newPassword: string) => {
        if (!password.passwordSet) {
            return;
        }
        setNewPasswordError(newPassword === currentPassword ? msgStr("newPasswordSameAsOld") : "");
    };

    const checkNewPasswordConfirm = (newPasswordConfirm: string) => {
        if (newPasswordConfirm === "") {
            return;
        }
        setNewPasswordConfirmError(newPassword !== newPasswordConfirm ? msgStr("passwordConfirmNotMatch") : "");
    };

    return (
        <Template
            kcContext={{
                ...kcContext,
                message:
                    newPasswordError !== ""
                        ? { type: "error", summary: newPasswordError }
                        : newPasswordConfirmError !== ""
                          ? { type: "error", summary: newPasswordConfirmError }
                          : kcContext.message
            }}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            active="password"
        >
            <Stack spacing={0.5} sx={{ mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: tokens.font.weight.bold, color: "text.primary" }}>
                    {msg("changePasswordHtmlTitle")}
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {msg("allFieldsRequired")}
                </Typography>
            </Stack>

            <Box component="form" action={url.passwordUrl} method="post">
                <input
                    type="text"
                    id="username"
                    name="username"
                    value={account.username ?? ""}
                    autoComplete="username"
                    readOnly
                    style={{ display: "none" }}
                />
                <input type="hidden" id="stateChecker" name="stateChecker" value={stateChecker} />

                {password.passwordSet && (
                    <TextField
                        id="password"
                        name="password"
                        type="password"
                        label={msg("password")}
                        autoFocus
                        autoComplete="current-password"
                        value={currentPassword}
                        onChange={event => setCurrentPassword(event.target.value)}
                        fullWidth
                        sx={{ mb: 2.5 }}
                    />
                )}

                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, columnGap: 3, rowGap: 2.5 }}>
                    <TextField
                        id="password-new"
                        name="password-new"
                        type="password"
                        label={msg("passwordNew")}
                        autoComplete="new-password"
                        value={newPassword}
                        error={newPasswordError !== ""}
                        onChange={event => {
                            setNewPassword(event.target.value);
                            if (hasNewPasswordBlurred) {
                                checkNewPassword(event.target.value);
                            }
                        }}
                        onBlur={() => {
                            setHasNewPasswordBlurred(true);
                            checkNewPassword(newPassword);
                        }}
                        fullWidth
                    />

                    <TextField
                        id="password-confirm"
                        name="password-confirm"
                        type="password"
                        label={msg("passwordConfirm")}
                        autoComplete="new-password"
                        value={newPasswordConfirm}
                        error={newPasswordConfirmError !== ""}
                        onChange={event => {
                            setNewPasswordConfirm(event.target.value);
                            if (hasNewPasswordConfirmBlurred) {
                                checkNewPasswordConfirm(event.target.value);
                            }
                        }}
                        onBlur={() => {
                            setHasNewPasswordConfirmBlurred(true);
                            checkNewPasswordConfirm(newPasswordConfirm);
                        }}
                        fullWidth
                    />
                </Box>

                <Box sx={{ pt: 4 }}>
                    <Button
                        disabled={newPasswordError !== "" || newPasswordConfirmError !== ""}
                        type="submit"
                        name="submitAction"
                        value="Save"
                        variant="contained"
                        size="large"
                    >
                        {msg("doSave")}
                    </Button>
                </Box>
            </Box>
        </Template>
    );
}
