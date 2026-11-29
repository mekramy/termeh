import type MarkdownIt from "markdown-it";
import { Token } from "markdown-it";
import type { Highlighter } from "shiki";
import theme from "../theme";

export function inlineCode(md: MarkdownIt, getHighlighter: () => Highlighter) {
    md.renderer.rules.code_inline = (tokens, idx) => {
        const token = tokens[idx];

        // Handle arg code
        const lang = isLang(
            token,
            "arg",
            "val",
            "var",
            "mod",
            "inline",
            "iter",
        );
        if (lang) {
            return `<code class="is-${lang}">${md.utils.escapeHtml(token.content)}</code>`;
        }

        // Handle scss
        if (isLang(token, "scss")) {
            const html = getHighlighter().codeToHtml(token.content, {
                lang: "sass",
                themes: theme as never,
                defaultColor: false,
            });
            const code = html.match(/<code\b[^>]*>([\s\S]*?)<\/code>/);

            return `<code class="vp-code is-scss">${
                code ? code[1] : md.utils.escapeHtml(token.content)
            }</code>`;
        }

        return `<code>${md.utils.escapeHtml(token.content)}</code>`;
    };
}

function isLang(tokens: Token, ...langs: string[]): string | null {
    const lang = tokens.attrs?.find(([key]) => langs.includes(key))?.[0];
    return lang ?? null;
}
