/**
 * Admin coupon issuance, batch QR card printing, and management portal (/admin/).
 */
(function () {
  'use strict';

  var W = window.WokCoupon;
  var client = null;
  var adminProfile = null;
  var currentRows = [];

  var loginWrap = document.getElementById('admin-login-wrap');
  var workspace = document.getElementById('admin-workspace');
  var loginError = document.getElementById('admin-login-error');
  var signOutBtn = document.getElementById('btn-admin-signout');
  var badgeEl = document.getElementById('admin-badge');

  var createAlert = document.getElementById('create-alert');
  var typeSelect = document.getElementById('f-type');
  var valueInput = document.getElementById('f-value');
  var valueLabel = document.getElementById('lbl-value');
  var daysInput = document.getElementById('f-days');

  var printSheetCard = document.getElementById('print-sheet-card');
  var printSheetTitle = document.getElementById('print-sheet-title');
  var printGrid = document.getElementById('print-cards-grid');

  var filterSearch = document.getElementById('filter-search');
  var filterStatus = document.getElementById('filter-status');
  var tbody = document.getElementById('coupons-tbody');

  function showLoginError(msg) {
    loginError.innerHTML = msg;
    loginError.classList.remove('hidden');
  }

  function showCreateAlert(msg, isError) {
    createAlert.className = 'alert-banner ' + (isError ? 'alert-error' : 'alert-info');
    createAlert.textContent = msg;
    createAlert.classList.remove('hidden');
  }

  function renderPrintCards(coupons, headingText) {
    printSheetTitle.textContent = headingText || ('Generated ' + coupons.length + ' Coupon(s)');
    printGrid.innerHTML = coupons.map(function (c, idx) {
      var url = W.buildCouponUrl(c.qr_token);
      var svg = W.renderQrSvg(url, 5, 1);
      return (
        '<div class="print-card-item">' +
          '<div class="print-card-brand">Wokdragon Loyalty</div>' +
          '<div class="print-card-offer">' + W.escapeHtml(W.formatDiscount(c)) + '</div>' +
          '<div class="print-card-qr">' + svg + '</div>' +
          '<div class="print-card-code">' + W.escapeHtml(W.formatShortCode(c.short_code, true)) + '</div>' +
          '<div class="print-card-meta">' +
            W.escapeHtml(W.formatMinSpend(c.min_spend)) + '<br>' +
            W.escapeHtml(W.getStoreLabel(c.valid_location, true)) + ' &bull; Exp ' + W.escapeHtml(W.formatEasternDate(c.expires_at)) +
            (c.customer_label ? '<br><strong>' + W.escapeHtml(c.customer_label) + '</strong>' : '') +
          '</div>' +
          '<div class="print-card-actions" style="display:flex; justify-content:center; gap:0.35rem; margin-top:0.65rem; flex-wrap:wrap;">' +
            '<button type="button" class="btn-outline btn-sm-pill js-copy-link" data-url="' + W.escapeHtml(url) + '">Copy Link</button>' +
            '<button type="button" class="btn-outline btn-sm-pill js-dl-png" data-idx="' + idx + '">PNG</button>' +
            '<a href="' + W.escapeHtml(url) + '" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm-pill">Open</a>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    printSheetCard.classList.remove('hidden');

    printGrid.querySelectorAll('.js-copy-link').forEach(function (btn) {
      btn.addEventListener('click', function () {
        navigator.clipboard.writeText(btn.getAttribute('data-url')).then(function () {
          var orig = btn.textContent;
          btn.textContent = 'Copied!';
          setTimeout(function () { btn.textContent = orig; }, 1400);
        });
      });
    });

    printGrid.querySelectorAll('.js-dl-png').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = coupons[Number(btn.getAttribute('data-idx'))];
        if (item) W.downloadQrPng(item);
      });
    });
  }

  async function loadCoupons() {
    try {
      var res = await client.rpc('list_coupons_for_admin', {
        p_status: filterStatus.value || 'all',
        p_search: filterSearch.value || '',
        p_limit: 120
      });
      if (res.error) throw res.error;
      if (!res.data || !res.data.ok) {
        tbody.innerHTML = '<tr><td colspan="7">Unable to load coupons.</td></tr>';
        return;
      }

      var s = res.data.stats || {};
      document.getElementById('stat-total').textContent = s.total || 0;
      document.getElementById('stat-active').textContent = s.active || 0;
      document.getElementById('stat-redeemed').textContent = s.redeemed || 0;
      document.getElementById('stat-expired').textContent = (s.expired || 0) + (s.revoked || 0);

      currentRows = res.data.items || [];
      if (!currentRows.length) {
        tbody.innerHTML = '<tr><td colspan="7" style="color:var(--text-muted);">No coupons match this filter.</td></tr>';
        return;
      }

      tbody.innerHTML = currentRows.map(function (c, idx) {
        var pillClass = 'pill-' + c.status;
        var extra = c.status === 'redeemed' && c.redeemed_store
          ? '<div style="font-size:0.75rem; color:var(--text-muted);">' + W.escapeHtml(W.getStoreLabel(c.redeemed_store, true)) + ' &bull; ' + W.escapeHtml(W.formatEasternDateTime(c.redeemed_at)) + '</div>'
          : '';
        return (
          '<tr>' +
            '<td><strong style="font-family:monospace; color:var(--brand-pink);">' + W.escapeHtml(W.formatShortCode(c.short_code, false)) + '</strong></td>' +
            '<td><strong>' + W.escapeHtml(W.formatDiscount(c)) + '</strong><div style="font-size:0.75rem; color:var(--text-muted);">' + W.escapeHtml(W.formatMinSpend(c.min_spend)) + '</div></td>' +
            '<td>' + W.escapeHtml(c.customer_label || '—') + '<div style="font-size:0.75rem; color:var(--text-muted);">' + W.escapeHtml(c.campaign_name) + '</div></td>' +
            '<td>' + W.escapeHtml(W.getStoreLabel(c.valid_location, true)) + '</td>' +
            '<td>' + W.escapeHtml(W.formatEasternDate(c.expires_at)) + '</td>' +
            '<td><span class="pill-badge ' + pillClass + '">' + W.escapeHtml(c.status) + '</span>' + extra + '</td>' +
            '<td>' +
              '<div style="display:flex; gap:0.35rem; flex-wrap:wrap;">' +
                '<button type="button" class="btn-outline btn-sm-pill js-row-card" data-idx="' + idx + '">QR Card</button>' +
                (c.status === 'active'
                  ? '<button type="button" class="btn-outline btn-sm-pill js-row-revoke" data-id="' + W.escapeHtml(c.id) + '" style="color:#a63000;">Void</button>'
                  : '') +
              '</div>' +
            '</td>' +
          '</tr>'
        );
      }).join('');

      tbody.querySelectorAll('.js-row-card').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var item = currentRows[Number(btn.getAttribute('data-idx'))];
          if (item) {
            renderPrintCards([item], 'Coupon Card: ' + W.formatShortCode(item.short_code, true));
            printSheetCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });

      tbody.querySelectorAll('.js-row-revoke').forEach(function (btn) {
        btn.addEventListener('click', async function () {
          if (!window.confirm('Void this active coupon so it can no longer be redeemed?')) return;
          btn.disabled = true;
          var resRev = await client.rpc('revoke_coupon', { p_coupon_id: btn.getAttribute('data-id') });
          if (resRev.error || !resRev.data || !resRev.data.ok) {
            window.alert('Could not void coupon.');
          }
          loadCoupons();
        });
      });
    } catch (err) {
      console.error(err);
      tbody.innerHTML = '<tr><td colspan="7">Error loading coupons.</td></tr>';
    }
  }

  async function loadSession() {
    var sessionRes = await client.auth.getSession();
    var session = sessionRes.data && sessionRes.data.session;
    if (!session) {
      adminProfile = null;
      workspace.classList.add('hidden');
      signOutBtn.classList.add('hidden');
      loginWrap.classList.remove('hidden');
      return;
    }

    var profRes = await client.rpc('get_my_staff_profile');
    if (profRes.error || !profRes.data || !profRes.data.ok) {
      await client.auth.signOut();
      showLoginError('This account is not authorized.');
      return;
    }

    if (profRes.data.staff.role !== 'admin') {
      await client.auth.signOut();
      showLoginError(
        'Store staff accounts cannot open the Manager Admin page. Please use the <a href="../staff/" style="text-decoration:underline; font-weight:700;">Staff Scanner Portal</a>.'
      );
      return;
    }

    adminProfile = profRes.data.staff;
    badgeEl.textContent = adminProfile.display_name;
    loginError.classList.add('hidden');
    loginWrap.classList.add('hidden');
    workspace.classList.remove('hidden');
    signOutBtn.classList.remove('hidden');
    loadCoupons();
  }

  function bindEvents() {
    document.getElementById('admin-login-form').addEventListener('submit', async function (e) {
      e.preventDefault();
      var btn = document.getElementById('btn-admin-login');
      btn.disabled = true;
      btn.textContent = 'Signing in...';
      loginError.classList.add('hidden');
      try {
        var res = await client.auth.signInWithPassword({
          email: document.getElementById('admin-email').value.trim(),
          password: document.getElementById('admin-password').value
        });
        if (res.error) {
          showLoginError(W.escapeHtml(res.error.message || 'Invalid login.'));
        } else {
          await loadSession();
        }
      } finally {
        btn.disabled = false;
        btn.textContent = 'Sign In to Coupon Admin';
      }
    });

    signOutBtn.addEventListener('click', async function () {
      await client.auth.signOut();
      await loadSession();
    });

    typeSelect.addEventListener('change', function () {
      if (typeSelect.value === 'percentage') {
        valueLabel.textContent = 'Discount (%)';
        valueInput.max = '100';
        valueInput.value = '15';
      } else {
        valueLabel.textContent = 'Discount ($)';
        valueInput.removeAttribute('max');
        valueInput.value = '5';
      }
    });

    document.querySelectorAll('.day-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        document.querySelectorAll('.day-chip').forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
        daysInput.value = chip.getAttribute('data-days');
      });
    });

    document.getElementById('create-form').addEventListener('submit', async function (e) {
      e.preventDefault();
      var btn = document.getElementById('btn-generate');
      btn.disabled = true;
      btn.textContent = 'Generating...';
      createAlert.classList.add('hidden');

      try {
        var res = await client.rpc('create_coupons_batch', {
          p_quantity: Number(document.getElementById('f-qty').value),
          p_campaign_name: document.getElementById('f-campaign').value,
          p_discount_type: typeSelect.value,
          p_discount_value: Number(valueInput.value),
          p_min_spend: Number(document.getElementById('f-min-spend').value || 0),
          p_valid_days: Number(daysInput.value),
          p_valid_location: document.getElementById('f-location').value,
          p_customer_label: document.getElementById('f-customer').value,
          p_notes: document.getElementById('f-notes').value
        });

        if (res.error) throw res.error;
        if (!res.data || !res.data.ok) {
          showCreateAlert((res.data && res.data.message) || 'Failed to generate coupons.', true);
          return;
        }

        var created = res.data.coupons || [];
        showCreateAlert('Successfully generated ' + created.length + ' unique QR coupon(s).', false);
        renderPrintCards(created, 'Newly Generated (' + created.length + ')');
        loadCoupons();
      } catch (err) {
        console.error(err);
        showCreateAlert('Error generating coupons. Please verify values and try again.', true);
      } finally {
        btn.disabled = false;
        btn.textContent = 'Generate Unique QR Coupon(s)';
      }
    });

    document.getElementById('btn-close-sheet').addEventListener('click', function () {
      printSheetCard.classList.add('hidden');
    });

    document.getElementById('btn-refresh-list').addEventListener('click', loadCoupons);
    filterStatus.addEventListener('change', loadCoupons);

    var searchTimer = null;
    filterSearch.addEventListener('input', function () {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(loadCoupons, 250);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    client = W.createClient();
    bindEvents();
    loadSession();
  });
})();
