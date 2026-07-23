import type { Meta, StoryObj } from "../../kc.gen";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "totp.ftl" });

const meta = {
    title: "account/Totp",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithCredentials: Story = {
    args: {
        kcContext: {
            totp: {
                enabled: true,
                otpCredentials: [{ id: "1", userLabel: "Mi teléfono" }]
            }
        }
    }
};

export const SetupFlow: Story = {
    args: {
        kcContext: {
            totp: {
                enabled: false
            }
        }
    }
};

export const SetupFlowManual: Story = {
    args: {
        kcContext: {
            totp: {
                enabled: false
            },
            mode: "manual"
        }
    }
};
