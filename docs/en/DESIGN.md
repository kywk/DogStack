# DogStack shared design

English | [繁體中文](../../DESIGN.md)

Version 1.8.0. The Chinese version is authoritative.

Every product should be recognizable as part of one family while keeping its own brand color and way of working. Screens that do similar jobs use the same components. Screens that work very differently use the product's own.

## Three layers of rules

| Layer | Covers | May a product change it? |
|---|---|---|
| Strictly shared | Page frame, page header, tabs, toolbar, board, detail layout, type sizes, spacing, control height, radius, the `--ds-dark-*` dark base, and how themes switch | No. Change it in this repository and sync |
| Overridable | Brand color and other `--ds-*` color variables | Reset the variable in the product's `:root`. Do not write new component rules |
| Product's own | Chat, code, flow editors, graphs, data tables, and forms and buttons from an existing component library | Yes, using the shared type sizes, spacing and radius |

Look for a shared component first. Use it only when people do the same job with it. If the layout or operation differs a lot, keep the product's component and give the reason in one line in that product's `DESIGN.md`. Never change a workflow just to look consistent.

## Brand color

Brand colors identify a product and are not strictly shared. Each product provides `--color-brand-primary`, `--color-brand-hover` and `--color-brand-subtle`, and shared components pick them up. Dark theme values are listed as `accentDark` in [projects.json](../../projects.json):

```css
:root {
  --color-brand-primary: light-dark(#326894, #86b9e3);
  --color-brand-hover: light-dark(#245278, color-mix(in srgb, #86b9e3 70%, #fff));
  --color-brand-subtle: light-dark(#edf3f8, color-mix(in srgb, #86b9e3 16%, var(--ds-dark-surface)));
}
```

Text on a solid brand button uses `var(--ds-on-accent)`, which is dark on a light fill in the dark theme.

Use the brand color only for primary actions, the current location and links. A screen has at most one solid brand button. Status colors only express status.

## Dark theme

Every product supports light and dark, and follows the system by default.

- Write colors as `light-dark(light, dark)`. Do not keep a separate dark stylesheet or test for a `.dark` class. Dark values for backgrounds, text and borders refer to `--ds-dark-*` and are the same everywhere.
- From darkest to lightest: page, board lane, panel, hover. Depth comes from lightness and hairlines, not shadows.
- The sidebar keeps a darkened brand color with a `--ds-line` edge on its right and is never lighter than a panel.
- The switch offers System, Light and Dark. For its place see "Theme and language menu".
- `<head>` contains `<meta name="color-scheme" content="light dark">` followed by [theme.js](../../ui/theme.js), so the page does not flash while loading. Build tools rewrite `light-dark()`, so check the built files. Code reads and sets the theme through `window.dogstackTheme` and the `dogstack:theme` event, and products keep no second copy.
- Charts, graphs and code areas change color too. Redraw canvas content on `dogstack:theme`.
- The artwork side of the sign-in page does not get darker. See "Sign-in page".
- A product whose brand color is close to the shared danger color may override the dark values of `--ds-danger` and `--ds-danger-soft`. Danger always comes with text.
- A page designed for dark, such as an architecture graph, may use a single theme. It shows no theme row and still prints light.
- Uploaded images, test screenshots and external reports keep their own colors. Product websites stay light, and embedded demos use `?theme=light`.
- Printing always uses the light theme.

## Sign-in page

- On desktop the page has two sides: artwork, product name and one line of text on the left, the form on the right. Narrow screens stack them.
- The artwork is the hero image of the product's README. The original is `docs/assets/brand/hero.png`. The interface uses a WebP made from it, 1280px wide and at most 150 KB. Update both together.
- The left side uses `.ds-art`, with a light ground and dark text in both themes. Only the ground, fields and buttons on the right follow the theme.
- Each product sets the light ground with `--ds-art-ground` as a literal color. Do not refer to other variables or `light-dark()`, which some build tools resolve early and turn dark. Artwork on white blends into the ground. For artwork with a transparent background, turn off `mix-blend-mode`.
- Leave `alt` empty when the product name and description are next to the artwork.

## Theme and language menu

Theme and language always share one menu, in two adjacent rows with the theme first. Put no other theme or language control in the header, sidebar or page.

- After sign-in they live in More at the bottom of the sidebar or in the account menu. Each row is a `.ds-pref` with a `.ds-switch`. Languages come from `manifest.json` in the language packs, each named in its own language. With more than three, use a native `<select>`.
- The sign-in page has one `.ds-prefs-button` at the top right, labelled Display, that opens `.ds-prefs[popover]` through `popovertarget` with the same rows. Narrow screens show only its icon and keep the text for assistive technology.
- The menu stays open after a switch. The change applies at once, without a reload and without losing unsent input.

```html
<button class="ds-prefs-button" type="button" popovertarget="prefs"><svg aria-hidden="true">…</svg>Display</button>
<div class="ds-prefs" id="prefs" popover>
  <div class="ds-pref"><span id="pref-theme">Theme</span><div class="ds-switch" role="group" aria-labelledby="pref-theme">…</div></div>
  <div class="ds-pref"><span id="pref-lang">Language</span><div class="ds-switch" role="group" aria-labelledby="pref-lang">…</div></div>
</div>
```

## Multilingual interface

Every product supplies its interface text as language packs, currently Traditional Chinese and English, with Traditional Chinese as the default. The file format, loading, server codes and the steps for adding a language are in [Architecture](ARCHITECTURE.md#internationalization). This section covers screens and wording only.

- Interface text includes buttons, fields, hints, errors, empty states, dialogs, `aria-label`, `title`, page titles and notifications. All of it goes into the packs.
- User input, ticket titles, comments, AI output, logs, code, identifiers and external data stay as written.
- Translate whole sentences and insert numbers as parameters. Do not join fragments.
- Format dates, times and numbers for the interface language. The time zone does not change.
- English uses sentence case. Buttons start with a verb and have no period, exclamation mark or pleasantries.
- Languages differ in length. Navigation, buttons and status labels must not be cut off beyond recognition. Field labels may wrap. Do not shrink the type, and do not rely on the length of one language.

Words with the same meaning are translated the same way everywhere:

| Chinese | English | Chinese | English |
|---|---|---|---|
| 更多功能 | More | 顯示設定 | Display |
| 主題 | Theme | 系統／淺色／深色 | System／Light／Dark |
| 語言 | Language | 登入／登出 | Sign in／Sign out |
| 工作區 | Workspace | 總覽 | Overview |
| 看板／清單 | Board／List | 設定 | Settings |
| 搜尋／篩選 | Search／Filter | 清除條件 | Clear filters |
| 新增／編輯／刪除 | Add／Edit／Delete | 儲存／取消 | Save／Cancel |
| 重新整理 | Refresh | 重試 | Retry |
| 返回 | Back | 匯出 | Export |
| 待處理／處理中／已完成 | To do／In progress／Done | 等待回覆 | Waiting |
| 成員／角色 | Members／Role | 操作紀錄 | Activity log |
| 稽核紀錄 | Audit log | 執行紀錄 | Runs |
| 憑證 | Credentials | 通知 | Notifications |

## Text

- Fonts in order: Inter, Noto Sans TC, PingFang TC, Microsoft JhengHei, system. Numbers, identifiers and hashes use a monospaced font. Numeric columns use tabular figures.
- Page title 24px, section title 18px, item 15px, body 14px, secondary 13px, note 12px. Nothing smaller.
- Three weights: 400 for body, 600 for controls and labels, 700 for titles.
- Body line height is 1.5 to 1.7. Chinese has no letter spacing and no italics. Labels are not set in widely spaced capitals.
- Buttons, labels and titles have no period. Full sentences keep theirs.
- `theme.js` sets `<html lang>` to the tag of the current language. Titles wrap in balanced lines, and punctuation follows strict line breaking.

## Layout

- Spacing is in steps of 4px. Space inside a group is smaller than space between groups.
- A page runs from header to tabs, toolbar and content. Leave out any level it does not need.
- Controls are 36px high, 44px on touch devices, and equal within a row.
- A panel is one white surface. Divide it with lines, not with more bordered cards inside.
- Radius is 8px for controls and 12px for panels. Only avatars and switches are pill shaped.
- Borders are low-contrast hairlines. Content has no gradients, glows or colored shadows. Floating layers may use a neutral shadow.
- Do not mark importance or the current location with a colored bar on the left. The current sidebar item has a translucent white ground.
- Icons come from the product's existing line icon set, normally 16px. Symbols and emoji are not icons.

## Components and markup

Class names are the contract. React, Vue and plain JS all produce the same structure. See [ui/index.html](../../ui/index.html) for how they look.

| Component | Use | Structure |
|---|---|---|
| Page header | Page name and page-level actions | `.ds-head > h1.ds-title + .ds-actions`, with `.ds-lead` for a description |
| Tabs | Different tasks or settings of one object | `.ds-tabs > .ds-tab`, icon first. Use `<nav>`, `<a>` and `aria-current="page"` when the URL changes, or `role="tablist"`, `role="tab"` and `aria-selected` when it does not |
| Switch | Another view of the same data | `.ds-switch > button.ds-option[aria-pressed]` |
| Select | One of a fixed set of options | Native `<select>` without a class. Add `.ds-native` to opt out, for example for invisible overlays |
| Preference row | Theme and language in one menu | `.ds-pref > span + .ds-switch`. On the sign-in page `.ds-prefs-button` opens `.ds-prefs[popover]` |
| Toolbar | Scope on the left, and search, filters and the main action on the right | `.ds-toolbar > … + .ds-toolbar-end` |
| Panel | One group of content | `.ds-panel > .ds-panel-head` |
| Group | Several sets of settings or content on a page | `.ds-group`, titled by the panel or by `.ds-group-title` |
| Panel grid | Panels side by side | `.ds-grid > .ds-panel`, with columns set by the product |
| Detail | Main content and facts on the right | `.ds-detail > main + aside`, with facts in `dl.ds-facts` |
| Status | Status text with an icon or clear wording | `.ds-status[data-tone="info｜success｜warning｜danger｜accent"]` |
| Board | Work arranged by stage | See below |
| Empty state | No data | `.ds-empty` |

Do not mix tabs and switches. Use tabs for different content, and a switch for another view of the same content. With more than eight tabs, first see whether some can be merged. Narrow screens scroll them sideways. When the right side covers several tasks or settings, prefer tabs to one long page. **A screen has one row of tabs.** Divide content inside a tab with `.ds-group`, with small gaps inside groups, larger gaps between them, and a clear title for each. When a single record has its own tabs, hide the row above and return through the path in the header. Use a switch when one list only changes type or stage. Panels in separate columns and dialogs may have their own tabs.

Alerts, errors and high-risk information go above the tabs, never only inside one of them.

### Select

- Always use a native `<select>`. The shared component supplies the arrow, option list, check mark and focus style. Products draw no arrow of their own.
- Desktop Chrome and Edge 135 or later and Safari 27 or later show the shared option list. Firefox and touch devices use the system menu, with the same arrow.
- The arrow is drawn in CSS and follows the text color, so the dark theme needs nothing extra. Do not use an inline image, which a site's content security policy may block.
- Options no longer widen the control. Set its width in the layout so that it does not jump after a choice.
- For search, multiple choice or remote options, use the product's own component and match this section's look.

### Board

Husky's ticket board and Airedale's case board use the same components:

```html
<div class="ds-board">
  <section class="ds-lane" data-ink="blue">
    <header class="ds-lane-head">
      <div class="ds-lane-title"><h2>In progress</h2><span class="ds-lane-count">3</span></div>
    </header>
    <ul class="ds-cards">
      <li class="ds-card" draggable="true">
        <div class="ds-card-top">
          <span class="ds-card-key">DEMO-12</span>
          <div class="ds-card-actions"><button class="ds-icon-button" aria-label="Open DEMO-12">…</button></div>
        </div>
        <button class="ds-card-title">Columns are out of order in exported reports</button>
        <p class="ds-card-note"><span>Source or branch</span></p>
        <footer class="ds-card-meta"><div class="ds-card-status">…</div><span>Owner</span><time>12/31</time></footer>
      </li>
    </ul>
  </section>
</div>
```

- Lanes have a light gray ground and no border. Cards are white with a hairline. A lane header has a colored dot, a name and a count on the right.
- A card always lists its key, title, note, then status and time. Products may leave items out but not reorder them.
- Add `data-drop` to a lane that accepts the dragged card. Dragging always has a button or menu alternative.
- Below 752px the board becomes one column.

## Accessibility

- Text contrast is at least 4.5:1, and keyboard focus is clearly visible.
- Tabs that switch in place support the left and right arrow keys, Home and End.
- Status never depends on color alone. Icon buttons have names.
- Transitions stop when the user asks for reduced motion.

## What every product must do

1. State at the top of `DESIGN.md` and in `AGENTS.md` that interface work starts with this repository's `DESIGN.md`, which wins for the strictly shared layer.
2. Register its copies in [projects.json](../../projects.json), keep them identical to [ui/dogstack.css](../../ui/dogstack.css) and [ui/theme.js](../../ui/theme.js), and load them after the product's styles.
3. Follow [Architecture](ARCHITECTURE.md) for language packs, server codes and documentation languages.
4. List every remaining difference in the product's `DESIGN.md`.
