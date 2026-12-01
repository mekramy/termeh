---
outline: deep
description: API reference for Termeh UI mixins, including spacing, interaction states, loaders, overlays, direction helpers, transitions, and scrollbars.
---

# UI Mixins

Termeh provides __UI mixins__{k} for the shared details of interface components, including *resetting controls*, *blocking interaction*, *showing loaders and overlays*, *handling focus and direction*, and *styling scrollbars*.

Mixins are included inside component rules, so browser-specific declarations are written once and reused everywhere.

Mixins read __theme variables__{k}, allowing components to adapt automatically to the *active scheme*, *direction*, and *transition* settings.

## Reset

Removes the __native appearance__ of an element and resets its *box styles*, *outline*, *margin*, *padding*, *shadow* and *background*. It also makes the element inherit its *font* and *text color*.

::: signature

```scss
@mixin reset() {}
```

```scss
.icon-button {
  @include termeh.reset();
  cursor: pointer;
}
```

:::

## Control

Creates a __base style__ for interactive controls. It extends the `reset`, *removes outlines* and *blocks interaction when the control is disabled*.

::: signature

```scss
@mixin control() {}
```

```scss
.button {
  @include termeh.control();
  padding: termeh.control-padding();
}
```

:::

## Locked

Blocks *pointer events* and *text selection*, and *sets the default cursor*. Use it when content remains visible but cannot be interacted with.

::: signature

```scss
@mixin locked() {}
```

```scss
.panel {
  @include termeh.locked();
}
```

:::

## Unselectable

Prevents *text selection* in the element.

::: signature

```scss
@mixin unselectable() {}
```

```scss
.toolbar {
  @include termeh.unselectable();
}
```

:::

## Selectable

Allows *auto text selection* on click in the element.

::: signature

```scss
@mixin selectable() {}
```

```scss
.value {
  @include termeh.selectable();
}
```

:::

## Overflow Touch

Turns on *momentum scrolling* on iOS devices for a scrollable element.

::: signature

```scss
@mixin overflow-touch() {}
```

```scss
.drawer_body {
  overflow: auto;
  @include termeh.overflow-touch();
}
```

:::

## Marged

Applies styles to every element except the `:last-child` and `.is-marginless`.

::: signature

```scss
@mixin marged($exclude...) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$exclude`{v} | *...string*{t} | Extra selectors to exclude |

```scss
.card {
  @include termeh.marged(".is-attached") {
    margin-bottom: 1rem;
  }
}
```

:::

## Padded

Applies styles to every element that is not marked `.is-paddingless`.

::: signature

```scss
@mixin padded($exclude...) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$exclude`{v} | *...string*{t} | Extra selectors to exclude |

```scss
.panel {
  @include termeh.padded() {
    padding: 1.5rem;
  }
}
```

:::

## Gapped

Applies styles to every element that is not marked `.is-gapless`.

::: signature

```scss
@mixin gapped($exclude...) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$exclude`{v} | *...string*{t} | Extra selectors to exclude |

```scss
.toolbar {
  display: flex;

  @include termeh.gapped() {
    gap: 0.75rem;
  }
}
```

:::

## Scrollbar

Styles the *WebKit scrollbar*, including its *track* and *thumb*.

::: signature

```scss
@mixin scrollbar($width, $track: null, $thumb: null, $thumb-hover: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$width`{v} | *var\<length\>*{t}, *length*{t} | Scrollbar width |
| `$track`{v} | *var\<color\>*{t}, *color*{t} | Track color |
| `$thumb`{v} | *var\<color\>*{t}, *color*{t} | Thumb color |
| `$thumb-hover`{v} | *var\<color\>*{t}, *color*{t} | Thumb color on hover |

```scss
.sidebar {
  overflow: auto;
  @include termeh.scrollbar(
    6px, #f5f5f5, #b0b0b0, termeh.color("primary")
  );
}
```

:::

## Scroll Color

Sets the WebKit scrollbar *thumb color* on hover.

::: signature

```scss
@mixin scroll-color($color) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$color`{v} | *var\<color\>*{t}, *color*{t} | Thumb color on hover |

```scss
.sidebar.is-success {
  @include termeh.scroll-color(termeh.color("success"));
}
```

:::

## Spinner

Draws an absolutely positioned *spinning circle* using a border and the `spin` animation.

::: signature

```scss
@mixin spinner($size, $color, $thickness) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$size`{v} | *var\<length\>*{t}, *length*{t} | Circle width and height |
| `$color`{v} | *var\<color\>*{t}, *color*{t} | Border color |
| `$thickness`{v} | *var\<length\>*{t}, *length*{t} | Border thickness |

```scss
.page-loader {
  @include termeh.spinner(2rem, termeh.color("primary"), 2px);
}
```

:::

## Spinner Color

Changes the *color* of a spinner created by `spinner`.

::: signature

```scss
@mixin spinner-color($color) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$color`{v} | *var\<color\>*{t}, *color*{t} | Spinner border color |

```scss
.page-loader.is-success {
  @include termeh.spinner-color(termeh.color("success"));
}
```

:::

## Loader

Shows a *centered spinner* on the element's `::after` pseudo-element and establishes a relative positioning context.

::: signature

```scss
@mixin loader($size, $color, $thickness) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$size`{v} | *var\<length\>*{t}, *length*{t} | Spinner width and height |
| `$color`{v} | *var\<color\>*{t}, *color*{t} | Spinner border color |
| `$thickness`{v} | *var\<length\>*{t}, *length*{t} | Spinner border thickness |

```scss
.button.is-loading {
  @include termeh.loader(1rem, white, 2px);
}
```

:::

## Loader Color

Changes the *spinner color* on the `::after` pseudo-element created by `loader`.

::: signature

```scss
@mixin loader-color($color) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$color`{v} | *var\<color\>*{t}, *color*{t} | Spinner border color |

```scss
.button.is-loading.is-success {
  @include termeh.loader-color(termeh.variant("success", "foreground"));
}
```

:::

## Overlay

Covers the element with a *translucent layer* through its `::before` pseudo-element and applies a *backdrop filter*.

::: signature

```scss
@mixin overlay($background, $opacity, $filter) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$background`{v} | *var\<color\>*{t}, *color*{t} | Layer color |
| `$opacity`{v} | *var\<number\>*{t}, *number*{t} | Opacity from `0`{d} to `1`{d} |
| `$filter`{v} | *var\<filter\>*{t}, *filter*{t} | Backdrop filter |

```scss
.dimmer {
  @include termeh.overlay(#ffffff, 0.6, blur(4px));
}
```

:::

## Is Ltr

Applies styles when the *document direction* is `ltr`{d}, and also inside elements marked `.is-ltr`.

::: signature

```scss
@mixin is-ltr() {}
```

```scss
.menu-item {
  @include termeh.is-ltr() {
    padding-left: 1rem;
  }
}
```

:::

:::::: block dependencies

__»__{k} This mixin uses the following Termeh `value()`{i}:

| Component | Property | Usage |
| -- | -- | -- |
| `document`{a} | `direction`{d} | The text direction of the document |

::::::

## Is Rtl

Applies styles when the *document direction* is `rtl`{d}, and also inside elements marked `.is-rtl`.

::: signature

```scss
@mixin is-rtl() {}
```

```scss
.menu-item {
  @include termeh.is-rtl() {
    padding-right: 1rem;
  }
}
```

:::

:::::: block dependencies

__»__{k} This mixin uses the following Termeh `value()`{i}:

| Component | Property | Usage |
| -- | -- | -- |
| `document`{a} | `direction`{d} | The text direction of the document |

::::::

## Is Invalid

Applies styles when the element matches `:invalid` or `.is-failed`, or when it is inside an *invalid ancestor*{u}.

::: signature

```scss
@mixin is-invalid() {}
```

```scss
.field {
  @include termeh.is-invalid() {
    border-color: #d32f2f;
  }
}
```

:::

## Is Disabled

Applies styles when the element or one of *its ancestors*{u} matches `:disabled` or `.is-disabled`.

::: signature

```scss
@mixin is-disabled() {}
```

```scss
.button {
  @include termeh.is-disabled() {
    opacity: 0.5;
  }
}
```

:::

## Is Focused

Applies styles for *visible keyboard focus* while the element and its ancestors are not *disabled*{u}, *loading*{u} or *inert*{u}.

::: signature

```scss
@mixin is-focused($exclude...) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$exclude`{v} | *...string*{t} | Extra selectors that must not match the element itself |

```scss
.button {
  @include termeh.is-focused() {
    box-shadow: 0 0 0 2px #1976d2;
  }
}
```

:::

## Is Field Focused

Applies styles when a composite field or one of its descendants has *visible focus*{u}, *focus-within*{u}, or an *open picker*{u}.

It also excludes *disabled*{u}, *loading*{u} or *inert*{u} states.

::: signature

```scss
@mixin is-field-focused($exclude...) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$exclude`{v} | *...string*{t} | Extra selectors that must not match the element itself |

```scss
.input,
select {
  @include termeh.is-field-focused() {
    border-color: #1976d2;
  }
}
```

:::

## Control Padding

Returns the component control padding as a __padding value pair__.

::: signature

```scss
@function control-padding() {}
```

```scss
.button {
  padding: termeh.control-padding();
}
```

:::

:::::: block dependencies

__»__{k} This mixin uses the following Termeh `var()`{i}:

| Component | Property | Usage |
| -- | -- | -- |
| `component`{a} | `v-padding`{d} | vertical padding |
| `component`{a} | `h-padding`{d} | horizontal padding |

::::::

## Inline Padding

Returns padding for inline elements: *half of the control's vertical padding* and the *full control's horizontal padding*.

::: signature

```scss
@function inline-padding() {}
```

```scss
.pill {
  padding: termeh.inline-padding();
  border-radius: 999px;
}
```

:::

:::::: block dependencies

__»__{k} This mixin uses the following Termeh `var()`{i}:

| Component | Property | Usage |
| -- | -- | -- |
| `padding`{a} | `control`{d} | padding value |

::::::

## Transition

Sets a *transition*{u} for the given properties using the theme *easing* and *duration*.

::: signature

```scss
@mixin transition($fields...) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$fields`{v} | *...string*{t} | Properties to transition |

```scss
.button {
  @include termeh.transition(background-color, color);
}
```

:::

:::::: block dependencies

__»__{k} This mixin uses the following Termeh `var()`{i}:

| Component | Property | Usage |
| -- | -- | -- |
| `transition`{a} | `ease`{d} | easing function |
| `transition`{a} | `duration`{d} | transition duration |

::::::

## Delayed Transition

Sets a *transition*{u} using the theme *easing*, *duration* and *delay*.

::: signature

```scss
@mixin delayed-transition($fields...) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$fields`{v} | *...string*{t} | Properties to transition |

```scss
.tooltip {
  @include termeh.delayed-transition(opacity, visibility);
}
```

:::

:::::: block dependencies

__»__{k} This mixin uses the following Termeh `var()`{i}:

| Component | Property | Usage |
| -- | -- | -- |
| `transition`{a} | `ease`{d} | easing function |
| `transition`{a} | `duration`{d} | transition duration |
| `transition`{a} | `delay`{d} | transition delay |

::::::

## Disabled

Styles an element as *disabled*{u}. It blocks *user selection* and *pointer events*, and sets *opacity*, *text*, *background* and *border* colors.

::: signature

```scss
@mixin disabled($color, $background, $border, $opacity) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$color`{v} | *var\<color\>*{t}, *color*{t}, *null*{t} | Disabled text color |
| `$background`{v} | *var\<color\>*{t}, *color*{t}, *null*{t} | Disabled background color |
| `$border`{v} | *var\<color\>*{t}, *color*{t}, *null*{t} | Disabled border color |
| `$opacity`{v} | *var\<number\>*{t}, *number*{t}, *null*{t} | Disabled opacity |

```scss
.button:disabled {
  @include termeh.disabled(#9e9e9e, #eeeeee, null, 0.7);
}
```

:::

## Selection

Styles *selected text*{u} with the *text* and *background* colors of a __defined palette color__.

::: signature

```scss
@mixin selection($name) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$name`{v} | *string*{t} | Palette color name |

```scss
.article {
  @include termeh.selection("primary");
}
```

:::

::: error
Throw error if `$name` is not a *string*{t} or *not a defined palette*.
:::

:::::: block dependencies

__»__{k} This mixin uses the following Termeh `color()`{i}:

| Palette | Usage |
| -- | -- |
| `$name`{v} | Background color of selection area |

__»__{k} This mixin uses the following Termeh `variant()`{i}:

| Palette | Variant | Usage |
| -- | -- | -- |
| `$name`{v} | `foreground`{d} | Foreground color of selection area |

::::::

## Scrollable

Styles the WebKit scrollbar using theme values for *width*, *track* and *thumb*. The caller *supplies the thumb hover color*.

::: signature

```scss
@mixin scrollable($color) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$color`{v} | *var\<color\>*{t}, *color*{t} | Thumb color on hover |

```scss
.sidebar {
  overflow: auto;
  @include termeh.scrollable(termeh.color("primary"));
}
```

:::

:::::: block dependencies

__»__{k} This mixin uses the following Termeh `var()`{i}:

| Component | Property | Usage |
| -- | -- | -- |
| `document`{a} | `scroll-width`{d} | width of scroll |

__»__{k} This mixin uses the following Termeh `variant-for()`{i}:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `scroll`{a} | `base`{a} | `track`{d} | track background |
| ++ `variant("base", "surface")`{scss} | | | |
| `scroll`{a} | `base`{a} | `thumb`{d} | thumb background |
| ++ `variant("base", "separator")`{scss} | | | |

::::::
