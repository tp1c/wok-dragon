# 交接檔（handoff.md）

> 任何 Agent、任何電腦接手前**必讀**；收工時**必更新**。本檔只放交接必需的精簡資訊，詳細脈絡放 Obsidian（若有 L3）。

## ⏯️ 目前做到哪
1. **Supabase Keep-Alive GitHub Actions 頻率強化（2026-12-19，`c34572b`）**
   - 查核 12/18 收到的 `wok-dragon-coupons`（`zhtvpedofdsmpmbqrwbo`）暫停預警信：確認 [supabase-keepalive.yml](file:///c:/Data/Home/Antigravity/Wok%20Dragon/.github/workflows/supabase-keepalive.yml) 過去皆正常執行並回傳 HTTP `200`（`get_coupon_by_token` 確實查詢 `public.coupons` 資料表），但每 3 天僅 1 次查詢（`0 13 */3 * *`）低於 Supabase 7 天視窗的每日活動量門檻。
   - 已將工作流改為**每日兩次**（`0 1,13 * * *` UTC）且每次依序執行 **3 筆** RPC 查詢（`KEEPALIVEPING001`–`KEEPALIVEPING003`），並提交推送至 `origin/master`（`c34572b`）；使用者亦已於 Supabase Dashboard 手動解除本次預警，目前專案為 `ACTIVE_HEALTHY`。
2. **2026–2027 節慶營業時間（Holiday Hours）上線（2026-12-19，`8b77290`）**
   - 已更新 [index.html](file:///c:/Data/Home/Antigravity/Wok%20Dragon/index.html)、[css/style.css](file:///c:/Data/Home/Antigravity/Wok%20Dragon/css/style.css)（`?v=2.2.8`）與 [js/main.js](file:///c:/Data/Home/Antigravity/Wok%20Dragon/js/main.js)（`?v=2.0.9`），加入雙分店節慶時段卡（`#loc-holiday-hours`）、JSON-LD `specialOpeningHoursSpecification` 及美東日期覆寫邏輯（含聖誕節公休推算下一營業日）。
3. **芒果雞短影音社群上架包籌備（2026-12-13，暫緩發布）**
   - 保留 `videos/flow_raw.mp4`、`videos/mango_chicken_9x16.mp4`（9:16 直式版）、`videos/mango_chicken_social_pack.md` 及 `generated/` 4:3 修圖資產，尚未對外發布。
4. **既有完成項目**：官網分店互動式 Google Maps 內嵌（`8842678`）、官網聯絡表單防騷擾改版（`bf8a1ec`）、電子 QR Code 優惠券系統（`TASK-001`，`DONE`）。

## 🚦 目前狀態
- **正式官網與優惠券系統皆已上線**：`https://wokdragon.com/`、`/#locations`、`/#contact`、`/admin/`、`/staff/`、`/coupon/`（`.tasks/` 無進行中卡片）；Supabase `wok-dragon-coupons` 為 `ACTIVE_HEALTHY`，新版每日兩次（3x 查詢）Keep-Alive 已推上 `master`。
- **社群行銷素材**：`videos/flow_raw.mp4`、`videos/mango_chicken_9x16.mp4`、`videos/mango_chicken_social_pack.md` 與 `generated/` 圖檔皆已就緒，**尚未發布至 FB / IG / TikTok**。

## ➡️ 下一步
1. 觀察改為每日兩次（每次 3 筆查詢）後，未來一週 Supabase `wok-dragon-coupons` 是否不再出現暫停預警信。
2. 確認 **Lenox Square 平安夜（12/24）開門時間**是否維持 `09:30 am`（或改為 `10:30 am`）；並於 **2027-01-02 後**移除頂部節慶公告列與 `#loc-holiday-hours` 過期時段（`initLiveHours()` 會在 1/1 後自動回復常態計算）。
3. 確認要發布後，依 `videos/mango_chicken_social_pack.md` 上架芒果雞短影音至 FB、IG Reels 與 TikTok（務必勾選 AI 生成內容標記），並可搭配 `generated/` 4:3 新圖檔排程 Google 商家檔案貼文。
4. 觀察改版後 `wokdragonsupport@gmail.com` 每日收信與表單降噪效果，於 Supabase Dashboard 確認關閉 **Allow new users to sign up**，並處理 Google 商家檔案 Chamblee 分店 **Duplicate** 狀態。

## ⚠️ 注意事項
- Google Apps Script `Code.gs` 未納入本 Git 儲存庫，修改時需於線上專案編輯並透過 **Manage deployments → Edit → New version** 更新，切勿按成 New deployment 以免 `/exec` 網址改變；本機無 Chezmoi 設定庫（`~/.local/share/chezmoi` 不存在）。
- 本儲存庫為公開 GitHub Pages 專案，**嚴禁**將帳號密碼、Webhook URL 或 `service_role` 金鑰寫入任何檔案；修改前端 CSS/JS 後務必同步遞增 `index.html` 的 `?v=...` 版本號。
- 內建預覽瀏覽器會遮蔽跨網域 `google.com` iframe 畫面且阻擋 `getUserMedia` 相機權限；檢視地圖與測試掃碼請直接於一般瀏覽器或手機 HTTPS 開啟 `https://wokdragon.com/`；Google 商家管理權限位於 `authuser=1`。

## 🕐 最後更新
- 時間：2026-12-19 19:41
- 更新者：Antigravity @ DESKTOP-V8U57EU
- Git push：✅ 已推（`8b0bbb9`）
