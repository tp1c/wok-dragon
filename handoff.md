# 交接檔（handoff.md）

> 任何 Agent、任何電腦接手前**必讀**；收工時**必更新**。本檔只放交接必需的精簡資訊，詳細脈絡放 Obsidian（若有 L3）。

## ⏯️ 目前做到哪
1. **芒果雞短影音社群上架包籌備（2026-12-13，暫緩發布）**
   - 檢視 `videos/flow_raw.mp4`（`1920×1080`、16:9、`24 fps`、`6.00` 秒、H.264 + AAC 鍋炒聲），以 `ffmpeg` 產出 IG Reels / FB Reels / TikTok 用 9:16 直式版 `videos/mango_chicken_9x16.mp4`（`1080×1920`、`6.00` 秒、約 `3.3 MB`，中央保留完整 16:9 畫面，上下以動態模糊鋪底並壓上 `WOK DRAGON` / `YUMMY MANGO CHICKEN` 與 `wokdragon.com` 安全區字卡）。
   - 產出三平台貼文與上架指引 `videos/mango_chicken_social_pack.md`（FB 本文不放外連＋第一則留言放 `https://wokdragon.com`、IG / TikTok 文案與 AI 生成內容標記提醒）；依指示暫緩對外發布，僅保留本地檔案。
   - 同步整理工作區 `generated/` 今日（12/13）更新之菜色修圖資產（移除舊 `WokDragon_MangosChicken_4x3.jpg`，納入 7 張新增 `nanobanana_4x3` / `20261213` 圖檔）。
2. **既有完成項目**：官網分店互動式 Google Maps 內嵌（`8842678`）、Supabase 每 3 天 keep-alive GitHub Actions（`b7e3516`）、官網聯絡表單防騷擾改版與 GAS 停用自動回信（`bf8a1ec`）、電子 QR Code 優惠券系統（`TASK-001`，`DONE`）。

## 🚦 目前狀態
- **正式官網與優惠券系統皆已上線**：`https://wokdragon.com/`、`/#locations`、`/#contact`、`/admin/`、`/staff/`、`/coupon/`（`.tasks/` 無進行中卡片）。
- **社群行銷素材**：`videos/flow_raw.mp4`、`videos/mango_chicken_9x16.mp4`、`videos/mango_chicken_social_pack.md` 與 `generated/` 圖檔皆已就緒，**尚未發布至 FB / IG / TikTok**。

## ➡️ 下一步
1. 確認要發布及是否補充分店地址／優惠訊息後，依 `videos/mango_chicken_social_pack.md` 上架芒果雞短影音至 FB、IG Reels 與 TikTok（務必勾選 AI 生成內容標記），並可搭配 `generated/` 4:3 新圖檔排程 Google 商家檔案貼文。
2. 觀察改版後 `wokdragonsupport@gmail.com` 每日收信與推銷／鬧場表單降噪效果，並在 Supabase Dashboard（`Authentication -> Sign In / Providers`）確認關閉 **Allow new users to sign up**。
3. 處理 Google 商家檔案 Chamblee 分店（`1891 Chamblee Tucker Rd Ste 4-2`）**Duplicate** 狀態，並規劃 12 月冬季／節慶檔期貼文搭配 QR 優惠券活動。

## ⚠️ 注意事項
- Google Apps Script `Code.gs` 未納入本 Git 儲存庫，修改時需於線上專案編輯並透過 **Manage deployments → Edit → New version** 更新，切勿按成 New deployment 以免 `/exec` 網址改變；本機無 Chezmoi 設定庫（`~/.local/share/chezmoi` 不存在）。
- 本儲存庫為公開 GitHub Pages 專案，**嚴禁**將帳號密碼、Webhook URL 或 `service_role` 金鑰寫入任何檔案；修改前端 CSS/JS 後務必同步遞增 `index.html` 的 `?v=...` 版本號。
- 內建預覽瀏覽器會遮蔽跨網域 `google.com` iframe 畫面且阻擋 `getUserMedia` 相機權限；檢視地圖與測試掃碼請直接於一般瀏覽器或手機 HTTPS 開啟 `https://wokdragon.com/`；Google 商家管理權限位於 `authuser=1`。

## 🕐 最後更新
- 時間：2026-12-13 23:59
- 更新者：Antigravity @ DESKTOP-V8U57EU
- Git push：✅ 已推（`03f6fd7`）
