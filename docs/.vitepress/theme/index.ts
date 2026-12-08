import { enhanceAppWithTabs } from "vitepress-plugin-tabs/client";
import DefaultTheme from "vitepress/theme";
import { onMounted, onUnmounted } from "vue";
import Preview from "../components/Preview.vue";

import "@catppuccin/vitepress/theme/mocha/teal.css";
import "virtual:group-icons.css";
import "./alert.scss";
import "./appendix.scss";
import "./block.scss";
import "./code.scss";
import "./inline.scss";
import "./signature.scss";
import "./style.scss";
import "./table.scss";

export default {
    extends: DefaultTheme,
    enhanceApp({ app }) {
        app.component("Preview", Preview);
        enhanceAppWithTabs(app);
    },
    setup() {
        let active: HTMLElement | null = null;

        const onClick = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (target.closest("button.copy")) return;

            const code = target.closest(
                ".vp-doc .demo-container + div[class*='language-']",
            );

            if (code) {
                if (active && active !== code) {
                    active.classList.remove("is-expanded");
                }

                code.classList.toggle("is-expanded");
                active = code.classList.contains("is-expanded")
                    ? (code as HTMLElement)
                    : null;
            } else {
                active?.classList.remove("is-expanded");
                active = null;
            }
        };

        onMounted(() => document.addEventListener("click", onClick));
        onUnmounted(() => document.removeEventListener("click", onClick));
    },
};
