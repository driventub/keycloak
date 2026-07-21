import { useState } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { useScript } from "keycloakify/login/pages/Login.useScript";
import { TextField, Button, Checkbox, FormControlLabel, Link, InputAdornment, Typography } from "@mui/material";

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
                    <div className="flex flex-col gap-2 mt-2">
                        {social.providers.map(p => (
                            <Button key={p.alias} variant="outlined" color="secondary" fullWidth href={p.loginUrl}>
                                {p.displayName}
                            </Button>
                        ))}
                    </div>
                ) : null
            }
        >
            {realm.password && (
                <form
                    id="kc-form-login"
                    action={url.loginAction}
                    method="post"
                    onSubmit={() => {
                        setIsLoginButtonDisabled(true);
                        return true;
                    }}
                >
                    <div className="flex flex-col gap-5">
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

                        <div className="flex flex-row flex-wrap items-center justify-between">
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
                        </div>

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
                    </div>
                </form>
            )}
        </Template>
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
