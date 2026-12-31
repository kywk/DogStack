# DogStack 工作規範

本 repo 是跨專案共用設計、元件與多語系架構的唯一來源。產品功能、權限與業務文案留在各產品 repo。

## 修改共用元件

1. 先讀 [DESIGN.md](DESIGN.md)，判斷異動屬於哪一層。只有一個產品需要的樣式留在該產品。
2. 修改 `ui/dogstack.css`，更新檔頭與 DESIGN.md 的版本。結構或視覺語言重大變更升主版，新增規則升次版，修正升修訂版。
3. 在 `ui/index.html` 補上或更新範例，以 1440px 與 390px 檢視。
4. 執行 `node ui/sync.mjs`，再到受影響專案跑各自的建置與介面測試。
5. 執行 `node ui/sync.mjs --check`，全部一致才算完成。

## 修改多語系核心

1. 先讀 [ARCHITECTURE.md](ARCHITECTURE.md)。格式或介面不相容時升主版，並在同一任務更新所有採用的專案。
2. 修改 `i18n/` 後更新檔頭版本，執行 `node --test i18n/dogstack-i18n.test.mjs`，再同步。
3. 語言包內容屬於各產品，不放在本 repo。跨產品的共同譯法寫在 DESIGN.md 的對照表。

## 文件

`README.md` 用英文，`README.zh-TW.md` 為中文。`DESIGN.md` 與 `ARCHITECTURE.md` 以中文為準，英文版在 `docs/en/`，同一次更新。

## 界線

- `dogstack.css` 不寫任何產品主色。顏色一律經由 `--ds-*` 變數，預設值取各專案的 `--color-brand-*`。
- 單位使用 px，因為各專案的根字級不同。類別一律以 `ds-` 開頭。
- 不在產品 repo 直接修改副本，下次同步會覆蓋。
- 本 repo 為合成範例，不放真實服務名稱、客戶資料、內部網址或憑證。
- 新增專案時更新 `projects.json`，並在該專案的 `DESIGN.md` 與 `AGENTS.md` 加上對本 repo `DESIGN.md` 與 `ARCHITECTURE.md` 的引用。
