# 交接檔（handoff.md）

> 任何 Agent、任何電腦接手前**必讀**；收工時**必更新**。本檔只放交接必需的精簡資訊，詳細脈絡放 Obsidian（若有 L3）。

## ⏯️ 目前做到哪
1. **完成官網分店地圖改版為互動式 Google Maps 內嵌（`wokdragon.com`、`8842678`）**
   - **互動地圖內嵌（`index.html` `?v=2.2.7`/`?v=2.0.7`、`css/style.css`、`js/main.js`）**：將 Locations & Hours 區塊原本的靜態 SVG 地圖卡片替換為免 API Key 的 Google Maps `<iframe>`（`#loc-map-iframe`），切換 **Lenox Square Mall** 與 **Chamblee** 分頁時同步更新內嵌地圖、導航連結與 `Open in Google Maps` 連結，並保留下方工具列（`Copy Address` 與 `Open in Google Maps`）。
   - **導航與搜尋連結優化**：`Get Directions (Google Maps)` 與 `Open in Google Maps` 改為直接以 `Wokdragon` 商家名稱＋地址查詢，與顧客在 Google 搜尋結果一致。
2. **既有完成項目**：官網聯絡表單防騷擾改版與 GAS 停用自動回信（`bf8a1ec`）；電子 QR Code 優惠券系統（`TASK-001`，`DONE`）持續線上運行。

## 🚦 目前狀態
- **正式官網與優惠券系統皆已上線**：`https://wokdragon.com/`、`/#locations`、`/#contact`、`/admin/`、`/staff/`、`/coupon/`（`.tasks/` 無進行中卡片）。
- **分店地圖**：雙分店皆改為互動式 Google Maps 內嵌並已推上 GitHub Pages；若未來希望顯示完整星等／評論的 Google 商家專屬 `pb=...` 內嵌碼，可直接替換 `js/main.js` 的 `mapEmbedUrl`。

## ➡️ 下一步
1. 觀察改版後 `wokdragonsupport@gmail.com` 每日收信與推銷／鬧場表單降噪效果，視需要再調整 GAS 關鍵字或頻率限制。
2. 在 Supabase Dashboard（`Authentication -> Sign In / Providers`）確認關閉 **Allow new users to sign up**，避免外部註冊造成退信警告。
3. 追蹤 Mango Chicken 與 TikTok 5 連拍貼文成效，規劃 12 月冬季／節慶檔期貼文並搭配 QR 優惠券活動；另處理 Google 商家檔案 Chamblee 分店（`1891 Chamblee Tucker Rd Ste 4-2`）**Duplicate** 狀態。

## ⚠️ 注意事項
- Google Apps Script `Code.gs` 未納入本 Git 儲存庫，修改時需於線上專案編輯並透過 **Manage deployments → Edit → New version** 更新，切勿按成 New deployment 以免 `/exec` 網址改變；本機無 Chezmoi 設定庫（`~/.local/share/chezmoi` 不存在）。
- 本儲存庫為公開 GitHub Pages 專案，**嚴禁**將帳號密碼、Webhook URL 或 `service_role` 金鑰寫入任何檔案；修改前端 CSS/JS 後務必同步遞增 `index.html` 的 `?v=...` 版本號。
- 內建預覽瀏覽器會遮蔽跨網域 `google.com` iframe 畫面且阻擋 `getUserMedia` 相機權限；檢視地圖與測試掃碼請直接於一般瀏覽器或手機 HTTPS 開啟 `https://wokdragon.com/`；Google 商家管理權限位於 `authuser=1`。

## 🕐 最後更新
- 時間：2026-12-09 22:28
- 更新者：Antigravity @ DESKTOP-V8U57EU
- Git push：✅ 已推
