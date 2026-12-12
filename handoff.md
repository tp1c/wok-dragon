# 交接檔（handoff.md）

> 任何 Agent、任何電腦接手前**必讀**；收工時**必更新**。本檔只放交接必需的精簡資訊，詳細脈絡放 Obsidian（若有 L3）。

## ⏯️ 目前做到哪
1. **社群行銷餐點商攝圖產出（Nano Banana 3，2026-12-11）**
   - 釐清 **Nano Banana 3** API 定價與 Antigravity 內建 `image-generator`（計入訂閱額度／AI Credits）之計費差異，以及 FB／IG（4:5 `1080×1350`）與 Google 商家檔案（4:3 `1200×900`）最佳貼文尺寸。
   - 以實拍原圖 `pics/Uber_Eats_Shoot/2880x2304Selects/WokDragon_MangosChicken_2880x2304.jpg` 透過 Antigravity 內建 `image-generator`（Nano Banana 3）產出 4:3 商業美食修圖：`generated/WokDragon_MangosChicken_4x3.jpg`（`1152×864`、`718.2 KB`，完整保留原食材與白盤、置中構圖、升級自然側光與淺木桌面）。
2. **既有完成項目**：官網分店互動式 Google Maps 內嵌（`8842678`）、Supabase 每 3 天 keep-alive GitHub Actions（`b7e3516`）、官網聯絡表單防騷擾改版與 GAS 停用自動回信（`bf8a1ec`）、電子 QR Code 優惠券系統（`TASK-001`，`DONE`）。

## 🚦 目前狀態
- **正式官網與優惠券系統皆已上線**：`https://wokdragon.com/`、`/#locations`、`/#contact`、`/admin/`、`/staff/`、`/coupon/`（`.tasks/` 無進行中卡片）。
- **分店地圖**：雙分店皆改為互動式 Google Maps 內嵌並已推上 GitHub Pages；若未來希望顯示完整星等／評論的 Google 商家專屬 `pb=...` 內嵌碼，可直接替換 `js/main.js` 的 `mapEmbedUrl`。

## ➡️ 下一步
1. 依需求為 Mango's Chicken 補產 4:5 直式版本（IG/FB 貼文用）或將相同 45° 自然側光商攝風格套用至 `pics/Uber_Eats_Shoot/2880x2304Selects/` 其餘菜色圖並排程發布至 Google 商家檔案／FB／IG。
2. 觀察改版後 `wokdragonsupport@gmail.com` 每日收信與推銷／鬧場表單降噪效果，並在 Supabase Dashboard（`Authentication -> Sign In / Providers`）確認關閉 **Allow new users to sign up**。
3. 處理 Google 商家檔案 Chamblee 分店（`1891 Chamblee Tucker Rd Ste 4-2`）**Duplicate** 狀態，並規劃 12 月冬季／節慶檔期貼文搭配 QR 優惠券活動。

## ⚠️ 注意事項
- Google Apps Script `Code.gs` 未納入本 Git 儲存庫，修改時需於線上專案編輯並透過 **Manage deployments → Edit → New version** 更新，切勿按成 New deployment 以免 `/exec` 網址改變；本機無 Chezmoi 設定庫（`~/.local/share/chezmoi` 不存在）。
- 本儲存庫為公開 GitHub Pages 專案，**嚴禁**將帳號密碼、Webhook URL 或 `service_role` 金鑰寫入任何檔案；修改前端 CSS/JS 後務必同步遞增 `index.html` 的 `?v=...` 版本號。
- 內建預覽瀏覽器會遮蔽跨網域 `google.com` iframe 畫面且阻擋 `getUserMedia` 相機權限；檢視地圖與測試掃碼請直接於一般瀏覽器或手機 HTTPS 開啟 `https://wokdragon.com/`；Google 商家管理權限位於 `authuser=1`。

## 🕐 最後更新
- 時間：2026-12-11 22:16
- 更新者：Antigravity @ DESKTOP-V8U57EU
- Git push：✅ 已推
