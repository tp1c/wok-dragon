# 交接檔（handoff.md）

> 任何 Agent、任何電腦接手前**必讀**；收工時**必更新**。本檔只放交接必需的精簡資訊，詳細脈絡放 Obsidian（若有 L3）。

## ⏯️ 目前做到哪
1. **完成官網聯絡表單防騷擾改版與 GAS 停用自動回信（`wokdragon.com`、`bf8a1ec`）**
   - **前端分流與確認畫面（`index.html` `?v=2.2.6`/`?v=2.0.6`、`css/style.css`、`js/main.js`）**：主旨改為必填 `What is this about? *`（`delivery` / `catering` / `menu` / `other`）；選 `Delivery Problem` 時動態必填 `Delivery App`、`Order Date`、`Order Number / approx. time` 並自動封裝進 `message` 與 `_subject`；取消 6 秒自動清除改為常駐顯示 `Message Received`（僅針對訂單等需回覆案件於 24 個工作小時內聯繫）與 `Send Another Message` 重設鈕。
   - **Google Apps Script（`wokdragon website` / `Code.gs`）**：移除自動回覆顧客信件段落（第 4 節），並將蜜罐（`website`）與主題白名單／非空白檢查移至 `JSON.parse` 區塊外統一攔截，已更新原部署為新版本並實測通過。
2. **既有完成項目（`TASK-001`，`DONE`）**：電子 QR Code 優惠券系統（Supabase `wok-dragon-coupons` + `/admin/` + `/staff/` + `/coupon/`）持續線上運行。

## 🚦 目前狀態
- **正式官網與優惠券系統皆已上線**：`https://wokdragon.com/`、`/#contact`、`/admin/`、`/staff/`、`/coupon/`（`.tasks/` 無進行中卡片）。
- **聯絡表單運作模式**：不寄發自動確認信，僅轉寄通知信至 `wokdragonsupport@gmail.com` 供每日人工／Muse AI 分流後再回覆真實顧客。

## ➡️ 下一步
1. 觀察改版後 `wokdragonsupport@gmail.com` 每日收信與推銷／鬧場表單降噪效果，視需要再調整 GAS 關鍵字或頻率限制。
2. 在 Supabase Dashboard（`Authentication -> Sign In / Providers`）確認關閉 **Allow new users to sign up**，避免外部註冊造成退信警告。
3. 追蹤 Mango Chicken 與 TikTok 5 連拍貼文成效，規劃 12 月冬季／節慶檔期貼文並搭配 QR 優惠券活動；另處理 Google 商家檔案 Chamblee 分店（`1891 Chamblee Tucker Rd Ste 4-2`）**Duplicate** 狀態。

## ⚠️ 注意事項
- Google Apps Script `Code.gs` 未納入本 Git 儲存庫，修改時需於線上專案編輯並透過 **Manage deployments → Edit → New version** 更新，切勿按成 New deployment 以免 `/exec` 網址改變；本機無 Chezmoi 設定庫（`~/.local/share/chezmoi` 不存在）。
- 本儲存庫為公開 GitHub Pages 專案，**嚴禁**將帳號密碼、Webhook URL 或 `service_role` 金鑰寫入任何檔案；修改前端 CSS/JS 後務必同步遞增 `index.html` 的 `?v=...` 版本號。
- 內建預覽瀏覽器與純桌機無鏡頭環境會阻擋 `getUserMedia` 相機權限，測試掃碼請改用 `/staff/` 的 **Upload QR Image** 或於手機 HTTPS 開啟 `https://wokdragon.com/staff/`；Google 商家管理權限位於 `authuser=1`。

## 🕐 最後更新
- 時間：2026-12-06 22:53
- 更新者：Antigravity @ DESKTOP-V8U57EU
- Git push：✅ 已推
