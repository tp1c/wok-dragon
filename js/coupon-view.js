/**
 * Customer electronic coupon display page (/coupon/?t=<qr_token>).
 */
(function () {
  'use strict';

  var W = window.WokCoupon;
  var loadingEl = document.getElementById('coupon-loading');
  var errorEl = document.getElementById('coupon-error');
  var errorMsgEl = document.getElementById('coupon-error-msg');
  var cardEl = document.getElementById('coupon-card');
  var printBtn = document.getElementById('btn-print-coupon');

  function showError(msg) {
    loadingEl.classList.add('hidden');
    cardEl.classList.add('hidden');
    errorMsgEl.textContent = msg;
    errorEl.classList.remove('hidden');
  }

  function renderCoupon(coupon, token) {
    document.getElementById('pass-campaign').textContent = coupon.campaign_name || 'Loyalty Reward';
    document.getElementById('pass-discount').textContent = W.formatDiscount(coupon);
    document.getElementById('pass-min-spend').textContent = W.formatMinSpend(coupon.min_spend);
    document.getElementById('pass-manual-code').textContent = W.formatShortCode(coupon.short_code, true);
    document.getElementById('pass-location').textContent = W.getStoreLabel(coupon.valid_location, false);
    document.getElementById('pass-expires').textContent =
      W.formatEasternDate(coupon.expires_at) + ' (' + W.getRemainingText(coupon.expires_at) + ')';

    if (coupon.customer_label) {
      document.getElementById('pass-customer').textContent = coupon.customer_label;
      document.getElementById('pass-customer-row').classList.remove('hidden');
    }

    var stripEl = document.getElementById('pass-status-strip');
    var statusTextEl = document.getElementById('pass-status-text');
    stripEl.className = 'pass-status-strip status-' + coupon.status;

    if (coupon.status === 'active') {
      statusTextEl.textContent = 'Valid • ' + W.getRemainingText(coupon.expires_at);
      cardEl.classList.remove('is-inactive');
      printBtn.classList.remove('hidden');
    } else if (coupon.status === 'redeemed') {
      statusTextEl.textContent = 'Already Redeemed';
      cardEl.classList.add('is-inactive');
      document.getElementById('pass-redeemed').textContent =
        W.formatEasternDateTime(coupon.redeemed_at) +
        (coupon.redeemed_store ? ' at ' + W.getStoreLabel(coupon.redeemed_store, true) : '');
      document.getElementById('pass-redeemed-row').classList.remove('hidden');
    } else if (coupon.status === 'expired') {
      statusTextEl.textContent = 'Expired';
      cardEl.classList.add('is-inactive');
    } else {
      statusTextEl.textContent = 'Voided / Inactive';
      cardEl.classList.add('is-inactive');
    }

    document.getElementById('pass-qr-frame').innerHTML = W.renderQrSvg(W.buildCouponUrl(token), 6, 2);

    loadingEl.classList.add('hidden');
    errorEl.classList.add('hidden');
    cardEl.classList.remove('hidden');
  }

  async function init() {
    var params = new URLSearchParams(window.location.search);
    var token = (params.get('t') || '').trim().toUpperCase();

    if (!token || token.length < 12) {
      showError('Missing or invalid coupon token. Please scan the full QR code or open the link sent to you.');
      return;
    }

    try {
      var client = W.createClient();
      var res = await client.rpc('get_coupon_by_token', { p_token: token });
      if (res.error) throw res.error;
      if (!res.data || !res.data.ok || !res.data.coupon) {
        showError('We could not find an active or past coupon matching this QR code.');
        return;
      }
      renderCoupon(res.data.coupon, token);
    } catch (err) {
      console.error(err);
      showError('Unable to verify coupon right now. Please try again in a moment.');
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
