import type { PageProps } from "keycloakify/account/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import {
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
import { FormActions } from "../../components/FormActions";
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
                <TableContainer className="mb-8">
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
                                        <form action={url.totpUrl} method="post">
                                            <input type="hidden" name="stateChecker" value={stateChecker} />
                                            <input type="hidden" name="submitAction" value="Delete" />
                                            <input type="hidden" name="credentialId" value={credential.id} />
                                            <IconButton id={`remove-mobile-${index}`} type="submit" size="small" color="error">
                                                <DeleteOutlineIcon fontSize="small" />
                                            </IconButton>
                                        </form>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {!totp.enabled && (
                <form action={url.totpUrl} method="post" id="kc-totp-settings-form">
                    <input type="hidden" name="stateChecker" value={stateChecker} />
                    <input type="hidden" name="totpSecret" value={totp.totpSecret} />
                    {mode && <input type="hidden" name="mode" value={mode} />}

                    <ol className="m-0 mb-6 pl-6 flex flex-col gap-5 list-decimal">
                        <li>
                            <Typography variant="body2" sx={{ mb: 1 }}>
                                {msg("totpStep1")}
                            </Typography>
                            <Typography component="ul" variant="body2" sx={{ m: 0, pl: 3, color: "text.secondary" }}>
                                {totp.supportedApplications?.map(app => <li key={app}>{advancedMsg(app)}</li>)}
                            </Typography>
                        </li>

                        {mode && mode === "manual" ? (
                            <>
                                <li>
                                    <Typography variant="body2" sx={{ mb: 1 }}>
                                        {msg("totpManualStep2")}
                                    </Typography>
                                    <Typography
                                        id="kc-totp-secret-key"
                                        component="p"
                                        className="inline-block"
                                        sx={{ fontFamily: "monospace", bgcolor: "action.hover", p: 1, borderRadius: tokens.radius.sm }}
                                    >
                                        {totp.totpSecretEncoded}
                                    </Typography>
                                    <div>
                                        <Link href={totp.qrUrl} id="mode-barcode" variant="body2">
                                            {msg("totpScanBarcode")}
                                        </Link>
                                    </div>
                                </li>
                                <li>
                                    <Typography variant="body2" sx={{ mb: 1 }}>
                                        {msg("totpManualStep3")}
                                    </Typography>
                                    <Typography component="ul" variant="body2" sx={{ m: 0, pl: 3, color: "text.secondary" }}>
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
                                    </Typography>
                                </li>
                            </>
                        ) : (
                            <li>
                                <Typography variant="body2" sx={{ mb: 1 }}>
                                    {msg("totpStep2")}
                                </Typography>
                                <img
                                    id="kc-totp-secret-qr-code"
                                    src={`data:image/png;base64, ${totp.totpSecretQrCode}`}
                                    alt="Figure: Barcode"
                                    className="border border-border rounded p-2"
                                />
                                <div>
                                    <Link href={totp.manualUrl} id="mode-manual" variant="body2">
                                        {msg("totpUnableToScan")}
                                    </Link>
                                </div>
                            </li>
                        )}

                        <li>
                            <Typography variant="body2">{msg("totpStep3")}</Typography>
                            <Typography variant="body2" sx={{ color: "text.secondary" }}>
                                {msg("totpStep3DeviceName")}
                            </Typography>
                        </li>
                    </ol>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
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
                    </div>

                    <FormActions saveLabel={msgStr("doSave")} cancelLabel={msg("doCancel")} />
                </form>
            )}
        </Template>
    );
}
