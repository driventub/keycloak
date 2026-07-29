import type { ReactNode } from "react";
import { Typography } from "@mui/material";

export function PageHeading(props: { variant?: "h4" | "h5"; title: ReactNode; description?: ReactNode; className?: string }) {
    const { variant = "h5", title, description, className } = props;

    const descriptionVariant = variant === "h4" ? "body1" : "body2";

    return (
        <div className={className}>
            <Typography variant={variant} color="text.primary">
                {title}
            </Typography>
            {description !== undefined && (
                <Typography variant={descriptionVariant} color="text.secondary" sx={{ mt: 0.5 }}>
                    {description}
                </Typography>
            )}
        </div>
    );
}
