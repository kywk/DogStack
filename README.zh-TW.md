# DogStack

[English](README.md) | 繁體中文

Whippet、Airedale、Husky、Corgi、Bloodhound、Charlotte 與 Pointer 是一系列可自行架設的工程工具。DogStack 存放它們共用的設計、UI 元件與語言包工具。

## 為什麼需要

七個產品分別使用 React、Vue 與原生 JavaScript，放在不同 repo，各自發布。沒有共同基礎時，同樣的看板、設定頁與登入頁會越做越不一樣，每新增一種語言也要重複解決七次相同問題。

## 如何解決

必須一致的內容只保留一份來源，其餘交給各產品。

- **不綁框架的元件**　一份 CSS 加上[固定的標記結構](DESIGN.md#元件與標記)，主色由各產品設定。
- **深淺色主題與語言選擇**　一支小程式在畫面出現前套用。
- **語言包**　純 JSON 檔案、約 100 行的執行核心與 CI 檢查工具。[新增語言](ARCHITECTURE.md#新增語言)不需要改程式。
- **複製檔案，不發套件**　以指令把共用檔案複製到各 repo，產品建置時不需要連到本 repo。

## 快速開始

需要 Node.js 22 以上，不必安裝套件。

```sh
open ui/index.html                    # 檢視元件、主題與各產品主色
node ui/sync.mjs                      # 把共用檔案複製到同層的專案目錄
node ui/sync.mjs --check husky        # 核對指定專案的副本是否最新
node --test i18n/dogstack-i18n.test.mjs
```

`--root` 指定專案所在的上層目錄，`--branch` 指定各專案內的 worktree 目錄名稱。

## 文件

| 文件 | 內容 |
|---|---|
| [設計規範](DESIGN.md) | 版面、元件、主題、登入頁與用字 |
| [架構規範](ARCHITECTURE.md) | 語言包、後端代碼與文件語言 |
| [projects.json](projects.json) | 專案清單、主色與副本位置 |
| [AGENTS.md](AGENTS.md) | 修改共用檔案的流程 |

## 參與方式

共用檔案只在本 repo 修改，不改各產品的副本。請先讀 [AGENTS.md](AGENTS.md)，再開 issue 或 pull request。畫面異動請附 1440px 與 390px 截圖。

## 授權與來源

Copyright 2026 yu-zhi.chen。以 [Apache License 2.0](LICENSE) 授權，散布時請保留 [NOTICE](NOTICE)。

介面與文字原則參考 Damir Sokolovsky 的 [Unslop](https://github.com/heydamir/unslop)，CC BY 4.0。
