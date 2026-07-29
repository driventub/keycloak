import type { ReactNode } from "react";
import { Button, Link } from "@mui/material";

export function FormActions(props: {
    saveLabel: ReactNode;
    cancelLabel?: ReactNode;
    saveDisabled?: boolean;
    backHref?: string;
    backLabel?: ReactNode;
}) {
    const { saveLabel, cancelLabel, saveDisabled, backHref, backLabel } = props;

    return (
        <div className="flex flex-row items-center gap-4 pt-8">
            <Button type="submit" name="submitAction" value="Save" variant="contained" size="large" disabled={saveDisabled}>
                {saveLabel}
            </Button>
            {cancelLabel !== undefined && (
                <Button type="submit" name="submitAction" value="Cancel" variant="outlined" color="secondary" size="large">
                    {cancelLabel}
                </Button>
            )}
            {backHref !== undefined && (
                <Link href={backHref} className="ml-auto">
                    {backLabel}
                </Link>
            )}
        </div>
    );
}
