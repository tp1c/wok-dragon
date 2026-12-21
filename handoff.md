# 交接檔（handoff.md）

> 任何 Agent、任何電腦接手前**必讀**；收工時**必更新**。本檔只放交接必需的精簡資訊，詳細脈絡放 Obsidian（若有 L3）。

## ⏯️ 目前做到哪
1. **Lenox Square 美食街節慶短影音剪輯與三平台上架籌備（2026-12-20）**
   - 自 `C:\Users\tpc\Downloads\VID_20261220_173755.mp4`（83s，720×1280 9:16）剪輯試吃阿姨（粉紅衣＋橘色托盤）加入美食街舞蹈慶祝的高光片段，產出三支直式影片：
     - [lenox_celebration_option_a.mp4](file:///c:/Data/Home/Antigravity/Wok%20Dragon/videos/lenox_celebration_option_a.mp4)（12.8s，無字卡：冷開場＋彩帶＋入場＋完整舞蹈互動）
     - [lenox_celebration_option_b.mp4](file:///c:/Data/Home/Antigravity/Wok%20Dragon/videos/lenox_celebration_option_b.mp4)（8.8s，無字卡：單場景快剪）
     - [lenox_celebration_final.mp4](file:///c:/Data/Home/Antigravity/Wok%20Dragon/videos/lenox_celebration_final.mp4)（15.0s，7.2 MB：採 Option A 燒入 4 張品牌圓角字卡＋2.5s `wokdragon_logo.png` 白底尾卡）
   - 已協助在 **TikTok Studio**（`Wokdragon Official`）與 **Meta Business Suite**（FB `Wokdragon Official` ＋ IG `wokdragon.official`）完成上傳與文案暫存，**皆停在最終發布按鈕前**（未自動發布）；Meta 版權檢查結果為 `No copyright issues were found.`。
   - 已撰寫 **Google Business Profile**（Lenox Square 門市）Update 貼文文案與 CTA 建議（`https://wokdragon.com/`）。
2. **Supabase Keep-Alive GitHub Actions 頻率強化（2026-12-19，`c34572b`）**
   - 已將 [supabase-keepalive.yml](file:///c:/Data/Home/Antigravity/Wok%20Dragon/.github/workflows/supabase-keepalive.yml) 改為每日兩次（`0 1,13 * * *` UTC）且每次依序執行 3 筆 RPC 查詢，專案目前為 `ACTIVE_HEALTHY`。
3. **2026–2027 節慶營業時間（Holiday Hours）上線（2026-12-19，`8b77290`）**
   - 已更新 [index.html](file:///c:/Data/Home/Antigravity/Wok%20Dragon/index.html)、[css/style.css](file:///c:/Data/Home/Antigravity/Wok%20Dragon/css/style.css)（`?v=2.2.8`）與 [js/main.js](file:///c:/Data/Home/Antigravity/Wok%20Dragon/js/main.js)（`?v=2.0.9`），加入雙分店節慶時段卡與美東日期覆寫邏輯。
4. **芒果雞短影音社群上架包籌備（2026-12-13，暫緩發布）**
   - 保留 `videos/flow_raw.mp4`、`videos/mango_chicken_9x16.mp4`、`videos/mango_chicken_social_pack.md` 及 `generated/` 4:3 修圖資產。
5. **既有完成項目**：官網分店互動式 Google Maps 內嵌（`8842678`）、官網聯絡表單防騷擾改版（`bf8a1ec`）、電子 QR Code 優惠券系統（`TASK-001`，`DONE`）。

## 🚦 目前狀態
- **正式官網與優惠券系統皆已上線**：`https://wokdragon.com/`、`/#locations`、`/#contact`、`/admin/`、`/staff/`、`/coupon/`（`.tasks/` 無進行中卡片）；Supabase `wok-dragon-coupons` 為 `ACTIVE_HEALTHY`。
- **Lenox 節慶短影音**：`lenox_celebration_final.mp4` 已於 TikTok Studio 與 Meta Business Suite（FB + IG）暫存於發布前畫面；**尚未按下發布**，新影片檔亦尚未 `git add / commit / push`（待確認是否納入公開 repo）。
- **芒果雞社群素材**：`videos/mango_chicken_9x16.mp4` 與 `videos/mango_chicken_social_pack.md` 已就緒，尚未對外發布。

## ➡️ 下一步
1. 確認是否發布 **Lenox Square 節慶短影音**至 TikTok、FB/IG Reels 及 Google Business Profile（Lenox Square 門市）；若希望避開 FB Reels 頂部標頭遮擋字卡，可先將 4 張字卡從 `y ≈ 128px` 下移至 `y ≈ 225px` 重出 `lenox_celebration_final.mp4`。
2. 觀察改為每日兩次（每次 3 筆查詢）後，未來一週 Supabase `wok-dragon-coupons` 是否不再出現暫停預警信。
3. 確認 **Lenox Square 平安夜（12/24）開門時間**是否維持 `09:30 am`（或改為 `10:30 am`）；並於 **2027-01-02 後**移除頂部節慶公告列與 `#loc-holiday-hours` 過期時段。
4. 決定何時發布芒果雞短影音（`videos/mango_chicken_social_pack.md`），於 Supabase Dashboard 確認關閉 **Allow new users to sign up**，並處理 Google 商家檔案 Chamblee 分店 **Duplicate** 狀態。

## ⚠️ 注意事項
- **FB/IG Reels 安全區**：`lenox_celebration_final.mp4` 的頂部字卡（`y ≈ 128px`）在 Facebook Reels 預覽會稍微壓在 `Wokdragon Official / Reels` 標頭後方；TikTok 與全螢幕視覺正常。
- **Google Workspace MCP 權杖過期**：`workspace` MCP 的 `personal` 帳號回傳 `invalid_grant`，需重新授權後才能直接從 Google Drive 下載檔案。
- Google Apps Script `Code.gs` 未納入本 Git 儲存庫，修改時需於線上專案透過 **Manage deployments → Edit → New version** 更新；本機無 Chezmoi 設定庫。
- 本儲存庫為公開 GitHub Pages 專案，**嚴禁**將帳號密碼、Webhook URL 或 `service_role` 金鑰寫入任何檔案；修改前端 CSS/JS 後務必同步遞增 `index.html` 的 `?v=...` 版本號。
- 內建預覽瀏覽器會遮蔽跨網域 `google.com` iframe 畫面且阻擋 `getUserMedia` 相機權限；Google 商家管理權限位於 `authuser=1`。

## 🕐 最後更新
- 時間：2026-12-20 22:55
- 更新者：Antigravity @ DESKTOP-V8U57EU
- Git push：待推（等確認是否納入新影片檔並同意 commit）
