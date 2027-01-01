# Airedale 跟進交接

2026-12-31 建立，2027-01-01 更新。Whippet、Husky、Corgi、Bloodhound、Charlotte、Pointer 已套用 DogStack 1.8.0 的語言包、登入頁與文件規則。Airedale 當時有其他工作進行，由該專案的負責人或代理在有空檔時跟進。

先讀 [ARCHITECTURE.md](../../ARCHITECTURE.md) 與 [DESIGN.md](../../DESIGN.md) 的「登入頁」「多語系介面」。

## 目前狀態

| 項目 | Airedale |
|---|---|
| 共用版型、深淺色、中英文切換 | 已在 main |
| DogStack 版本 | 1.7.0 |
| 介面文字 | `apps/airedale-web/src/locales/*.ts`，同一檔放兩種語言，自製 `locale.ts` |
| 後端代碼 | 多數產生的句子沒有代碼 |
| README HERO 圖 | `docs/assets/brand/hero.png` |
| 授權 | MIT |
| 根目錄 README | 只有中文 |

1.8.0 與 1.7.0 相容：`theme.js` 沒有 `data-locales` 時仍支援原本兩種語言，所以跟進前不必急著同步。同步 `dogstack.css` 時必須同時完成登入頁，因為 `--ds-dark-art` 已移除。

## 工作順序

每一步可獨立提交，先做衝突最少的。

### 1. 登入頁

1. 執行 `node ui/sync.mjs <專案>` 更新共用檔。
2. 以 README 的 HERO 圖轉出寬 1280px、150 KB 以內的 WebP，取代登入頁左側插畫。
3. 左側固定淺底深字，只留右側切換主題。`packages/ui/src/style.css` 的 `.login-poster` 漸層與文字色含 `--ds-dark-art` 和 `light-dark()`，改成淺色值；插畫在 `packages/ui/src/index.ts`。注意 Airedale 的 CSS 與首載預算。
4. 桌面、手機、深淺色各看一次。兩種主題的左側應完全相同，包含名稱與副標。左側的文字和底色都直接寫色碼，引用主色或側欄變數會在深色主題變色。

### 2. 語言包

1. 在 `projects.json` 為該專案加上 `i18n`（放共用核心的目錄）與 `i18nCheck`（檢查工具的路徑），再同步。
2. 用腳本把現有對照表轉成 `locales/<標籤>/<功能>.json` 與 `manifest.json`。搬移前後各輸出一份「鍵 → 文字」比對，確認沒有改字。
3. 移除自製的代入、複數與載入機制，改用 `dogstack-i18n.js`。
4. 選單由 manifest 產生，程式中不留針對特定語言的判斷。載入 `theme.js` 的頁面加上 `data-locales`。
5. 檢查工具接進建置或 CI，並用臨時的第三種語言測試「只加資料就能新增語言」。
6. 官網改用相同格式的語言包，文件連結也跟隨語言。
7. 實際建置一次容器映像。Corgi 曾因映像沒有複製語言包而無法建置。

### 3. 後端代碼

規則見 ARCHITECTURE.md「後端代碼」。只新增欄位，不改既有中文、狀態碼與代碼。

待補代碼的範圍：下一步與時間軸、決策的系統建議與理由、外部查詢與分析的缺口、本機助理的固定草稿、修復與自動化摘要、路由理由。AI 或使用者寫的內容維持原文。文件標題前綴 `【文件與規格】` 是已存資料的識別值，不改值，只在顯示時處理。這項尚未動工。

### 4. 文件

1. 所有 `README.md` 改為英文，旁邊放 `README.zh-TW.md`，依 ARCHITECTURE.md「文件語言」的六段撰寫根目錄 README。
2. 重要文件的英文版放 `docs/en/` 對應路徑，並在 CI 加上連結與中英對應檢查。可參考 Husky 的 `scripts/ci/docs.mjs` 或 Corgi 的 `scripts/check-docs.mjs`。
3. 在 `AGENTS.md` 加上對 DogStack `ARCHITECTURE.md` 的引用與下列規則：介面文字只放語言包；後端句子附代碼；README 英文為主並附中文；重要文件中英同步；登入插畫與 README HERO 同圖，左側固定淺底。

## 已知問題

- Airedale 的發行自測 `deploy/release/test_rc.py` 需要已提交的完整 SHA，合併前要在提交後執行。

## 完成條件

- `node ui/sync.mjs --check <專案>` 全部一致，語言包檢查通過，該專案規範要求的檢查通過。
- 英文介面逐頁沒有系統產生的中文，中文介面文字不變。
- 完成後刪除本文件。
