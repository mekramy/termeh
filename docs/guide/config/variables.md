---
description: Default variables that Termeh registers for layout, typography and components, and how to change them.
---

# Default Variables

__Variables__{k} are the *general-purpose values*{u} that control how Termeh looks and behaves. Any value used in the UI, such as *text settings*, *border radius*, *transitions*, *container widths*, and *component options*, is read from a variable.

Because components never hard-code these values, changing the __scheme__{i} restyles every component that uses it.

Termeh already defines a default value for every variable, so the framework looks consistent out of the box. You can *change*{u} any of these values to match your design.

When a variable is set to `null`{d} or not defined, Termeh ignores it and uses the *fallback*{u} value, if one is passed to the *getter function*.

The sections below list each group of variables with its default values and what each one does.

::: tip
Define your variables __before__ you include any component module, so that components pick up your custom values.
:::

::: info
See [Variables Reference](/guide/reference/variable) for advanced usage and complete reference.
:::

## Customize

Use `define` to change a variable's value.

```scss
@include termeh.define("document", "direction", rtl);
```

Use or `override` to change it for a __specific scheme__.

```scss
@include termeh.override("global", "document", "direction", ltr);
```

## Document

```scss
@include termeh.define("document", "direction", ltr);
@include termeh.define("document", "min-width", 300px);
@include termeh.define("document", "scroll-width", 0.75rem);
```

- `direction`{m} *direction*{t} - Text direction of the document.
- `min-width`{m} *length*{t} - Minimum page width.
- `scroll-width`{m} *length*{t} - Scrollbars width.

## Spacing

```scss
@include termeh.define("gap", "micro", 0.5em);
@include termeh.define("gap", "macro", 1.8rem);
```

- `micro`{m} *length*{t} - Small gap between related components.
- `macro`{m} *length*{t} - Large gap between layout sections.

## Padding

```scss
@include termeh.define("padding", "control", 1.2em);
@include termeh.define("padding", "container", 1.6em);
@include termeh.define("padding", "section", 2.2em);
```

- `control`{m} *length*{t} - Padding for inline controls.
- `container`{m} *length*{t} - Padding for containers.
- `section`{m} *length*{t} - Padding for sections.

## Border Radius

```scss
@include termeh.define("radius", "normal", 2px);
@include termeh.define("radius", "circle", 50%);
@include termeh.define("radius", "rounded", 290486px);
```

- `normal`{m} *length*{t} - Default corner radius.
- `circle`{m} *length*{t} - Fully circular corners.
- `rounded`{m} *length*{t} - Pill-shaped corners.

## Line Heights

```scss
@include termeh.define("line-height", "normal", 1.6em);
@include termeh.define("line-height", "medium", 1.4em);
@include termeh.define("line-height", "large", 1.2em);
```

- `normal`{m} *length*{t} - Default line height for normal text.
- `medium`{m} *length*{t} - Line height for medium text.
- `large`{m} *length*{t} - Line height for large text.

## Text

```scss
@include termeh.define("text", "font-family", ("Segoe UI", Verdana));
@include termeh.define("text", "font-size", 14px);
@include termeh.define("text", "font-weight", normal);
@include termeh.define("text", "mono-family", monospace);
@include termeh.define("text", "mono-size", 1rem);
@include termeh.define("text", "mono-weight", normal);
@include termeh.define("text", "small-size", 0.875em);
@include termeh.define("text", "small-weight", 500);
@include termeh.define("text", "strong-weight", bold);
@include termeh.define("text", "decorated-weight", normal);
```

- `font-family`{m} *string*{t} - Main font family stack.
- `font-size`{m} *length*{t} - Main font size.
- `font-weight`{m} *number*{t} - Main font weight.
- `mono-family`{m} *string*{t} - Monospace font family stack.
- `mono-size`{m} *length*{t} - Monospace font size.
- `mono-weight`{m} *number*{t} - Monospace font weight.
- `small-size`{m} *length*{t} - Size of small text.
- `small-weight`{m} *number*{t} - Weight of small text.
- `strong-weight`{m} *number*{t} - Weight of strong text.
- `decorated-weight`{m} *number*{t} - Weight of decorated text.

## Transitions

```scss
@include termeh.define("transition", "ease", ease);
@include termeh.define("transition", "duration", 250ms);
@include termeh.define("transition", "delay", 100ms);
```

- `ease`{m} *string*{t} - Default easing function.
- `duration`{m} *duration*{t} - Default animation duration.
- `delay`{m} *duration*{t} - Delay for staggered animations.

## Decorators

```scss
@include termeh.define("decorator", "thickness", 2px);
@include termeh.define("decorator", "spinner", 2em);
```

- `thickness`{m} *length*{t} - Thickness of decorative lines.
- `spinner`{m} *length*{t} - Size of overlaid loading spinners.

## Overlay

```scss
@include termeh.define("overlay", "opacity", 0.75);
@include termeh.define("overlay", "filter", none);
```

- `opacity`{m} *number*{t} - Background opacity of overlays.
- `filter`{m} *string*{t} - Backdrop filter for overlays.

## Containers

Maximum container widths at each breakpoint.

```scss
@include termeh.define("container", "desktop", 960px);
@include termeh.define("container", "widescreen", 1200px);
@include termeh.define("container", "ultrawide", 1500px);
```

- `desktop`{m} *length*{t} - Maximum width on desktop.
- `widescreen`{m} *length*{t} - Maximum width on widescreen displays.
- `ultrawide`{m} *length*{t} - Maximum width on ultrawide displays.

## Gallery

Settings for image galleries and similar grid layouts.

```scss
@include termeh.define("gallery", "height", 300px);
@include termeh.define("gallery", "height-tablet", 200px);
@include termeh.define("gallery", "height-mobile", 100px);
```

- `height`{m} *length*{t} - Default row height.
- `height-tablet`{m} *length*{t} - Row height on tablets.
- `height-mobile`{m} *length*{t} - Row height on mobile devices.

## Grid

Settings for grid layouts, including column units.

```scss
@include termeh.define("grid", "units", (5 12));
```

- `units`{m} *list\<number\>*{t} - Column units for the grid layout.

## Inputs

Shared settings for form inputs, checkboxes, and related elements.

```scss
@include termeh.define("input", "height", 2.8em);
@include termeh.define("input", "checkbox", 1.3em);
@include termeh.define("input", "legend-size", 0.875em);
@include termeh.define("input", "legend-weight", 600);
@include termeh.define("input", "placeholder-size", 0.875em);
@include termeh.define("input", "placeholder-weight", 600);
@include termeh.define("input", "disabled-opacity", 0.45);
```

- `height`{m} *length*{t} - Height of input fields.
- `checkbox`{m} *length*{t} - Size of checkboxes and radio buttons.
- `legend-size`{m} *length*{t} - Font size of fieldset legends.
- `legend-weight`{m} *number*{t} - Font weight of fieldset legends.
- `placeholder-size`{m} *length*{t} - Font size of placeholder text.
- `placeholder-weight`{m} *number*{t} - Font weight of placeholder text.
- `disabled-opacity`{m} *number*{t} - Opacity of disabled inputs.

## Components

Shared settings for buttons, links, badges, and similar components.

```scss
@include termeh.define("component", "weight", 500);
@include termeh.define("component", "height", 2.2em);
@include termeh.define("component", "v-padding", 0);
@include termeh.define("component", "h-padding", 1.2em);
@include termeh.define("component", "meta-size", 0.9em);
@include termeh.define("component", "meta-weight", 600);
@include termeh.define("component", "light-opacity", 0.4);
@include termeh.define("component", "action-opacity", 0.85);
@include termeh.define("component", "button-opacity", 1);
@include termeh.define("component", "skeleton-opacity", 0.3);
@include termeh.define("component", "outline-opacity", 0.2);
@include termeh.define("component", "disabled-opacity", 0.45);
@include termeh.define("component", "skeleton-ratios", ((4 3), (16 9)));
```

- `weight`{m} *number*{t} - Font weight.
- `height`{m} *length*{t} - Height.
- `v-padding`{m} *length*{t} - Vertical padding.
- `h-padding`{m} *length*{t} - Horizontal padding.
- `meta-size`{m} *length*{t} - Size of meta-like text (meta, tag, action, breadcrumb, ...).
- `meta-weight`{m} *number*{t} - Weight of meta-like text (meta, tag, action, breadcrumb, ...).
- `light-opacity`{m} *number*{t} - Opacity of tags.
- `action-opacity`{m} *number*{t} - Opacity of actions.
- `button-opacity`{m} *number*{t} - Opacity of buttons.
- `skeleton-opacity`{m} *number*{t} - Opacity of skeleton placeholders.
- `outline-opacity`{m} *number*{t} - Opacity of focused outlines.
- `disabled-opacity`{m} *number*{t} - Opacity of disabled components.
- `skeleton-ratios`{m} *list\<tuple\>*{t} - Aspect ratios of skeleton blocks, each defined as a tuple of width and height.

## Boxes

Defaults for cards, modals, and other box-like components.

```scss
@include termeh.define("box", "opacity", 1);
@include termeh.define("box", "backdrop-filter", none);
@include termeh.define("box", "overlay-opacity", null);
@include termeh.define("box", "overlay-filter", null);
@include termeh.define(
  "box",
  "shadow",
  (
    termeh.soft-shadow(0, 1px, 1px, termeh.color("shade")),
    termeh.soft-shadow(0, -1px, 1px, termeh.color("shade")),
    termeh.soft-shadow(0, 3px, 3px, termeh.color("shade"))
  )
);
@include termeh.define(
  "box",
  "sizes",
  ("small" 22em, "normal" 26em, "medium" 36em)
);
```

- `opacity`{m} *number*{t} - Background opacity of boxes.
- `backdrop-filter`{m} *string*{t} - Backdrop filter of boxes.
- `overlay-opacity`{m} *number*{t} - Opacity of box overlays.
- `overlay-filter`{m} *string*{t} - Filter of box overlays.
- `shadow`{m} *list*{t} - Box-Shadow of boxes.
- `sizes`{m} *list\<tuple\>*{t} - Available box sizes, each defined as a tuple of name and size.
