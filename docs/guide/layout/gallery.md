---
description: Arrange responsive gallery items with configurable gaps and mobile stacking in Termeh.
---

# Gallery Module

> __Gaps__{data-type="gaps" title="This module supports gap modifiers"}

Termeh provides a __responsive gallery layout__ that fills each row with `.item` children. Item height changes with screen size, items can use automatic height, and the gallery can stack its items on mobile screens. Use it to display images or other content with consistent heights and spacing.

## Use Gallery

The `use-gallery` mixin emits the *__gallery class__* and *gap modifier classes*.

::: signature

```scss
@mixin use-gallery($gaps: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$gaps` | *list\<string\>*, *"all"*, *null* | Gap names to generate modifier classes for |

```scss
@include termeh.use-gallery(("small", "medium"));
```

:::

::: tip
This module is registered as `gallery` in the Termeh module system. It requires the `reset` module to be included first.
:::

::: block Demo

<!-- markdownlint-disable MD033 -->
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
</div>
```

:::

## Modifiers

Add these modifier classes to the `.gallery` element.

- `is-gapless`: Removes the gap between items.
- `is-stackable`: Stacks items vertically on mobile screens.

## Gaps

The `$gaps` parameter generates an `is-{gap}-gap` modifier class for each selected gap.

::: info
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::

## Children

### Items

Add `.item` to each direct child to make it part of the gallery. Items fill each row and use responsive heights; nested images and `.thumbnail` elements fill and crop to the item.

- `is-block`: Makes the item full-width with automatic height.

### Thumbnails

Use an image or a `.thumbnail` element inside an item for media content. It fills the item width and uses `object-fit: cover`.

## Customization

This module uses the following values. To customize it, change these values in your project configuration.

:::::: block dependencies

- Gallery module uses the following Termeh global `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `gap` | `micro` | Default gap between items |
| `gallery` | `height` | Item height on desktop |
| `gallery` | `height-tablet` | Item height on tablet |
| `gallery` | `height-mobile` | Item height on mobile |

::::::
