---
name: abstract
description: Write a concise abstract for a Termeh SCSS source file, based on its doc comments and implementation. The abstract summarizes the file's purpose; details are covered in the rest of the document.
---

# Abstract Skill

Write a short abstract for a Termeh SCSS module (a modular SCSS library). The abstract sits at the top of the file and summarizes what the module does: which layout, component, or class it provides and which modifiers it generates from configurable inputs (includes $colors, $gaps, $sizes, and $breakpoints). Details are covered elsewhere in the document.

## Instructions

1. Use only the selected text as the source (doc comments and implementation); do not read other files.
2. Start with the module's subject as the sentence subject (e.g. "Container provides...", "Typography styles..."). Do not repeat "Termeh" in the text.
3. State what the module does overall, then mention only the modifiers driven by user-provided inputs (e.g. colors, sizes, breakpoints). Do not list every generated modifier or class, only important ones.
4. Fix grammar and wording of any existing text, keeping it clear and fluent.
5. Do not mention mixin, function, variable, or parameter names (e.g. `$colors`); refer to them in plain words. No examples or code.
6. Keep it short (1–3 sentences) and write it as a single paragraph, with no lists, line breaks, or headings.
7. Preserve the existing formatting and original language.
8. Change nothing else in the file.

## Format (strict)

Always use exactly this style, every time:

- Subject name in bold using double underscores plus the `{k}` suffix: `__Subject__{k}`.
- Key features/options in italics using single asterisks: `*feature*`.
- HTML tags or code-like tokens in backticks followed by the `{-}` suffix: `` `<img>`{-} ``.
- Never use `**bold**` or `_italic_` forms; only `__..__{k}` and `*..*`.
- Sentence pattern: "`__Subject__{k}` applies/provides <purpose> with options for _feature_, _feature_, along with _modifiers_ modifier classes."
- Single sentence preferred; at most 3.

## Examples

**Images**{k} applies consistent styling to `<img>`{-} with options for _horizontal centering_ and _rounded_ or _circular_ corners, along with _size modifiers_ modifier classes.

**Headings**{k} apply consistent typography to HTML headings, creating a clear visual hierarchy through _font size_, _weight_, and _line height_.

**Container**{k} is a layout class that limits content width at _desktop_, _widescreen_, and _ultrawide_ breakpoints and centers it on the page.

**Button**{k} provides consistent styling for buttons with options for _colors_ and _sizes_ modifier classes.

## Output

Only the final abstract text, with no additional commentary.
