---
description: Minimum supported browser versions for Termeh and the CSS features it relies on, with the priority of each feature.
---

# Browser Support

Termeh suggest use **last versions**{i} of *modern browsers*{u} for the *best experience*. Minimum supported versions are listed below:

- Chrome **88+**{i} (*January 2021*)
- Edge **88+**{i} (*January 2021*)
- Firefox **84+**{i} (*December 2020*)
- Safari **14.1+**{i} (*April 2021*)
- iOS Safari **14.5+**{i} (*April 2021*)
- Opera **74+**{i} (*March 2021*)
- Samsung Internet **15+**{i} (*April 2021*)
- Chrome for Android **88+**{i} (*January 2021*)
- Firefox for Android **84+**{i} (*December 2020*)

*Opera Mini* and *dead browsers* are excluded from the configured targets.

The table below lists all **CSS features**{k} used in Termeh along with their priority. Features marked **High**{i} are required for Termeh to work correctly.

| Feature | Supported Since | Priority |
| -- | -- | -- |
| `var()` function | 2017 Apr | **High**{i} |
| `calc()` function | 2015 Jul | **High**{i} |
| `:is` selector | 2021 Jan | **High**{i} |
| `:not` with selector lists | 2021 Jan | **High**{i} |
| Flex and flex gap | 2021 Apr | **High**{i} |
| CSS logical properties and values | 2020 Nov | *Medium*{u} |
| CSS Grid | 2017 Mar | *Medium*{u} |
| `aspect-ratio` property | 2021 Sep | *Medium*{u} |
| `inset` property | 2021 Apr | *Medium*{u} |
| `place-content` property | 2018 Jul | *Medium*{u} |
| `backdrop-filter` property | 2022 Jul | *Low* |
| `:focus-visible` pseudo-class | 2022 Mar | *Low* |
| `:focus-within` pseudo-class | 2017 Mar | *Low* |
| `resolution` media feature | 2023 Mar | Only if use responsive mixin |
| `prefers-color-scheme` media feature | 2019 Jul | Only if use responsive mixin |
| `prefers-reduced-motion` media feature | 2019 Apr | Only if use responsive mixin |
| `prefers-contrast` media feature | 2022 May | Only if use responsive mixin |
| `dynamic-range` media feature | 2022 Feb | Only if use responsive mixin |
| `hover` and `pointer` media features | 2018 Dec | Only if use responsive mixin |
