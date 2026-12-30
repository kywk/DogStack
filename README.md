# DogStack

DogStack 是 Whippet、Airedale、Husky、Corgi、Bloodhound、Charlotte、Pointer 的父專案，存放跨專案共用的設計與元件。各產品的功能、規格與部署仍在各自的 repo。

| 路徑 | 內容 |
|---|---|
| [DESIGN.md](DESIGN.md) | 全線共用設計規範，分為嚴格共用、可覆寫、各自負責三層 |
| [AGENTS.md](AGENTS.md) | 修改共用內容與套用到各專案的流程 |
| [projects.json](projects.json) | 專案清單、主色與共用檔位置 |
| [ui/](ui/) | 共用 UI 元件：[dogstack.css](ui/dogstack.css) 與[展示頁](ui/index.html) |

日後的共用元件或跨專案設計各自開一個頂層目錄，並在上表登記。

## 使用方式

七個專案分別使用 React、Vue 與原生 JS，因此共用元件是不綁框架的 CSS，加上[固定的標記結構](DESIGN.md#元件與標記)。各專案保留一份內容相同的副本，建置時不需要連到本 repo。

```sh
node ui/sync.mjs                 # 同步到同層目錄的七個專案
node ui/sync.mjs --check         # 只核對副本是否一致
node ui/sync.mjs --check husky   # 指定專案
```

`--root` 指定專案所在的上層目錄，`--branch` 指定 worktree 目錄名稱。直接用瀏覽器開啟 `ui/index.html` 可檢視元件並切換各專案主色。

## 來源

文字與介面整理原則參考 [Unslop](https://github.com/heydamir/unslop)，作者 Damir Sokolovsky，CC BY 4.0。
