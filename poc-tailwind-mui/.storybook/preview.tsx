import type { Preview } from "@storybook/react";
import { ColorModeProvider } from "../src/theme/ColorMode";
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
    decorators: [Story => <ColorModeProvider><Story /></ColorModeProvider>]
};

export default preview;
