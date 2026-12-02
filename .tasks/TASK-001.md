---
id: TASK-001
status: DONE
priority: HIGH
assignee: Core-Developer
reviewer: QA-Reviewer
source_issue: ""
created_at: 2026-12-02T17:58:00
updated_at: 2026-12-02T18:02:00
---

# 📋 任務名稱：Wok Dragon 電子 QR Code 優惠券系統（發券／領券／手機掃碼與短碼核銷）

## 1. 上下文指針 (Context Pointers)
- 專案藍圖：[AGENTS.md](file:///c:/Data/Home/Antigravity/Wok%20Dragon/AGENTS.md)
- 設計系統：[style.css](file:///c:/Data/Home/Antigravity/Wok%20Dragon/css/style.css#L1-L120)
- 首頁參考：[index.html](file:///c:/Data/Home/Antigravity/Wok%20Dragon/index.html#L1-L120)

## 2. 實作範圍與邊界 (Scope & Boundaries)
- **允許更動**：
  - Supabase 專案 `zhtvpedofdsmpmbqrwbo`（schema、RLS、`SECURITY DEFINER` RPCs、初始帳號）
  - 新增 `js/coupon-config.js`、`css/coupon.css`
  - 新增 `coupon/index.html`、`js/coupon-view.js`（顧客憑證頁）
  - 新增 `staff/index.html`、`js/staff-portal.js`（員工手機掃碼＋6碼手動核銷頁）
  - 新增 `admin/index.html`、`js/admin-portal.js`（管理員發券＋批次列印卡＋管理列表）
- **禁區 (Out-of-Bounds)**：
  - 不修改公開首頁 `index.html`、`js/main.js`、`css/style.css` 現有版面與邏輯
  - 不將任何密碼或 `service_role` 金鑰寫入 Git 追蹤檔案

## 3. 驗收清單 (Definition of Done)
- [x] Supabase 資料表啟用 RLS，匿名端僅能透過 `get_coupon_by_token` 查詢單張券，無法透過 6 碼暴力列舉
- [x] 支援百分比折扣（`%`）與固定金額折抵（`$`），並以美東時間 `America/New_York` 計算 $N$ 天後 `23:59:59` 到期
- [x] 員工端 `/staff/` 支援手機相機掃描螢幕或紙本 QR Code，以及 6 碼短碼（如 `7K4-M9P`）手動查詢與原子性核銷
- [x] 管理端 `/admin/` 支援單張與批次（1–100 張）發券、複製顧客連結、下載 QR PNG 與瀏覽器列印裁切卡片排版
- [x] 端到端測試涵蓋：發券、顧客查券、員工短碼/QR 查詢、核銷、重複核銷阻擋、跨店限制與撤銷流程

---

## 4. 交付結果 (Developer 回填)
- **實作狀態**：已完成並驗證通過
- **變更摘要**：
  - Supabase 專案 `zhtvpedofdsmpmbqrwbo`：建立 `staff_users`、`coupons`、`coupon_lookup_attempts` 與 RLS / RPC 函式（`create_coupon_system` migration），並建立初始 `admin` 與雙分店 `staff` 帳號
  - `js/coupon-config.js` / `css/coupon.css`：共用設定、格式化、QR SVG/PNG 產生器與響應式／列印樣式
  - `coupon/index.html` / `js/coupon-view.js`：顧客電子優惠券檢視頁
  - `staff/index.html` / `js/staff-portal.js`：員工手機相機掃碼＋6 碼手動輸入驗證與原子性核銷頁
  - `admin/index.html` / `js/admin-portal.js`：管理員單張與批次發券、可列印卡片排版與查詢撤銷後台
- **測試命令與執行結果**：
  - 10 項 Supabase API／安全／權限／核銷整合測試全數通過（`ALL_API_TESTS_PASSED`），測試資料已清除
  - 本機 HTTP 預覽瀏覽器驗證 `/admin/`、`/staff/`、`/coupon/`（1280x800 與 390x844），30 個資源皆 HTTP 200、0 錯誤
- **自我檢核**：
  - [x] 無多餘除錯代碼
  - [x] 測試 100% 通過
  - [x] 未將密碼或 `service_role` 金鑰寫入任何檔案

---

## 5. 審查決議 (Reviewer 回填)
- **審查結論**：[x] PASS (通過)  [ ] REVISE (退回修改)
- **檢核清單**：
  - [x] 完全符合驗收清單 (DoD)
  - [x] 單元測試／整合測試涵蓋異常邊界
  - [x] 無安全性隱患與憑證洩漏
  - [x] 未改動任何禁區檔案

### 審查意見與建議
> PASS：資料庫採 RLS + `SECURITY DEFINER` RPC 雙碼防護（16 碼 QR Token 與僅限已登入員工的 6 碼手動短碼＋防暴力限流），並保留 `index.html` 公開首頁不受影響。
