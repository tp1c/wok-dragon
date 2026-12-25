# 交接檔（handoff.md）

> 任何 Agent、任何電腦接手前**必讀**；收工時**必更新**。本檔只放交接必需的精簡資訊，詳細脈絡放 Obsidian（若有 L3）。

## ⏯️ 目前做到哪
1. **雙分店一般營業時間統一更新上線（2026-12-25，`e10e136`）**
   - 已更新 [index.html](file:///c:/Data/Home/Antigravity/Wok%20Dragon/index.html)（JSON-LD `openingHoursSpecification`、預設 `#loc-hours-sun`、`js/main.js?v=2.1.0`）與 [js/main.js](file:///c:/Data/Home/Antigravity/Wok%20Dragon/js/main.js)（`locationData.lenox`、`locationData.chamblee`、`getScheduleForDate()`），並通過 `node --check js/main.js` 檢查後推送至 GitHub Pages：
     - **Mon–Sat（兩分店）**：`10:30 am – 08:00 pm`（Chamblee 原為 `08:45 pm`）
     - **Sunday（兩分店）**：`12:30 pm – 07:00 pm`（Lenox 原為 `11:30 am`、Chamblee 原為 `11:30 am – 07:45 pm`）
     - **New Year's Eve (12/31) & New Year's Day (1/1)（兩分店）**：`10:30 am – 06:00 pm`（既有設定符合，保留未動）
2. **Lenox Square 美食街節慶短影音剪輯與三平台上架籌備（2026-12-20）**
   - 產出 `lenox_celebration_option_a.mp4`、`lenox_celebration_option_b.mp4`、`lenox_celebration_final.mp4`（15.0s）。
   - 已於 TikTok Studio 與 Meta Business Suite（FB + IG）暫存於發布前畫面（**未自動發布**）；已撰寫 Google Business Profile 文案。
3. **Supabase Keep-Alive GitHub Actions 頻率強化（2026-12-19，`c34572b`）**
   - [supabase-keepalive.yml](file:///c:/Data/Home/Antigravity/Wok%20Dragon/.github/workflows/supabase-keepalive.yml) 已改為每日兩次（`0 1,13 * * *` UTC）、每次 3 筆 RPC 查詢，專案維持 `ACTIVE_HEALTHY`。
4. **芒果雞短影音社群上架包籌備（2026-12-13，暫緩發布）**
   - 保留 `videos/flow_raw.mp4`、`videos/mango_chicken_9x16.mp4`、`videos/mango_chicken_social_pack.md` 及 `generated/` 4:3 修圖資產。
5. **既有完成項目**：2026–2027 節慶時段上線（`8b77290`）、分店互動式 Google Maps 內嵌（`8842678`）、聯絡表單防騷擾改版（`bf8a1ec`）、電子 QR Code 優惠券系統（`TASK-001`，`DONE`）。

## 🚦 目前狀態
- **正式官網與優惠券系統皆已上線**：`https://wokdragon.com/`（最新程式異動 `e10e136` 已推上 `origin/master`）；`.tasks/` 無進行中卡片；Supabase `wok-dragon-coupons` 為 `ACTIVE_HEALTHY`。
- **Lenox 節慶短影音**：`lenox_celebration_final.mp4` 暫存於發布前畫面，尚未按下發布；`videos/lenox_celebration_option_a.mp4` 與 `videos/lenox_celebration_option_b.mp4` 仍為 untracked（待確認是否納入公開 repo）。
- **芒果雞社群素材**：已就緒，尚未對外發布。

## ➡️ 下一步
1. 檢查 **Google Business Profile** 與外送平台（DoorDash／Uber Eats／Grubhub）上的雙分店營業時間是否也需同步更新為 Mon–Sat `10:30 AM–8:00 PM`、Sun `12:30 PM–7:00 PM`。
2. 確認是否發布 **Lenox Square 節慶短影音**至 TikTok、FB/IG Reels 及 Google Business Profile；若需避開 FB Reels 頂部標頭遮擋字卡，可將字卡下移至 `y ≈ 225px` 重出 `lenox_celebration_final.mp4`。
3. 於 **2027-01-02 後**移除官網頂部節慶公告列與 `#loc-holiday-hours` 過期節慶時段；確認 Supabase Keep-Alive 狀態及關閉 **Allow new users to sign up**。
4. 決定何時發布芒果雞短影音，並處理 Google 商家檔案 Chamblee 分店 **Duplicate** 狀態。

## ⚠️ 注意事項
- **FB/IG Reels 安全區**：`lenox_celebration_final.mp4` 頂部字卡（`y ≈ 128px`）在 FB Reels 預覽會稍微壓在標頭後方。
- **Google Workspace MCP 權杖過期**：`workspace` MCP 的 `personal` 帳號先前曾回傳 `invalid_grant`，若需直接從 Google Drive 下載檔案須重新授權。
- Google Apps Script `Code.gs` 未納入本 Git 儲存庫，修改時需於線上專案透過 **Manage deployments → Edit → New version** 更新；本機無 Chezmoi 設定庫。
- 本儲存庫為公開 GitHub Pages 專案，**嚴禁**寫入帳密、Webhook URL 或 `service_role` 金鑰；修改前端 CSS/JS 後務必同步遞增 `index.html` 的 `?v=...` 版本號。

## 🕐 最後更新
- 時間：2026-12-25 16:29
- 更新者：Antigravity @ DESKTOP-V8U57EU
- Git push：✅ 已推（`e10e136`；本次 `handoff.md` 更新待確認提交）
