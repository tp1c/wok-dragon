/**
 * Shared configuration, formatting, QR rendering, and Supabase helpers
 * for Wok Dragon Electronic QR Coupon System.
 */
(function (global) {
  'use strict';

  var CONFIG = {
    supabaseUrl: 'https://zhtvpedofdsmpmbqrwbo.supabase.co',
    supabaseKey: 'sb_publishable__z8rON3__kM81fGdgvnJ9A_me5q2Hvq',
    publicCouponOrigin: 'https://wokdragon.com',
    timezone: 'America/New_York'
  };

  var STORE_LABELS = {
    all: 'Lenox Square & Chamblee',
    lenox: 'Lenox Square Mall',
    chamblee: 'Chamblee (Walmart Center)'
  };

  var STORE_SHORT = {
    all: 'All Locations',
    lenox: 'Lenox Square',
    chamblee: 'Chamblee'
  };

  function createClient() {
    if (!global.supabase || typeof global.supabase.createClient !== 'function') {
      throw new Error('Supabase SDK failed to load.');
    }
    return global.supabase.createClient(CONFIG.supabaseUrl, CONFIG.supabaseKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    });
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDiscount(coupon) {
    if (!coupon) return '';
    var val = Number(coupon.discount_value);
    if (coupon.discount_type === 'percentage') {
      var pct = Number.isInteger(val) ? val : val.toFixed(1).replace(/\.0$/, '');
      return pct + '% OFF';
    }
    var amt = Number.isInteger(val) ? val : val.toFixed(2);
    return '$' + amt + ' OFF';
  }

  function formatMinSpend(minSpend) {
    var num = Number(minSpend || 0);
    if (num <= 0) return 'No minimum purchase';
    return 'Min. spend $' + (Number.isInteger(num) ? num : num.toFixed(2));
  }

  function formatShortCode(code, withPrefix) {
    var clean = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    var grouped = clean.length === 6 ? clean.slice(0, 3) + '-' + clean.slice(3) : clean;
    return withPrefix ? 'WD ' + grouped : grouped;
  }

  function normalizeManualInput(raw) {
    var text = String(raw || '').trim();
    var match = text.match(/[?&]t=([A-Za-z0-9]+)/);
    if (match) return match[1].toUpperCase();
    var clean = text.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (clean.length === 8 && clean.slice(0, 2) === 'WD') {
      clean = clean.slice(2);
    }
    return clean;
  }

  function buildCouponUrl(qrToken) {
    return CONFIG.publicCouponOrigin + '/coupon/?t=' + encodeURIComponent(qrToken);
  }

  function formatEasternDate(isoString) {
    if (!isoString) return '—';
    return new Intl.DateTimeFormat('en-US', {
      timeZone: CONFIG.timezone,
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(new Date(isoString));
  }

  function formatEasternDateTime(isoString) {
    if (!isoString) return '—';
    return new Intl.DateTimeFormat('en-US', {
      timeZone: CONFIG.timezone,
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).format(new Date(isoString)) + ' ET';
  }

  function getRemainingText(expiresIso) {
    var diffMs = new Date(expiresIso).getTime() - Date.now();
    if (diffMs <= 0) return 'Expired';
    var totalHours = Math.ceil(diffMs / 3600000);
    if (totalHours < 24) {
      return totalHours === 1 ? 'Expires in ~1 hour' : 'Expires in ' + totalHours + ' hours';
    }
    var days = Math.ceil(diffMs / 86400000);
    return days === 1 ? '1 day left' : days + ' days left';
  }

  function getStoreLabel(loc, shortMode) {
    var map = shortMode ? STORE_SHORT : STORE_LABELS;
    return map[loc] || STORE_LABELS.all;
  }

  var DRAGON_HEAD_SRC = '../assets/brand/dragon-head.png';

  function loadImage(src) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { resolve(null); };
      img.src = src;
    });
  }

  function fillRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    ctx.fill();
  }

  function renderQrSvg(text, cellSize, margin) {
    if (typeof global.qrcode !== 'function') {
      throw new Error('QR code library not loaded.');
    }
    var qr = global.qrcode(0, 'H');
    qr.addData(text);
    qr.make();
    var svg = qr.createSvgTag({
      cellSize: cellSize || 6,
      margin: margin != null ? margin : 2,
      scalable: true
    });
    return (
      '<div class="qr-logo-wrap">' +
        svg +
        '<img src="' + DRAGON_HEAD_SRC + '" alt="" class="qr-center-logo">' +
      '</div>'
    );
  }

  async function downloadQrPng(coupon) {
    if (typeof global.qrcode !== 'function') return;
    if (document.fonts && document.fonts.load) {
      try {
        await Promise.all([
          document.fonts.load('700 28px "Gotham Rounded"'),
          document.fonts.load('500 18px "Gotham Rounded"')
        ]);
      } catch (e) {
        // Fallback to sans-serif if font load fails
      }
    }

    var dragonImg = await loadImage(DRAGON_HEAD_SRC);

    var url = buildCouponUrl(coupon.qr_token);
    var qr = global.qrcode(0, 'H');
    qr.addData(url);
    qr.make();

    var count = qr.getModuleCount();
    var scale = 10;
    var pad = 40;
    var qrSize = count * scale;
    var width = qrSize + pad * 2;
    var height = width + 145;

    var canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    var ctx = canvas.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    var brandText = 'wokdragon';
    var suffixText = '  |  ' + formatDiscount(coupon);
    var brandFont = '700 28px "Gotham Rounded", sans-serif';
    var suffixFont = '700 26px "Gotham Rounded", sans-serif';

    ctx.font = brandFont;
    var brandW = ctx.measureText(brandText).width;
    ctx.font = suffixFont;
    var suffixW = ctx.measureText(suffixText).width;
    var startX = (width - (brandW + suffixW)) / 2;

    ctx.textAlign = 'left';
    ctx.font = brandFont;
    ctx.fillStyle = '#d60270';
    ctx.fillText(brandText, startX, 36);

    ctx.font = suffixFont;
    ctx.fillStyle = '#171b00';
    ctx.fillText(suffixText, startX + brandW, 36);

    var topOffset = 54;
    for (var r = 0; r < count; r++) {
      for (var c = 0; c < count; c++) {
        ctx.fillStyle = qr.isDark(r, c) ? '#171b00' : '#ffffff';
        ctx.fillRect(pad + c * scale, topOffset + r * scale, scale, scale);
      }
    }

    if (dragonImg) {
      var badgeSize = Math.round(qrSize * 0.22);
      var bx = Math.round(pad + (qrSize - badgeSize) / 2);
      var by = Math.round(topOffset + (qrSize - badgeSize) / 2);
      ctx.fillStyle = '#ffffff';
      fillRoundedRect(ctx, bx, by, badgeSize, badgeSize, Math.round(badgeSize * 0.2));

      var logoPad = Math.round(badgeSize * 0.08);
      ctx.drawImage(
        dragonImg,
        bx + logoPad,
        by + logoPad,
        badgeSize - logoPad * 2,
        badgeSize - logoPad * 2
      );
    }

    var textBase = topOffset + qrSize + 36;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#d60270';
    ctx.font = 'bold 30px monospace';
    ctx.fillText(formatShortCode(coupon.short_code, true), width / 2, textBase);

    ctx.fillStyle = '#4a5416';
    ctx.font = '500 18px "Gotham Rounded", sans-serif';
    ctx.fillText(
      getStoreLabel(coupon.valid_location, true) + '  •  Exp ' + formatEasternDate(coupon.expires_at),
      width / 2,
      textBase + 34
    );

    var link = document.createElement('a');
    link.download = 'wokdragon-coupon-' + coupon.short_code + '.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  function initPasswordToggles() {
    document.querySelectorAll('.password-toggle-btn').forEach(function (btn) {
      if (btn.dataset.toggleBound === '1') return;
      btn.dataset.toggleBound = '1';
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var targetId = btn.getAttribute('data-target');
        var input = targetId ? document.getElementById(targetId) : null;
        if (!input) return;
        var show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.textContent = show ? 'Hide' : 'Show';
        btn.setAttribute('aria-pressed', show ? 'true' : 'false');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPasswordToggles);
  } else {
    initPasswordToggles();
  }

  global.WokCoupon = {
    CONFIG: CONFIG,
    createClient: createClient,
    escapeHtml: escapeHtml,
    formatDiscount: formatDiscount,
    formatMinSpend: formatMinSpend,
    formatShortCode: formatShortCode,
    normalizeManualInput: normalizeManualInput,
    buildCouponUrl: buildCouponUrl,
    formatEasternDate: formatEasternDate,
    formatEasternDateTime: formatEasternDateTime,
    getRemainingText: getRemainingText,
    getStoreLabel: getStoreLabel,
    renderQrSvg: renderQrSvg,
    downloadQrPng: downloadQrPng
  };
})(window);
