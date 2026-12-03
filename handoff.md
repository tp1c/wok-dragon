# 交接檔（handoff.md）

> 任何 Agent、任何電腦接手前**必讀**；收工時**必更新**。本檔只放交接必需的精簡資訊，詳細脈絡放 Obsidian（若有 L3）。

## ⏯️ 目前做到哪
1. **完成 `TASK-001`：Wok Dragon 電子 QR Code 優惠券系統全端建置並上線至 `wokdragon.com`**
   - **Supabase 後端（`wok-dragon-coupons` / `zhtvpedofdsmpmbqrwbo` @ `us-east-1`）**：建立 `staff_users`、`coupons`、`coupon_lookup_attempts` 與嚴格 RLS + `SECURITY DEFINER` RPC（支援 `%` 與 `\$` 折扣、美東時間第 $N$ 天 `23:59:59` 到期、原子性 `FOR UPDATE` 防重複核銷與 6 碼查碼防暴力限流）。
   - **三大前端頁面**：管理員發券與 1–100 張批次列印卡（`/admin/`）、員工手機相機掃碼／QR 圖片上傳／6 碼手動核銷（`/staff/`）、顧客電子券面（`/coupon/?t=...`）。
   - **品牌識別與手機體驗優化**：QR Code 升級為 `H`（30%）容錯並於中央嵌入龍頭 `assets/brand/dragon-head.png`，PNG 下載與列印卡片頂部使用粉紅 `Gotham Rounded` 小寫 **`wokdragon`**；登入頁加上 `Show/Hide` 密碼切換鈕與快取版本戳記 `?v=1.0.4`。

## 🚦 目前狀態
- **正式官網與優惠券系統皆已推送至 GitHub Pages**：`https://wokdragon.com/`、`/admin/`、`/staff/`、`/coupon/`（任務卡 `.tasks/TASK-001.md` 已標記為 `DONE`）。
- **登入帳號安全提醒**：已將 Supabase 帳號信箱改為 Gmail `+別名` 避免退信，密碼僅存於使用者端密碼管理員，未寫入公開 Git 儲存庫。

## ➡️ 下一步
1. 在 Supabase Dashboard（`Authentication -> Sign In / Providers`）確認關閉 **Allow new users to sign up**，避免外部註冊造成退信警告。
2. 追蹤 Mango Chicken 與 TikTok 5 連拍貼文成效，規劃 12 月冬季／節慶檔期貼文並可搭配新上線的 QR 優惠券發放活動。
3. 處理 Google 商家檔案中 Chamblee 分店（`1891 Chamblee Tucker Rd Ste 4-2`）被標記為 **Duplicate** 的狀態。

## ⚠️ 注意事項
- 本儲存庫為公開 GitHub Pages 專案，**嚴禁**將帳號密碼或 `service_role` 金鑰寫入任何檔案；修改前端 CSS/JS 後務必同步遞增 HTML 的 `?v=...` 版本號以突破手機瀏覽器快取。
- 內建預覽瀏覽器與純桌機無鏡頭環境會阻擋 `getUserMedia` 相機權限，測試掃碼請改用 `/staff/` 的 **Upload QR Image** 或於手機 HTTPS 開啟 `https://wokdragon.com/staff/`。
- Google 商家檔案管理權限位於 `authuser=1`（非 `wokdragonsupport@gmail.com`）。

## 🕐 最後更新
- 時間：2026-12-02 22:00
- 更新者：Antigravity @ DESKTOP-V8U57EU
- Git push：✅ 已推
