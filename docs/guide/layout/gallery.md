---
description: Arrange responsive gallery items with configurable gaps and mobile stacking in Termeh.
---

# Gallery Module

**Gallery**{k} is a responsive layout that arranges content in rows with consistent *item heights* and *spacing*, with options for *mobile stacking*, along with *gap* modifier classes.

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="2rem">
    <div class="demo">
      <div class="gallery">
        <div class="item"><img src="http://static.photos/1200x300" alt="" /></div>
        <div class="item"><img src="http://static.photos/300x900" alt="" /></div>
        <div class="item"><img src="http://static.photos/720x400" alt="" /></div>
        <div class="item"><img src="http://static.photos/320x960" alt="" /></div>
        <div class="item"><img src="http://static.photos/1000x320" alt="" /></div>
        <div class="item"><img src="http://static.photos/400x400" alt="" /></div>
        <div class="item"><img src="http://static.photos/900x500" alt="" /></div>
        <div class="item"><img src="http://static.photos/280x700" alt="" /></div>
        <div class="item"><img src="http://static.photos/1400x400" alt="" /></div>
        <div class="item"><img src="http://static.photos/500x350" alt="" /></div>
        <div class="item"><img src="http://static.photos/340x1000" alt="" /></div>
        <div class="item"><img src="http://static.photos/800x300" alt="" /></div>
        <div class="item"><img src="http://static.photos/450x900" alt="" /></div>
        <div class="item"><img src="http://static.photos/1100x360" alt="" /></div>
        <div class="item"><img src="http://static.photos/360x600" alt="" /></div>
        <div class="item"><img src="http://static.photos/600x600" alt="" /></div>
        <div class="item"><img src="http://static.photos/300x500" alt="" /></div>
        <div class="item"><img src="http://static.photos/1300x350" alt="" /></div>
        <div class="item"><img src="http://static.photos/420x800" alt="" /></div>
        <div class="item"><img src="http://static.photos/700x450" alt="" /></div>
        <div class="item"><img src="http://static.photos/260x780" alt="" /></div>
        <div class="item"><img src="http://static.photos/950x330" alt="" /></div>
        <div class="item"><img src="http://static.photos/380x520" alt="" /></div>
        <div class="item"><img src="http://static.photos/600x600" alt="" /></div>
      </div>
    </div>
  </Preview>
</llm-exclude>
<!-- markdownlint-enable MD033 -->

```html
<div class="gallery">
  <div class="item">
    <img src="http://static.photos/1200x300" />
  </div>
  <div class="item">
    <img src="http://static.photos/300x900" />
  </div>
  <div class="item">
    <img src="http://static.photos/720x400" />
  </div>
  <div class="item">
    <img src="http://static.photos/320x960" />
  </div>
  <div class="item">
    <img src="http://static.photos/1000x320" />
  </div>
  <div class="item">
    <img src="http://static.photos/400x400" />
  </div>
  <div class="item">
    <img src="http://static.photos/900x500" />
  </div>
  <div class="item">
    <img src="http://static.photos/280x700" />
  </div>
  <div class="item">
    <img src="http://static.photos/1400x400" />
  </div>
  <div class="item">
    <img src="http://static.photos/500x350" />
  </div>
  <div class="item">
    <img src="http://static.photos/340x1000" />
  </div>
  <div class="item">
    <img src="http://static.photos/800x300" />
  </div>
  <div class="item">
    <img src="http://static.photos/450x900" />
  </div>
  <div class="item">
    <img src="http://static.photos/1100x360" />
  </div>
  <div class="item">
    <img src="http://static.photos/360x600" />
  </div>
  <div class="item">
    <img src="http://static.photos/600x600" />
  </div>
  <div class="item">
    <img src="http://static.photos/300x500" />
  </div>
  <div class="item">
    <img src="http://static.photos/1300x350" />
  </div>
  <div class="item">
    <img src="http://static.photos/420x800" />
  </div>
  <div class="item">
    <img src="http://static.photos/700x450" />
  </div>
  <div class="item">
    <img src="http://static.photos/260x780" />
  </div>
  <div class="item">
    <img src="http://static.photos/950x330" />
  </div>
  <div class="item">
    <img src="http://static.photos/380x520" />
  </div>
  <div class="item">
    <img src="http://static.photos/600x600" />
  </div>
</div>
```

:::

## Usage

The `use-gallery` mixin emits the `.gallery`{c} class along with its *modifiers*.

::: signature

```scss
@mixin use-gallery($gaps: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$gaps`{v} | *[string]*{t}, *all*{t}, *null*{t} | Gaps to include in modifier classes |

```scss
@include termeh.use-gallery(("small", "medium"));
```

:::

::: mod
This module is registered as `gallery` in the Termeh *module system* and requires the `reset` module *to be included first*.
:::

## Children

The `.gallery`{c} class accepts the following *child*{u} element:

- `.item`{e}: A single gallery item.

The `.item`{c} class accepts *one of* the following *child*{u} element:

- `<img>`{e}: An image that fills the item.
- `.thumbnail`{e}: A thumbnail that fills the item.

## Modifiers

The `.gallery`{c} class supports the following *modifier*{u} classes:

- `is-gapless`{m}: Removes the gaps between items.
- `is-stackable`{m}: Stacks items vertically on mobile.

:::::: block Gap Modifiers

Each gap passed to `$gaps`{v} emits a modifier class:

- `is-{$gap}-gap`{m}: Sets the gap between gallery items to the specified value.

::: see
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::

::::::

The `.item`{c} class supports the following *modifier*{u} class:

- `is-block`{m}: Makes the item full-width with an automatic height.

## Customization

Customize this module by *overriding* the values below.

::: warn
Overriding *global configuration* values *affects*{u} every component that **relies on them**!
:::

:::::: block Dependencies

> This module depends on these `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `gap`{a} | `micro`{d} | Default gap between items |
| `gallery`{a} | `height`{d} | Item height on desktop |
| `gallery`{a} | `height-tablet`{d} | Item height on tablet |
| `gallery`{a} | `height-mobile`{d} | Item height on mobile |

::::::
