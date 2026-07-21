import type { Preview } from "@storybook/react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { muiTheme } from "../src/theme/muiTheme";
import "../src/styles/tailwind.css";

const preview: Preview = {
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i
            }
        }
    },
    decorators: [
        Story => (
            <ThemeProvider theme={muiTheme}>
                <CssBaseline />
                <Story />
            </ThemeProvider>
        )
    ]
};

export default preview;
