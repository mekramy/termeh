import type MarkdownIt from "markdown-it";
import { Token } from "markdown-it";
import type { Highlighter } from "shiki";
import theme from "../theme";

export function inlineTokens(
    md: MarkdownIt,
    getHighlighter: () => Highlighter,
) {
    md.renderer.rules.strong_open = (tokens, idx) => {
        const token = tokens[idx];

        const method = hasTag(token, "k", "i");
        return method ? `<strong class="is-${method}">` : "<strong>";
    };

    md.renderer.rules.em_open = (tokens, idx) => {
        const token = tokens[idx];

        const method = hasTag(token, "u", "t");
        return method ? `<em class="is-${method}">` : "<em>";
    };

    md.renderer.rules.code_inline = (tokens, idx) => {
        const token = tokens[idx];

        // Handle arg code
        const lang = hasTag(token, "a", "d", "v", "m", "e", "-", "i", "c", "h");
        if (lang) {
            return `<code class="is-${lang}">${highlightPlaceholders(md, token.content)}</code>`;
        }

        // Handle scss
        if (hasTag(token, "scss")) {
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

function hasTag(tokens: Token, ...langs: string[]): string | null {
    const lang = tokens.attrs?.find(([key]) => langs.includes(key))?.[0];
    return lang ?? null;
}

function highlightPlaceholders(md: MarkdownIt, content: string): string {
    const PLACEHOLDER = /\{\$[\w-]+\}/g;
    const esc = md.utils.escapeHtml;
    let html = "";
    let last = 0;

    for (const match of content.matchAll(PLACEHOLDER)) {
        const index = match.index ?? 0;
        html += esc(content.slice(last, index));
        html += `<span class="tkp">${esc(match[0])}</span>`;
        last = index + match[0].length;
    }

    return html + esc(content.slice(last));
}
