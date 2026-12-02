---
name: text
description: Write clear, readable English text for Termeh documentation, such as mixin summaries and modifier generator descriptions, following fixed sentence patterns and inline markup.
---

# Text Skill

## Instructions

The selected text is the only source. Do not read anything else.

1. Fix grammar and wording; write clear, fluent, concise English.
2. Keep text short, meaningful, and readable (usually one sentence); drop unneeded explanation.
3. For descriptions in lists and tables, use a short, information-dense phrase or sentence.
4. Preserve the existing formatting and markup exactly.
5. Change only the text, never code or other parts of the file.

## Patterns

### Mixin summary

State what the mixin emits or applies, starting with the mixin name:

- The `use-heading()` mixin applies the _heading styles_.
- The `use-grid` mixin emits the **grid class**{k} along with modifier classes for _gaps_ and _breakpoints_.
- The `use-container` mixin emits the **container class**{k} and _padding modifier classes_.

### Modifier generator

Describe each generated modifier per selected value:

- For each gap selected in `$gaps`{v}, an `is-{gap}-padded` _modifier class_ is generated.

## Output

Only the final text, with no additional commentary.
