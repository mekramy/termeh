---
description: Default text size scale that Termeh registers for headings, text helpers and component size modifiers, and how to change it.
---

# Default Text Sizes

__Sizes__{k} are the *dimension values*{u} shared by elements and components. They control the *font size*{u} of *headings* and *text helpers*, and the *dimensions*{u} of components such as *buttons*, *tags*, *icons*, and *avatars*. Termeh generates modifiers like `is-small`{d} from them.

Using one shared scale keeps element sizes consistent across your whole interface.

Because components never hard-code size values, changing the __scheme__{i} restyles every component that uses it.

Termeh already defines a default size scale from *small*{u} to *massive*{u}, so you can start without any setup. You can *change* any of these values or *add* your own sizes to match your design.

::: tip
Define your sizes __before__ you include any component module, so that components pick up your custom values.
:::

::: info
See [Size Reference](/guide/reference/size) for advanced usage and complete reference.
:::

## Default Values

The following sizes are defined by default. All of them use the `em`{d} unit, so they scale with the font size around them.

```scss
@include termeh.define-size("small", 0.8em);
@include termeh.define-size("normal", 1em);
@include termeh.define-size("medium", 1.25em);
@include termeh.define-size("large", 1.5em);
@include termeh.define-size("big", 2em);
@include termeh.define-size("huge", 2.5em);
@include termeh.define-size("massive", 3em);
```

- `normal`{m} - Default *font size* for `<h6>`{-}.
- `medium`{m} - Default *font size* for `<h5>`{-}.
- `large`{m} - Default *font size* for `<h4>`{-}.
- `big`{m} - Default *font size* for `<h3>`{-}.
- `huge`{m} - Default *font size* for `<h2>`{-}.
- `massive`{m} - Default *font size* for `<h1>`{-}.

## Customize

Use `define-size` to *change* the value of a default size or *add* a new one.

```scss
@include termeh.define-size("normal", 1.0625em);
@include termeh.define-size("giant", 4em);
```

Use `override-size` to *change* a value only for a __specific scheme__.

```scss
@include termeh.override-size("compact", "normal", 0.9em);
```
