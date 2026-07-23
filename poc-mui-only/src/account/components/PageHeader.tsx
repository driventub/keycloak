import type { ReactNode } from "react";
import { Stack, Typography } from "@mui/material";
import { tokens } from "../../theme/tokens";

export function PageHeader(props: { title: ReactNode; description?: ReactNode }) {
    const { title, description } = props;

    return (
        <Stack spacing={0.5} sx={{ mb: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: tokens.font.weight.bold, color: "text.primary" }}>
                {title}
            </Typography>
            {description !== undefined && (
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {description}
                </Typography>
            )}
        </Stack>
    );
}
