---
design-version: 1.8.0
applies-to: [whippet, airedale, husky, corgi, bloodhound, charlotte, pointer]
---

# DogStack 共用設計規範

[English](docs/en/DESIGN.md) | 繁體中文

全線產品要看得出是同一系列，也要保留各自的主色與工作方式。功能相近的畫面使用相同元件，功能落差大的畫面以產品自己的元件為主。

## 三層規則

| 層級 | 內容 | 產品能否改 |
|---|---|---|
| 嚴格共用 | 頁面骨架、頁首、分頁、工具列、看板、詳情版面、字級、間距、控制項高度、圓角、`--ds-dark-*` 深色底盤、主題切換方式 | 不可覆寫。需要改變時回本 repo 修改並同步 |
| 可覆寫 | 主色與其他 `--ds-*` 顏色變數 | 在產品樣式的 `:root` 重設變數，不另寫元件規則 |
| 各自負責 | 產品專屬元件：對話、程式碼、流程編輯器、關聯圖、資料表、既有元件庫的表單與按鈕 | 由產品決定，沿用共用的字級、間距與圓角 |

判斷順序：先找共用元件；使用者的工作相同才套用；版面或操作差異大就保留產品元件，並在該產品的 `DESIGN.md` 寫一行理由。不要為了外觀一致而改變操作流程。

## 主色

主色屬於產品識別，不納入嚴格規則。產品提供 `--color-brand-primary`、`--color-brand-hover`、`--color-brand-subtle`，共用元件自動取用。深色主題的主色見 [projects.json](projects.json) 的 `accentDark`：

```css
:root {
  --color-brand-primary: light-dark(#326894, #86b9e3);
  --color-brand-hover: light-dark(#245278, color-mix(in srgb, #86b9e3 70%, #fff));
  --color-brand-subtle: light-dark(#edf3f8, color-mix(in srgb, #86b9e3 16%, var(--ds-dark-surface)));
}
```

主色實心按鈕的文字用 `var(--ds-on-accent)`，深色主題是亮底深字。

主色只用在主要動作、目前位置與連結。一個畫面最多一顆主色實心按鈕。狀態色只表達狀態。

## 深色主題

每個產品都支援淺色與深色，預設跟隨系統。

- 顏色一律寫成 `light-dark(淺色, 深色)`，不另寫一份深色樣式，也不用 `.dark` 類別判斷。底色、文字與邊框的深色值引用 `--ds-dark-*`，全線相同。
- 由深到淺依序是頁面底、看板欄、面板、移入狀態。層次靠明度與細線，不靠陰影。
- 側欄保留品牌深色並壓低明度，右側加一條 `--ds-line`，不可比面板亮。
- 切換器有「系統、淺色、深色」三個選項，位置見「主題與語言選單」。
- `<head>` 依序放 `<meta name="color-scheme" content="light dark">` 與 [theme.js](ui/theme.js)，避免載入時閃白。建置工具會改寫 `light-dark()`，驗收時要看建置後的檔案。程式讀寫主題一律透過 `window.dogstackTheme` 與 `dogstack:theme` 事件，產品不另存一份。
- 圖表、關聯圖與程式碼區同步換色。以程式繪製的內容在 `dogstack:theme` 事件重畫。
- 登入頁左側的插畫區不隨主題變暗，見「登入頁」。
- 主色與共用危險色相近的產品可覆寫 `--ds-danger` 與 `--ds-danger-soft` 的深色值，危險狀態一律帶文字。
- 為深色設計的頁面可固定單一主題，例如架構關聯圖。該頁不顯示主題列，列印仍用淺色。
- 使用者上傳的圖片、測試截圖與外部報告維持原色。官網維持淺色，內嵌展示以 `?theme=light` 固定。
- 列印一律使用淺色。

## 登入頁

- 桌面分左右兩側：左側是插畫、產品名稱與一句說明，右側是表單。窄畫面改為上下排列。
- 左側插畫與該產品 README 的 HERO 圖相同。原圖放在 `docs/assets/brand/hero.png`，介面使用由它轉出的 WebP，寬 1280px、150 KB 以內。更換 HERO 圖時兩處一起更新。
- 左側加 `.ds-art`，固定使用淺色底與深色字，兩種主題看起來相同。只有右側的底色、欄位與按鈕隨主題切換。
- 產品以 `--ds-art-ground` 設定淺色底，直接寫色碼，不引用其他變數或 `light-dark()`，否則建置後可能在深色主題變暗。白底插畫會融入底色，已去背的插畫取消 `mix-blend-mode`。
- 插畫旁已有產品名稱與說明時，`alt` 留空。

## 主題與語言選單

主題與語言一律收在同一個選單，相鄰兩列，主題在上、語言在下。頂列、側欄與頁面其他位置不另設主題或語言控制項。

- 登入後放在側欄底部「更多功能」或帳號選單，每列用 `.ds-pref` 加 `.ds-switch`。語言選項由語言包的 `manifest.json` 產生，名稱用該語言自己的寫法。超過三種語言時改用原生 `<select>`。
- 登入頁在右上角放一顆 `.ds-prefs-button`，文字為「顯示設定」，以 `popovertarget` 開啟 `.ds-prefs[popover]`，內容與登入後相同。窄畫面自動只顯示圖示，文字仍保留給輔助工具。
- 切換後選單保持開啟，立即套用，不重新載入、不遺失未送出的輸入。

```html
<button class="ds-prefs-button" type="button" popovertarget="prefs"><svg aria-hidden="true">…</svg>顯示設定</button>
<div class="ds-prefs" id="prefs" popover>
  <div class="ds-pref"><span id="pref-theme">主題</span><div class="ds-switch" role="group" aria-labelledby="pref-theme">…</div></div>
  <div class="ds-pref"><span id="pref-lang">語言</span><div class="ds-switch" role="group" aria-labelledby="pref-lang">…</div></div>
</div>
```

## 多語系介面

每個產品以語言包提供介面文字，目前有繁體中文與英文，預設繁體中文。檔案格式、載入方式、後端代碼與新增語言的步驟見[架構規範](ARCHITECTURE.md#多語系)。這裡只規範畫面與用字。

- 介面文字含按鈕、欄位、提示、錯誤、空狀態、對話框、`aria-label`、`title`、分頁標題與通知，全部放進語言包。
- 使用者輸入、工單標題、留言、AI 產出、日誌、程式碼、代號與外部資料維持原文。
- 句子整句翻譯，數字用參數代入，不拼接片段。
- 日期、時間與數字依介面語言格式化，時區不變。
- 英文用句首大寫（Sentence case），按鈕用動詞開頭，不加句點、驚嘆號與客套話。
- 不同語言長度不同，導覽、按鈕與狀態標籤不得截斷成看不懂的字。欄位標題可換行，不縮小字級。版面不依賴某個語言的字數。

全線同義的詞用同一個譯法：

| 中文 | English | 中文 | English |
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

## 文字

- 字型依序為 Inter、Noto Sans TC、PingFang TC、Microsoft JhengHei、系統字型。數字、代號與雜湊使用等寬字型，數值欄位用等寬數字。
- 頁標題 24px、區塊標題 18px、項目 15px、內文 14px、次要 13px、註記 12px，不再使用更小的字。
- 字重三級：內文 400，控制項與標籤 600，標題 700。
- 內文行高 1.5～1.7，中文字距為 0。中文不用斜體，標籤不用全大寫加寬字距。
- 按鈕、標籤與標題不加句號。完整句子保留句號。
- `<html lang>` 由 `theme.js` 設為目前語言的標籤，標題平衡換行，標點依嚴格規則換行。

## 版面

- 間距以 4px 為單位。群組內的距離小於群組之間的距離。
- 頁面由上而下是頁首、分頁、工具列、內容。沒有需要的層級直接省略。
- 控制項高 36px，觸控裝置 44px。同一列的控制項等高。
- 面板只有一層白底。面板內用分隔線區分，不再放一層有外框的卡片。
- 控制項圓角 8px，面板 12px。膠囊形只用於頭像與開關。
- 邊框是低對比細線。內容區不使用漸層、光暈與有色陰影，浮層可用中性陰影。
- 不用左側色條表示重點或目前位置。側欄目前位置使用半透明白底。
- 圖示使用產品既有的線性圖示組，16px 為主，不以符號字元或 emoji 充當圖示。

## 元件與標記

類別名稱即契約，React、Vue 與原生 JS 都輸出相同結構。實際外觀見 [ui/index.html](ui/index.html)。

| 元件 | 用途 | 結構 |
|---|---|---|
| 頁首 | 頁面名稱與頁面層級動作 | `.ds-head > h1.ds-title + .ds-actions`，說明用 `.ds-lead` |
| 分頁 | 同一對象的不同任務或設定 | `.ds-tabs > .ds-tab`，圖示在前。換網址用 `<nav>`、`<a>` 與 `aria-current="page"`；原地切換用 `role="tablist"`、`role="tab"` 與 `aria-selected` |
| 切換鈕 | 同一份資料換檢視方式 | `.ds-switch > button.ds-option[aria-pressed]` |
| 下拉選單 | 從固定選項擇一 | 原生 `<select>`，不需加類別。隱形疊放等特殊用途加 `.ds-native` 排除 |
| 偏好列 | 同一選單內的主題與語言 | `.ds-pref > span + .ds-switch`，登入頁用 `.ds-prefs-button` 開啟 `.ds-prefs[popover]` |
| 工具列 | 左側範圍，右側搜尋、篩選、主要動作 | `.ds-toolbar > … + .ds-toolbar-end` |
| 面板 | 一組內容 | `.ds-panel > .ds-panel-head` |
| 分組 | 同一頁內多組設定或內容 | `.ds-group`，標題用面板標題或 `.ds-group-title` |
| 並排面板 | 多個面板並排 | `.ds-grid > .ds-panel`，欄數由產品設定 |
| 詳情 | 主內容加右側資訊 | `.ds-detail > main + aside`，屬性用 `dl.ds-facts` |
| 狀態 | 狀態文字，搭配圖示或明確文字 | `.ds-status[data-tone="info｜success｜warning｜danger｜accent"]` |
| 看板 | 依階段排列工作 | 見下方 |
| 空狀態 | 沒有資料 | `.ds-empty` |

分頁與切換鈕不可混用：內容不同用分頁，內容相同只換呈現方式用切換鈕。分頁超過八個時先檢查能否合併，窄螢幕橫向捲動。右側內容區需要處理多種任務或設定時，優先使用分頁，避免一頁長捲動。**一個畫面只放一排分頁。** 已在分頁內的內容改用 `.ds-group` 分組，組內間距小、組間間距大，每組有清楚標題。單筆詳情有自己的分頁時，收起上一層分頁，由頁首路徑返回。同一清單只換類型或階段時用切換鈕。左右分欄各自的面板與對話框可有自己的分頁。

提醒、錯誤與高風險資訊放在分頁上方，不可只藏在某個分頁內。

### 下拉選單

- 一律使用原生 `<select>`，箭頭、選項清單、勾選與焦點樣式由共用元件提供，產品不另畫箭頭。
- 桌面版 Chrome、Edge 135 以上與 Safari 27 以上顯示共用選項清單。Firefox 與觸控裝置使用系統選單，箭頭維持一致。
- 箭頭由 CSS 繪製，顏色跟隨文字，深色主題不需另外處理。產品不使用內嵌圖片當箭頭，正式站的內容安全政策可能會擋下。
- 選項寬度不再撐開控制項，請由版面給定寬度，避免選取後跳動。
- 需要搜尋、多選或遠端載入選項時，使用產品自己的元件，外觀比照本節。

### 看板

Husky 的工單看板與 Airedale 的案件看板使用同一組元件：

```html
<div class="ds-board">
  <section class="ds-lane" data-ink="blue">
    <header class="ds-lane-head">
      <div class="ds-lane-title"><h2>處理中</h2><span class="ds-lane-count">3</span></div>
    </header>
    <ul class="ds-cards">
      <li class="ds-card" draggable="true">
        <div class="ds-card-top">
          <span class="ds-card-key">DEMO-12</span>
          <div class="ds-card-actions"><button class="ds-icon-button" aria-label="開啟 DEMO-12 詳情">…</button></div>
        </div>
        <button class="ds-card-title">匯出報表時欄位順序錯誤</button>
        <p class="ds-card-note"><span>來源或分支</span></p>
        <footer class="ds-card-meta"><div class="ds-card-status">…</div><span>負責人</span><time>12/31</time></footer>
      </li>
    </ul>
  </section>
</div>
```

- 欄是淺灰底、無外框，卡片是白底細框。欄首為色點、名稱與右側數量。
- 卡片順序固定為代號、標題、補充、狀態與時間。產品可以省略項目，不改變順序。
- 拖曳到可放置的欄時，在該欄加上 `data-drop`。拖曳一定要有按鈕或選單替代操作。
- 752px 以下改為單欄。

## 無障礙

- 文字對比至少 4.5:1，鍵盤焦點清楚可見。
- 原地切換的分頁支援左右方向鍵、Home 與 End。
- 狀態不只靠顏色。圖示按鈕要有名稱。
- 使用者要求減少動態時停用轉場。

## 各產品必須做到

1. `DESIGN.md` 開頭與 `AGENTS.md` 寫明：介面工作先讀本 repo 的 `DESIGN.md`，衝突時嚴格共用層以本 repo 為準。
2. 副本位置登記在 [projects.json](projects.json)，內容與 [ui/dogstack.css](ui/dogstack.css)、[ui/theme.js](ui/theme.js) 完全相同，並在產品樣式之後載入。
3. 語言包、後端代碼與文件語言符合 [ARCHITECTURE.md](ARCHITECTURE.md)。
4. 保留的差異逐項寫在產品的 `DESIGN.md`。
