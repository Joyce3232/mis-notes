# 管理資訊系統讀本

依 Laudon & Laudon《Management Information Systems: Managing the Digital Firm》第 16 版（2020）的 15 章編排的學習網站。內容用自己的話重寫，圖自行繪製，不含課本原文、個案、題目或圖片。

## 內容

- 15 章：重點、課本頁碼對照、內文、常見混淆、課本出版後的變化、名詞
- 46 張圖，各自記錄核對的課本圖號或頁碼（`src/figures/index.mjs`）
- 120 題選擇題、30 題申論題、綜合測驗
- 45 篇文獻，標示狀態與後續證據

## 使用

需要 Node.js 22 以上。

```bash
npm ci
npm run dev            # 本機預覽
npm run build          # 產生多頁網站到 dist/
npm run bundle         # 把 dist/ 打包成單一檔案 mis-notes.html，可以直接打開
```

## 檢查

```bash
npm run check          # 內容格式、字數、題目
npm run check:links    # 站內連結與錨點（先 build）
npm run check:sources  # 向 Crossref 與 OpenAlex 核對 DOI、作者、年份、撤稿
```

## 修改內容

| 要改的東西 | 位置 |
|---|---|
| 章節內文 | `src/content/<篇>/chapters/` |
| 題目 | `src/content/<篇>/quizzes/` |
| 文獻 | `src/content/<篇>/studies/` |
| 圖 | `src/figures/index.mjs`，內文用單獨一行 `[[圖代號]]` 插入 |

篇別代號：`org` 組織與策略、`infra` 基礎建設、`apps` 關鍵應用、`build` 建置與管理。

## 部署

推送到 GitHub 的 `main` 分支後，`.github/workflows/deploy.yml` 會建置並部署。第一次要先到儲存庫的 Settings → Pages，把 Source 設為 GitHub Actions。
