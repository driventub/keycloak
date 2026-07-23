import type { ReactNode } from "react";
import { Stack, Button, Link } from "@mui/material";

export function FormActions(props: {
    saveLabel: ReactNode;
    cancelLabel?: ReactNode;
    saveDisabled?: boolean;
    backHref?: string;
    backLabel?: ReactNode;
}) {
    const { saveLabel, cancelLabel, saveDisabled, backHref, backLabel } = props;

    return (
        <Stack direction="row" spacing={2} alignItems="center" sx={{ pt: 4 }}>
            <Button type="submit" name="submitAction" value="Save" variant="contained" size="large" disabled={saveDisabled}>
                {saveLabel}
            </Button>
            {cancelLabel !== undefined && (
                <Button type="submit" name="submitAction" value="Cancel" variant="outlined" color="secondary" size="large">
                    {cancelLabel}
                </Button>
            )}
            {backHref !== undefined && (
                <Link href={backHref} sx={{ ml: "auto" }}>
                    {backLabel}
                </Link>
            )}
        </Stack>
    );
}
