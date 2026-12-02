/**
 * Staff mobile QR scanner & 6-character manual coupon redemption portal (/staff/).
 */
(function () {
  'use strict';

  var W = window.WokCoupon;
  var client = null;
  var staffProfile = null;
  var html5Qr = null;
  var isScanning = false;
  var lastHandledInput = '';

  var loginSection = document.getElementById('login-section');
  var workspace = document.getElementById('staff-workspace');
  var loginError = document.getElementById('login-error');
  var badgeEl = document.getElementById('staff-badge');
  var openAdminBtn = document.getElementById('btn-open-admin');
  var signOutBtn = document.getElementById('btn-sign-out');
  var storeSubtitle = document.getElementById('staff-store-subtitle');
  var adminPickerWrap = document.getElementById('admin-store-picker-wrap');
  var adminPicker = document.getElementById('admin-store-picker');

  var placeholderEl = document.getElementById('qr-reader-placeholder');
  var readerEl = document.getElementById('qr-reader');
  var scannerControls = document.getElementById('scanner-controls');
  var qrFileInput = document.getElementById('qr-file-input');
  var manualInput = document.getElementById('manual-code-input');
  var feedbackEl = document.getElementById('lookup-feedback');
  var recentListEl = document.getElementById('recent-list');

  function getActiveStore() {
    if (!staffProfile) return 'lenox';
    if (staffProfile.store_location === 'all') {
      return adminPicker.value || 'lenox';
    }
    return staffProfile.store_location;
  }

  function playBeep(success) {
    try {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      var ctx = new AudioCtx();
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = success ? 880 : 320;
      gain.gain.value = 0.08;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.14);
    } catch (e) {
      // Audio feedback is optional
    }
  }

  function showLoginError(msg) {
    loginError.textContent = msg;
    loginError.classList.remove('hidden');
  }

  async function stopScanner() {
    if (html5Qr && isScanning) {
      try {
        await html5Qr.stop();
      } catch (e) {
        // ignore stop race
      }
    }
    isScanning = false;
    readerEl.classList.add('hidden');
    scannerControls.classList.add('hidden');
    placeholderEl.classList.remove('hidden');
  }

  async function startScanner() {
    if (typeof window.Html5Qrcode !== 'function') {
      renderSimpleError('Camera scanner library failed to load. Please use "Upload QR Image" or the 6-character manual input below.', 'Camera Unavailable');
      return;
    }
    if (isScanning) return;

    placeholderEl.classList.add('hidden');
    readerEl.classList.remove('hidden');
    scannerControls.classList.remove('hidden');

    if (!html5Qr) {
      html5Qr = new window.Html5Qrcode('qr-reader');
    }

    var scanConfig = { fps: 10, qrbox: { width: 220, height: 220 } };
    var onDecoded = function (decodedText) {
      if (!decodedText || decodedText === lastHandledInput) return;
      lastHandledInput = decodedText;
      stopScanner();
      lookupCoupon(decodedText);
    };

    try {
      isScanning = true;
      await html5Qr.start({ facingMode: 'environment' }, scanConfig, onDecoded);
    } catch (err) {
      try {
        var cameras = await window.Html5Qrcode.getCameras();
        if (cameras && cameras.length > 0) {
          await html5Qr.start(cameras[0].id, scanConfig, onDecoded);
          return;
        }
      } catch (fallbackErr) {
        // Ignore fallback error and show clear guidance below
      }
      isScanning = false;
      readerEl.classList.add('hidden');
      scannerControls.classList.add('hidden');
      placeholderEl.classList.remove('hidden');
      renderSimpleError(
        'Camera permission is blocked or no camera is available in this browser pane. You can test QR decoding with "Upload QR Image", use a real phone camera on https://wokdragon.com/staff/, or type the 6-character code below.',
        'Camera Unavailable'
      );
    }
  }

  async function handleQrFileUpload(file) {
    if (!file || typeof window.Html5Qrcode !== 'function') return;
    await stopScanner();
    if (!html5Qr) {
      html5Qr = new window.Html5Qrcode('qr-reader');
    }
    try {
      var decodedText = await html5Qr.scanFile(file, false);
      lastHandledInput = decodedText;
      lookupCoupon(decodedText);
    } catch (err) {
      renderSimpleError('Could not detect a valid QR code in that image. Please try another PNG/photo or enter the 6-character code manually.', 'QR Image Not Recognized');
    } finally {
      qrFileInput.value = '';
    }
  }

  function renderSimpleError(msg, heading) {
    feedbackEl.className = 'result-panel invalid';
    feedbackEl.innerHTML =
      '<div style="font-weight:700; color:#a63000;">' + W.escapeHtml(heading || 'Unable to Validate') + '</div>' +
      '<p style="margin-top:0.35rem;">' + W.escapeHtml(msg) + '</p>' +
      '<button type="button" class="btn-outline btn-sm-pill" style="margin-top:0.75rem;" id="btn-reset-check">Scan / Enter Another</button>';
    feedbackEl.classList.remove('hidden');
    document.getElementById('btn-reset-check').addEventListener('click', resetForNext);
  }

  function resetForNext() {
    lastHandledInput = '';
    manualInput.value = '';
    feedbackEl.classList.add('hidden');
    feedbackEl.innerHTML = '';
    manualInput.focus();
  }

  function renderLookupResult(data) {
    var c = data.coupon;
    var activeStore = getActiveStore();
    var wrongStore = c.valid_location !== 'all' && c.valid_location !== activeStore;
    var isUsable = c.status === 'active' && !wrongStore;

    var statusLabel = 'VALID COUPON';
    var panelClass = 'result-panel valid';
    var reasonHtml = '';

    if (c.status === 'redeemed') {
      panelClass = 'result-panel invalid';
      statusLabel = 'ALREADY REDEEMED';
      reasonHtml = '<p style="color:#a63000; font-weight:700;">Used on ' +
        W.escapeHtml(W.formatEasternDateTime(c.redeemed_at)) +
        (c.redeemed_store ? ' at ' + W.escapeHtml(W.getStoreLabel(c.redeemed_store, true)) : '') +
        '</p>';
    } else if (c.status === 'expired') {
      panelClass = 'result-panel invalid';
      statusLabel = 'EXPIRED';
      reasonHtml = '<p style="color:#a63000; font-weight:700;">Expired on ' +
        W.escapeHtml(W.formatEasternDateTime(c.expires_at)) + '</p>';
    } else if (c.status === 'revoked') {
      panelClass = 'result-panel invalid';
      statusLabel = 'VOIDED BY MANAGEMENT';
    } else if (wrongStore) {
      panelClass = 'result-panel invalid';
      statusLabel = 'WRONG LOCATION';
      reasonHtml = '<p style="color:#a63000; font-weight:700;">Only valid at ' +
        W.escapeHtml(W.getStoreLabel(c.valid_location, false)) + '.</p>';
    }

    playBeep(isUsable);

    var html =
      '<div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">' +
        '<span class="pill-badge ' + (isUsable ? 'pill-active' : 'pill-expired') + '">' + statusLabel + '</span>' +
        '<span style="font-family:monospace; font-weight:700;">' + W.escapeHtml(W.formatShortCode(c.short_code, true)) + '</span>' +
      '</div>' +
      '<div class="result-discount">' + W.escapeHtml(W.formatDiscount(c)) + '</div>' +
      '<p style="font-weight:700; margin-bottom:0.35rem;">' + W.escapeHtml(c.campaign_name) + ' &bull; ' + W.escapeHtml(W.formatMinSpend(c.min_spend)) + '</p>' +
      '<p style="font-size:0.88rem; color:var(--text-secondary);">Valid at: <strong>' + W.escapeHtml(W.getStoreLabel(c.valid_location, false)) + '</strong></p>' +
      '<p style="font-size:0.88rem; color:var(--text-secondary); margin-bottom:0.6rem;">Expires: <strong>' + W.escapeHtml(W.formatEasternDate(c.expires_at)) + '</strong> (' + W.escapeHtml(W.getRemainingText(c.expires_at)) + ')</p>' +
      (c.customer_label ? '<p style="font-size:0.88rem;">Customer: <strong>' + W.escapeHtml(c.customer_label) + '</strong></p>' : '') +
      (c.notes ? '<p style="font-size:0.84rem; color:var(--text-muted);">Note: ' + W.escapeHtml(c.notes) + '</p>' : '') +
      reasonHtml +
      '<div style="display:flex; flex-wrap:wrap; gap:0.6rem; margin-top:1rem;">';

    if (isUsable) {
      html += '<button type="button" id="btn-confirm-redeem" class="btn-green" style="flex:1 1 200px;">Confirm &amp; Redeem Now</button>';
    }
    html += '<button type="button" id="btn-next-coupon" class="btn-outline">Check Next</button></div>';

    feedbackEl.className = panelClass;
    feedbackEl.innerHTML = html;
    feedbackEl.classList.remove('hidden');

    document.getElementById('btn-next-coupon').addEventListener('click', resetForNext);
    var redeemBtn = document.getElementById('btn-confirm-redeem');
    if (redeemBtn) {
      redeemBtn.addEventListener('click', function () {
        redeemCoupon(c.id, activeStore, redeemBtn);
      });
    }
  }

  async function lookupCoupon(rawInput) {
    var trimmed = String(rawInput || '').trim();
    if (!trimmed) return;

    feedbackEl.className = 'result-panel';
    feedbackEl.innerHTML = '<p>Checking coupon...</p>';
    feedbackEl.classList.remove('hidden');

    try {
      var res = await client.rpc('lookup_coupon_for_staff', { p_input: trimmed });
      if (res.error) throw res.error;
      if (!res.data || !res.data.ok) {
        playBeep(false);
        renderSimpleError((res.data && res.data.message) || 'Coupon not found.');
        return;
      }
      renderLookupResult(res.data);
    } catch (err) {
      console.error(err);
      renderSimpleError('Connection error while checking coupon. Please try again.');
    }
  }

  async function redeemCoupon(couponId, store, btn) {
    btn.disabled = true;
    btn.textContent = 'Redeeming...';
    try {
      var res = await client.rpc('redeem_coupon', {
        p_coupon_id: couponId,
        p_store: store
      });
      if (res.error) throw res.error;
      if (!res.data || !res.data.ok) {
        playBeep(false);
        renderSimpleError((res.data && res.data.message) || 'Could not redeem coupon.');
        return;
      }

      var c = res.data.coupon;
      playBeep(true);
      feedbackEl.className = 'result-panel redeemed-done';
      feedbackEl.innerHTML =
        '<span class="pill-badge pill-redeemed">REDEEMED SUCCESSFULLY</span>' +
        '<div class="result-discount">' + W.escapeHtml(W.formatDiscount(c)) + '</div>' +
        '<p>Code <strong>' + W.escapeHtml(W.formatShortCode(c.short_code, true)) + '</strong> marked as used at <strong>' +
        W.escapeHtml(W.getStoreLabel(c.redeemed_store, true)) + '</strong> (' +
        W.escapeHtml(W.formatEasternDateTime(c.redeemed_at)) + ').</p>' +
        '<p style="font-size:0.86rem; color:var(--text-secondary); margin-top:0.35rem;">Apply this discount in your POS register.</p>' +
        '<div style="margin-top:1rem;"><button type="button" id="btn-after-redeem" class="btn-brand">Scan / Enter Next Coupon</button></div>';

      document.getElementById('btn-after-redeem').addEventListener('click', function () {
        resetForNext();
        startScanner();
      });
      loadRecentRedemptions();
    } catch (err) {
      console.error(err);
      renderSimpleError('Network error while redeeming. Please check connection and retry.');
    }
  }

  async function loadRecentRedemptions() {
    try {
      var res = await client.rpc('get_recent_redemptions_for_staff', { p_limit: 12 });
      if (res.error) throw res.error;
      var items = (res.data && res.data.items) || [];
      if (!items.length) {
        recentListEl.innerHTML = '<p>No redemptions recorded yet.</p>';
        return;
      }
      recentListEl.innerHTML = items.map(function (item) {
        return (
          '<div style="display:flex; justify-content:space-between; gap:0.75rem; padding:0.55rem 0; border-bottom:1px solid var(--border-subtle);">' +
            '<div><strong>' + W.escapeHtml(W.formatDiscount(item)) + '</strong> ' +
              '<span style="font-family:monospace; color:var(--brand-pink);">' + W.escapeHtml(W.formatShortCode(item.short_code, false)) + '</span>' +
              (item.customer_label ? '<div style="font-size:0.78rem; color:var(--text-muted);">' + W.escapeHtml(item.customer_label) + '</div>' : '') +
            '</div>' +
            '<div style="text-align:right; font-size:0.78rem; color:var(--text-muted);">' +
              '<div>' + W.escapeHtml(W.getStoreLabel(item.redeemed_store, true)) + '</div>' +
              '<div>' + W.escapeHtml(W.formatEasternDateTime(item.redeemed_at)) + '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');
    } catch (err) {
      recentListEl.textContent = 'Could not load recent redemptions.';
    }
  }

  async function loadSession() {
    var sessionRes = await client.auth.getSession();
    var session = sessionRes.data && sessionRes.data.session;
    if (!session) {
      staffProfile = null;
      await stopScanner();
      workspace.classList.add('hidden');
      openAdminBtn.classList.add('hidden');
      signOutBtn.classList.add('hidden');
      badgeEl.textContent = 'Staff Portal';
      loginSection.classList.remove('hidden');
      return;
    }

    var profRes = await client.rpc('get_my_staff_profile');
    if (profRes.error || !profRes.data || !profRes.data.ok) {
      await client.auth.signOut();
      showLoginError('This account is not registered as active Wokdragon staff.');
      return;
    }

    staffProfile = profRes.data.staff;
    loginError.classList.add('hidden');
    loginSection.classList.add('hidden');
    workspace.classList.remove('hidden');
    signOutBtn.classList.remove('hidden');

    badgeEl.textContent = staffProfile.display_name;
    storeSubtitle.textContent =
      staffProfile.store_location === 'all'
        ? 'Manager mode — choose redeeming store before confirming'
        : 'Store locked to: ' + W.getStoreLabel(staffProfile.store_location, false);

    if (staffProfile.role === 'admin') {
      openAdminBtn.classList.remove('hidden');
    } else {
      openAdminBtn.classList.add('hidden');
    }

    if (staffProfile.store_location === 'all') {
      adminPickerWrap.classList.remove('hidden');
    } else {
      adminPickerWrap.classList.add('hidden');
    }

    loadRecentRedemptions();
  }

  function bindEvents() {
    document.getElementById('login-form').addEventListener('submit', async function (e) {
      e.preventDefault();
      var btn = document.getElementById('btn-login');
      btn.disabled = true;
      btn.textContent = 'Signing in...';
      loginError.classList.add('hidden');
      try {
        var res = await client.auth.signInWithPassword({
          email: document.getElementById('login-email').value.trim(),
          password: document.getElementById('login-password').value
        });
        if (res.error) {
          showLoginError(res.error.message || 'Invalid email or password.');
        } else {
          await loadSession();
        }
      } catch (err) {
        showLoginError('Unable to reach authentication server.');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Sign In to Register Tool';
      }
    });

    signOutBtn.addEventListener('click', async function () {
      await client.auth.signOut();
      await loadSession();
    });

    document.getElementById('btn-start-scan').addEventListener('click', startScanner);
    document.getElementById('btn-stop-scan').addEventListener('click', stopScanner);
    document.getElementById('btn-scan-file').addEventListener('click', function () {
      qrFileInput.click();
    });
    qrFileInput.addEventListener('change', function () {
      if (qrFileInput.files && qrFileInput.files[0]) {
        handleQrFileUpload(qrFileInput.files[0]);
      }
    });
    document.getElementById('btn-refresh-recent').addEventListener('click', loadRecentRedemptions);

    document.getElementById('manual-form').addEventListener('submit', function (e) {
      e.preventDefault();
      lookupCoupon(manualInput.value);
    });

    manualInput.addEventListener('input', function () {
      var clean = W.normalizeManualInput(manualInput.value);
      if (clean.length === 6 && clean !== lastHandledInput) {
        lastHandledInput = clean;
        lookupCoupon(clean);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    client = W.createClient();
    bindEvents();
    loadSession();
  });
})();
