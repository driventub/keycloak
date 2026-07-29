import { colors, darkColors } from "./colors";
import { typography } from "./typography";
import { radius, shadow, transition, breakpoints } from "./layout";

export { colors, darkColors, typography, radius, shadow, transition, breakpoints };

export const tokens = {
    color: colors,
    darkColor: darkColors,
    font: typography,
    radius,
    shadow,
    transition,
    breakpoints
} as const;
