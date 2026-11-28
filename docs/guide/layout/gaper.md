---
description: Arrange Termeh layout children in flexible rows or columns with spacing and responsive modifiers.
---

# Gaper Module

> __Gaps__{data-type="gaps" title="This module supports gap modifiers"}
> __Responsive__{data-type="responsive" title="This module supports responsive modifiers"}

Termeh provides a __gaper layout__ that places children in a row with space between them and can stack them in a column. It supports `.filler`, `.divider`, and `.gutter` children, alignment, distribution, gap, and responsive modifier classes.

## Use Gaper

The `use-gaper` mixin emits the *__gaper class__* and its *gap* and *responsive modifier classes*.

::: signature

```scss
@mixin use-gaper($gaps: null, $breakpoints: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$gaps` | *list\<string\>*, *"all"*, *null* | Gap names to generate modifier classes for |
| `$breakpoints` | *list\<string\>*, *"all"*, *null* | Breakpoint names to generate modifier classes for |

```scss
@include termeh.use-gaper();
```

:::

::: tip
This module is registered as `gaper` in the Termeh module system. It requires the `reset` module to be included first.
:::

::: block Demo

<!-- markdownlint-disable MD033 -->
<Preview height="3rem">
  <div class="demo">
    <div class="gaper is-auto">
      <div class="placeholder is-shade">Child</div>
      <div class="placeholder is-primary filler">Filler</div>
      <div class="divider"></div>
      <div class="placeholder is-shade">Child</div>
      <div class="gutter"></div>
      <div class="placeholder is-shade">Child</div>
    </div>
  </div>
</Preview>
<!-- markdownlint-enable MD033 -->

```html
<div class="gaper is-auto">
  <div>Child</div>
  <div class="filler">Filler</div>
  <div class="divider"></div>
  <div>Child</div>
  <div class="gutter"></div>
  <div>Child</div>
</div>
```

:::

## Modifiers

Add these modifier classes to the `.gaper` element.

- `is-auto`: Applies the layout gap property between children.
- `is-gapless`: Removes the spacing between children.
- `is-stacked`: Arranges children in a column.
- `is-stacked-reverse`: Arranges children in a reversed column.

## Alignment and Justification

Use the following modifier class patterns to set alignment and distribution.

- `is-{name}-aligned`: Sets the vertical alignment of children.
- `is-{name}-justified`: Sets the horizontal distribution of children.

::: alert
Available aligns are `stretch`, `start`, `end`, `center`, and `baseline`.
:::

::: alert
Available justifies are `start`, `end`, `center`, `space-between`, `space-around`, and `space-evenly`.
:::

## Gaps

The `$gaps` parameter generates `is-{gap}-gap` modifier classes from the gap names registered in your Termeh configuration. With `is-auto`, the class sets the layout gap; otherwise, it sets the spacing around `.divider` and `.gutter` children.

::: info
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::

## Responsive Modifiers

The `$breakpoints` parameter generates responsive modifier classes for selected breakpoints. Use `is-{breakpoint}-stacked` or `is-{breakpoint}-stacked-reverse` to change the direction, and `is-{breakpoint}-{name}-aligned` or `is-{breakpoint}-{name}-justified` to change alignment or distribution.

::: alert
Available breakpoints are `until-ultrawide`, `until-widescreen`, `until-desktop`, `tablet`, `desktop`, `widescreen`, `ultrawide`, `mobile`, `tablet-only`, `desktop-only`, and `widescreen-only`.
:::

## Children

### Filler

Add `.filler` to a child to make it grow and fill the remaining space.

### Divider

Add `.divider` to an empty child to render a separator line.

### Gutter

Add `.gutter` to an empty child to create spacing without a visible separator. It is only available when `is-auto` is not used.

## Customization

This module uses the following values. To customize it, change these values in your project configuration.

:::::: block dependencies

- Gaper module uses the following Termeh global `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `gap` | `micro` | Default space between items |

- Gaper module uses the following Termeh `variant()`:

| Palette | Variant | Usage |
| -- | -- | -- |
| `base` | `separator` | Background color of `.divider` |

::::::
