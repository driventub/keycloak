import { useState } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { useScript } from "keycloakify/login/pages/Login.useScript";
import {
    Box,
    TextField,
    Button,
    Checkbox,
    FormControlLabel,
    Link,
    InputAdornment,
    Stack,
    Typography,
    Divider
} from "@mui/material";

export default function Login(props: PageProps<Extract<KcContext, { pageId: "login.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { social, realm, url, usernameHidden, login, auth, registrationDisabled, messagesPerField } = kcContext;

    const { msg, msgStr } = i18n;

    const [isLoginButtonDisabled, setIsLoginButtonDisabled] = useState(false);

    const webAuthnButtonId = "authenticateWebAuthnButton";

    useScript({ webAuthnButtonId, kcContext, i18n });

    const hasError = messagesPerField.existsError("username", "password");
    const fieldErrorHtml = hasError ? kcSanitize(messagesPerField.getFirstError("username", "password")) : undefined;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayMessage={!hasError}
            headerNode={msg("loginAccountTitle")}
            displayInfo={realm.password && realm.registrationAllowed && !registrationDisabled}
            infoNode={
                <Typography variant="body2" textAlign="center">
                    {msg("noAccount")} <Link href={url.registrationUrl}>{msg("doRegister")}</Link>
                </Typography>
            }
            socialProvidersNode={
                realm.password && social?.providers !== undefined && social.providers.length !== 0 ? (
                    <Stack spacing={1} sx={{ mt: 1 }}>
                        <Divider sx={{ color: "text.secondary", fontSize: 14, "&::before, &::after": { borderColor: "divider" } }}>
                            or
                        </Divider>
                        {social.providers.map(p =>
                            p.alias === "microsoft" ? (
                                <MicrosoftSignInButton key={p.alias} loginUrl={p.loginUrl} />
                            ) : (
                                <Button key={p.alias} variant="outlined" color="secondary" fullWidth href={p.loginUrl}>
                                    {p.displayName}
                                </Button>
                            )
                        )}
                    </Stack>
                ) : null
            }
        >
            {realm.password && (
                <Box
                    component="form"
                    id="kc-form-login"
                    action={url.loginAction}
                    method="post"
                    onSubmit={() => {
                        setIsLoginButtonDisabled(true);
                        return true;
                    }}
                >
                    <Stack spacing={2}>
                        {!usernameHidden && (
                            <TextField
                                id="username"
                                name="username"
                                label={
                                    !realm.loginWithEmailAllowed
                                        ? msg("username")
                                        : !realm.registrationEmailAsUsername
                                          ? msg("usernameOrEmail")
                                          : msg("email")
                                }
                                defaultValue={login.username ?? ""}
                                autoFocus
                                autoComplete="username"
                                error={hasError}
                                helperText={
                                    !usernameHidden && fieldErrorHtml ? (
                                        <span dangerouslySetInnerHTML={{ __html: fieldErrorHtml }} />
                                    ) : undefined
                                }
                                fullWidth
                            />
                        )}

                        <PasswordField
                            hasError={!!usernameHidden && hasError}
                            errorHtml={usernameHidden ? fieldErrorHtml : undefined}
                            i18n={i18n}
                        />

                        {((realm.rememberMe && !usernameHidden) || realm.resetPasswordAllowed) && (
                            <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap">
                                {realm.rememberMe && !usernameHidden && (
                                    <FormControlLabel
                                        control={<Checkbox id="rememberMe" name="rememberMe" defaultChecked={!!login.rememberMe} />}
                                        label={msg("rememberMe")}
                                    />
                                )}
                                {realm.resetPasswordAllowed && (
                                    <Link href={url.loginResetCredentialsUrl} variant="body2">
                                        {msg("doForgotPassword")}
                                    </Link>
                                )}
                            </Stack>
                        )}

                        <input type="hidden" name="credentialId" value={auth.selectedCredential} />
                        <Button
                            type="submit"
                            name="login"
                            id="kc-login"
                            variant="contained"
                            size="large"
                            fullWidth
                            disabled={isLoginButtonDisabled}
                        >
                            {msgStr("doLogIn")}
                        </Button>
                    </Stack>
                </Box>
            )}
        </Template>
    );
}

/** Microsoft's official 4-square logo mark. */
function MicrosoftLogo() {
    return (
        <svg width="18" height="18" viewBox="0 0 21 21" aria-hidden="true" focusable="false">
            <rect x="1" y="1" width="9" height="9" fill="#F25022" />
            <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
            <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
            <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
        </svg>
    );
}

/** Follows Microsoft's brand guidelines for third-party "Sign in with Microsoft" buttons. */
function MicrosoftSignInButton(props: { loginUrl: string }) {
    return (
        <Button
            href={props.loginUrl}
            fullWidth
            startIcon={<MicrosoftLogo />}
            sx={{
                justifyContent: "center",
                gap: 1,
                backgroundColor: "#ffffff",
                border: "1px solid #8c8c8c",
                color: "#5e5e5e",
                fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif",
                "&:hover": { backgroundColor: "#f3f3f3", border: "1px solid #8c8c8c" }
            }}
        >
            Sign in with Microsoft
        </Button>
    );
}

function PasswordField(props: { hasError: boolean; errorHtml?: string; i18n: I18n }) {
    const { hasError, errorHtml, i18n } = props;
    const { msg, msgStr } = i18n;

    const [showPassword, setShowPassword] = useState(false);

    return (
        <TextField
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            label={msg("password")}
            autoComplete="current-password"
            error={hasError}
            helperText={hasError && errorHtml ? <span dangerouslySetInnerHTML={{ __html: errorHtml }} /> : undefined}
            fullWidth
            slotProps={{
                input: {
                    endAdornment: (
                        <InputAdornment position="end">
                            <Button size="small" onClick={() => setShowPassword(v => !v)} sx={{ minWidth: 0 }}>
                                {msgStr(showPassword ? "hidePassword" : "showPassword")}
                            </Button>
                        </InputAdornment>
                    )
                }
            }}
        />
    );
}
