---
description: Build cards with sections, separators, overlays, decorators, loading state, and gap, size, and color modifier classes in a Termeh project.
---

# Card Module

**Card**{k} provides a container for sections, separators, and overlays, with options for *decorators*, *loading and overlay states*, and *gap*, *size*, and *color* modifier classes.

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="12rem">
    <div class="demo">
      <div class="card">
        <div class="section"></div>
        <div class="section is-header is-attached">
          <div class="header is-decorated is-success">
            <div class="icon is-massive thumbnail">
              <img src="/assets/image.png" alt="" />
            </div>
            <div class="headers">
              <h1>Main Title</h1>
              <h3>
                <span>Muted Subtitle</span>
                <span class="filler"></span>
                <strong>Strong Item</strong>
              </h3>
            </div>
          </div>
        </div>
        <div class="section">
          <p>Card Content:</p>
          <div class="skeleton is-block is-16-9"></div>
        </div>
        <div class="separator is-attached"></div>
        <div class="section is-footer">
          <div class="actions is-success">
            <button class="action is-iconic">
              <span class="icon"><!--@include: ../icon.svg--></span>
              <span>Accept</span>
            </button>
            <button class="action is-secondary">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  </Preview>
</llm-exclude>
<!-- markdownlint-enable MD033 -->

```html
<div class="card">
  <div class="section"></div>
  <div class="section is-header is-attached">
    <div class="header is-decorated is-success">
      <div class="icon is-massive thumbnail">
        <img src="/assets/image.png" alt="" />
      </div>
      <div class="headers">
        <h1>Main Title</h1>
        <h3>
          <span>Muted Subtitle</span>
          <span class="filler"></span>
          <strong>Strong Item</strong>
        </h3>
      </div>
    </div>
  </div>
  <div class="section">
    <p>Card Content:</p>
    <div class="skeleton is-block is-16-9"></div>
  </div>
  <div class="separator is-attached"></div>
  <div class="section is-footer">
    <div class="actions is-success">
      <button class="action is-iconic">
        <span class="icon">...</span>
        <span>Accept</span>
      </button>
      <button class="action is-secondary">Cancel</button>
    </div>
  </div>
</div>
```

:::

## Usage

The `use-card` mixin emits the `.card`{c} class along with its *modifiers*.

::: signature

```scss
@mixin use-card($colors: null, $gaps: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$colors`{v} | *[string]*{t}, *all*{t}, *null*{t} | Colors to include in color modifier classes |
| `$gaps`{v} | *[string]*{t}, *all*{t}, *null*{t} | Gaps to include in gap modifier classes |

```scss
@include termeh.use-card(("primary", "indigo"), ("small", "large"));
```

:::

::: mod
This module is registered as `card` in the Termeh *module system* and requires the `reset` module to be included first.
:::

## Children

The `.card`{c} class accepts the following *child*{u} elements:

- `.section`{e}: Represents a content block within the card.
- `.separator`{e}: Represents a thin horizontal line between sections.
- `.overlay`{e}: Represents the overlay layer that covers the card when `is-overlaid`{-} is applied.

## Modifiers

The `.card`{c} class supports the following *modifier*{u} classes:

- `is-top-decorated`{m}: Adds an accent border on the top edge and removes the top corner radius.
- `is-bottom-decorated`{m}: Adds an accent border on the bottom edge and removes the bottom corner radius.
- `is-loading`{m}: Covers the card with an overlay and a loader.
- `is-overlaid`{m}: Shows the `.overlay`{-} child. It has no effect while the card is loading.
- `is-marginless`{m}: Removes the bottom margin of the card.

:::::: block Color Modifiers

Each color passed to `$colors`{v} emits a modifier class:

- `is-{$color}`{m}: Applies the color modifier class for the specified color.

::: see
See [Default Colors](/guide/config/colors) to learn about the colors Termeh registers by default.
:::

::::::

:::::: block Gap Modifiers

Each gap passed to `$gaps`{v} emits a modifier class:

- `is-{$gap}-gap`{m}: Sets the card padding to the specified gap.

::: see
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::

::::::

:::::: block Size Modifiers

Each size in the *card sizes*{u} emits a modifier class:

- `is-{size}`{m}: Sets the card width.

::: see
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::

::::::

The `.section`{c} child supports the following *modifier*{u} classes:

- `is-header`{m}: Places the section flush with the top edge of the card.
- `is-footer`{m}: Places the section flush with the bottom edge of the card.
- `is-secondary`{m}: Uses the secondary background color.
- `is-attached`{m}: Removes the section padding.
- `top-sticky`{m}: Sticks the section to the top of the card while scrolling.
- `bottom-sticky`{m}: Sticks the section to the bottom of the card while scrolling.

## Customization

Customize this module by *overriding* the values below.

::: warn
Overriding *global configuration* values *affects*{u} every component that **relies on them**!
:::

:::::: block dependencies

> This module depends on these `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `gap`{a} | `macro`{d} | Bottom margin of the card |
| `radius`{a} | `normal`{d} | Corner radius |
| `decorator`{a} | `thickness`{d} | Decorator border and loader thickness |
| `decorator`{a} | `spinner`{d} | Loader size |
| `padding`{a} | `container`{d} | Card padding |
| `card`{a} | `opacity`{d} | Background opacity |
| ++ **Defaults To:** `var("box", "opacity")`{scss} | | |
| `card`{a} | `backdrop-filter`{d} | Backdrop filter |
| ++ **Defaults To:** `var("box", "backdrop-filter")`{scss} | | |
| `card`{a} | `shadow`{d} | Card shadow |
| ++ **Defaults To:** `var("box", "shadow")`{scss} | | |
| `card`{a} | `overlay-opacity`{d} | Overlay opacity |
| ++ **Defaults To:** `var("box", "overlay-opacity")`{scss}, `var("overlay", "opacity")`{scss} | | |
| `card`{a} | `overlay-filter`{d} | Overlay backdrop filter |
| ++ **Defaults To:** `var("box", "overlay-filter")`{scss}, `var("overlay", "filter")`{scss} | | |

> This module depends on these `value()`:

| Component | Property | Usage |
| -- | -- | -- |
| `card`{a} | `sizes`{d} | List of size names and widths |
| ++ **Defaults To:** `value("box", "sizes")`{scss} | | |

> This module depends on these `variant-for()`:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `card`{a} | `base`{a} | `foreground`{d} | Text color |
| ++ **Defaults To:** `variant-for("box", "base", "foreground")`{scss} | | | |
| `card`{a} | `base`{a} | `background`{d} | Background color |
| ++ **Defaults To:** `variant-for("box", "base", "background")`{scss} | | | |
| `card`{a} | `base`{a} | `surface`{d} | Secondary section background color |
| ++ **Defaults To:** `variant-for("box", "base", "surface")`{scss} | | | |
| `card`{a} | `base`{a} | `separator`{d} | Separator color |
| ++ **Defaults To:** `variant-for("box", "base", "separator")`{scss} | | | |
| `card`{a} | `base`{a} | `overlay-accent`{d} | Overlay loader color |
| ++ **Defaults To:** `variant-for("box", "base", "overlay-accent")`{scss} | | | |
| `card`{a} | `base`{a} | `overlay-foreground`{d} | Overlay text color |
| ++ **Defaults To:** `variant-for("box", "base", "overlay-foreground")`{scss} | | | |
| `card`{a} | `base`{a} | `overlay-background`{d} | Overlay background color |
| ++ **Defaults To:** `variant-for("box", "base", "overlay-background")`{scss} | | | |
| `component`{a} | `base`{a} | `accent`{d} | Scrollbar and decorator color |

> Each *color modifier*{u} class uses the following Termeh `variant-for()`, where `$palette`{i} is the color name:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `component`{a} | `$palette`{i} | `accent`{d} | Scrollbar, decorator, and loader color |

::::::
