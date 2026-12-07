---
description: Style inline content such as text, emphasis, and icons in a single centered row with the Element base class in a Termeh project.
---

# Element Module

**Element**{k} provides a base wrapper for *inline content*, *text emphasis*, *superscripts*, and *icons*, arranging children in a single centered row.

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="3rem">
    <div class="demo">
      <div class="element">
        <div class="icon is-shade">
          <!--@include: ../icon.svg-->
        </div>
        <span>Normal</span><b>Bold</b><i>Italic</i><u>Underline</u><s>Strike</s
        ><sup>Sup</sup><sub>Sub</sub><small>Small</small>
      </div>
    </div>
  </Preview>
</llm-exclude>
<!-- markdownlint-enable MD033 -->

```html
<div class="element">
  <div class="icon is-shade">
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">...</svg>
  </div>
  <span>Normal</span><b>Bold</b><i>Italic</i><u>Underline</u><s>Strike</s
  ><sup>Sup</sup><sub>Sub</sub><small>Small</small>
</div>
```

:::

## Usage

The `use-element` mixin emits the `.element`{c} class and its *child styles*.

```scss
@mixin use-element() {}
```

```scss
@include termeh.use-element();
```

::: mod
This module is registered as `element` in the Termeh *module system* and requires the `reset` module to be included first.
:::

## Children

The `.element`{c} class accepts the following *child*{u} elements:

- `b`{h}, `strong`{h}: Bold text content.
- `i`{h}, `em`{h}: Italic text content.
- `u`{h}, `ins`{h}: Underlined text content.
- `s`{h}, `del`{h}: Strikethrough text content.
- `sup`{h}: Superscript text content.
- `sub`{h}: Subscript text content.
- `small`{h}: Small text content.
- `span`{h}: Normal text content.
- `.icon`{c}: Icon element.

## Customization

Customize this module by *overriding* the values below.

::: warn
Overriding *global configuration* values *affects*{u} every component that **relies on them**!
:::

:::::: block dependencies

> This module depends on these `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `gap`{a} | `micro`{d} | Space between items and after non-final icons |
| `text`{a} | `small-size`{d} | Text size for `s`{-}, `del`{-}, `sub`{-}, `sup`{-}, and `small`{-} |
| `text`{a} | `small-weight`{d} | Text weight for `s`{-}, `del`{-}, `sub`{-}, `sup`{-}, and `small`{-} |
| `text`{a} | `strong-weight`{d} | Text weight for `b`{-} and `strong`{-} |
| `component`{a} | `weight`{d} | Base text weight |
| `component`{a} | `height`{d} | Line height of the element and its text |

::::::
