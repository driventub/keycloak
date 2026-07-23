import type { PageProps } from "keycloakify/account/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import {
    Box,
    Link,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography,
    IconButton
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { PageHeader } from "../components/PageHeader";
import { FormActions } from "../components/FormActions";
import { tokens } from "../../theme/tokens";

export default function Totp(props: PageProps<Extract<KcContext, { pageId: "totp.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { totp, mode, url, messagesPerField, stateChecker } = kcContext;

    const { msg, msgStr, advancedMsg } = i18n;

    return (
        <Template kcContext={kcContext} i18n={i18n} doUseDefaultCss={doUseDefaultCss} classes={classes} active="totp">
            <PageHeader
                title={msg("authenticatorTitle")}
                description={totp.otpCredentials.length === 0 ? <>* {msg("requiredFields")}</> : undefined}
            />

            {totp.enabled && (
                <TableContainer sx={{ mb: 4 }}>
                    <Table size="small">
                        <TableHead>
                            <TableRow>
                                <TableCell>{msg("mobile")}</TableCell>
                                {totp.otpCredentials.length > 1 && <TableCell>ID</TableCell>}
                                <TableCell>{msg("configureAuthenticators")}</TableCell>
                                <TableCell align="right" />
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {totp.otpCredentials.map((credential, index) => (
                                <TableRow key={credential.id}>
                                    <TableCell>{msg("mobile")}</TableCell>
                                    {totp.otpCredentials.length > 1 && <TableCell>{credential.id}</TableCell>}
                                    <TableCell>{credential.userLabel || ""}</TableCell>
                                    <TableCell align="right">
                                        <Box component="form" action={url.totpUrl} method="post">
                                            <input type="hidden" name="stateChecker" value={stateChecker} />
                                            <input type="hidden" name="submitAction" value="Delete" />
                                            <input type="hidden" name="credentialId" value={credential.id} />
                                            <IconButton id={`remove-mobile-${index}`} type="submit" size="small" color="error">
                                                <DeleteOutlineIcon fontSize="small" />
                                            </IconButton>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {!totp.enabled && (
                <Box component="form" action={url.totpUrl} method="post" id="kc-totp-settings-form">
                    <input type="hidden" name="stateChecker" value={stateChecker} />
                    <input type="hidden" name="totpSecret" value={totp.totpSecret} />
                    {mode && <input type="hidden" name="mode" value={mode} />}

                    <Box component="ol" sx={{ m: 0, mb: 3, pl: 3, display: "flex", flexDirection: "column", gap: 2.5 }}>
                        <Box component="li">
                            <Typography variant="body2" sx={{ mb: 1 }}>
                                {msg("totpStep1")}
                            </Typography>
                            <Box component="ul" sx={{ m: 0, pl: 3, color: "text.secondary", fontSize: tokens.font.size.sm }}>
                                {totp.supportedApplications?.map(app => <li key={app}>{advancedMsg(app)}</li>)}
                            </Box>
                        </Box>

                        {mode && mode === "manual" ? (
                            <>
                                <Box component="li">
                                    <Typography variant="body2" sx={{ mb: 1 }}>
                                        {msg("totpManualStep2")}
                                    </Typography>
                                    <Typography
                                        id="kc-totp-secret-key"
                                        component="p"
                                        sx={{
                                            fontFamily: "monospace",
                                            bgcolor: "action.hover",
                                            display: "inline-block",
                                            p: 1,
                                            borderRadius: tokens.radius.sm
                                        }}
                                    >
                                        {totp.totpSecretEncoded}
                                    </Typography>
                                    <Box>
                                        <Link href={totp.qrUrl} id="mode-barcode" variant="body2">
                                            {msg("totpScanBarcode")}
                                        </Link>
                                    </Box>
                                </Box>
                                <Box component="li">
                                    <Typography variant="body2" sx={{ mb: 1 }}>
                                        {msg("totpManualStep3")}
                                    </Typography>
                                    <Box component="ul" sx={{ m: 0, pl: 3, color: "text.secondary", fontSize: tokens.font.size.sm }}>
                                        <li id="kc-totp-type">
                                            {msg("totpType")}: {msg(`totp.${totp.policy.type}`)}
                                        </li>
                                        <li id="kc-totp-algorithm">
                                            {msg("totpAlgorithm")}: {totp.policy.getAlgorithmKey()}
                                        </li>
                                        <li id="kc-totp-digits">
                                            {msg("totpDigits")}: {totp.policy.digits}
                                        </li>
                                        {totp.policy.type === "totp" ? (
                                            <li id="kc-totp-period">
                                                {msg("totpInterval")}: {totp.policy.period}
                                            </li>
                                        ) : (
                                            <li id="kc-totp-counter">
                                                {msg("totpCounter")}: {totp.policy.initialCounter}
                                            </li>
                                        )}
                                    </Box>
                                </Box>
                            </>
                        ) : (
                            <Box component="li">
                                <Typography variant="body2" sx={{ mb: 1 }}>
                                    {msg("totpStep2")}
                                </Typography>
                                <Box
                                    component="img"
                                    id="kc-totp-secret-qr-code"
                                    src={`data:image/png;base64, ${totp.totpSecretQrCode}`}
                                    alt="Figure: Barcode"
                                    sx={{ border: "1px solid", borderColor: "divider", borderRadius: tokens.radius.sm, p: 1 }}
                                />
                                <Box>
                                    <Link href={totp.manualUrl} id="mode-manual" variant="body2">
                                        {msg("totpUnableToScan")}
                                    </Link>
                                </Box>
                            </Box>
                        )}

                        <Box component="li">
                            <Typography variant="body2">{msg("totpStep3")}</Typography>
                            <Typography variant="body2" sx={{ color: "text.secondary" }}>
                                {msg("totpStep3DeviceName")}
                            </Typography>
                        </Box>
                    </Box>

                    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, columnGap: 3, rowGap: 2.5 }}>
                        <TextField
                            id="totp"
                            name="totp"
                            label={msg("authenticatorCode")}
                            required
                            autoComplete="off"
                            error={messagesPerField.existsError("totp")}
                            helperText={messagesPerField.existsError("totp") ? messagesPerField.get("totp") : undefined}
                            fullWidth
                        />

                        <TextField
                            id="userLabel"
                            name="userLabel"
                            label={msg("totpDeviceName")}
                            required={totp.otpCredentials.length >= 1}
                            autoComplete="off"
                            error={messagesPerField.existsError("userLabel")}
                            helperText={messagesPerField.existsError("userLabel") ? messagesPerField.get("userLabel") : undefined}
                            fullWidth
                        />
                    </Box>

                    <FormActions saveLabel={msgStr("doSave")} cancelLabel={msg("doCancel")} />
                </Box>
            )}
        </Template>
    );
}
