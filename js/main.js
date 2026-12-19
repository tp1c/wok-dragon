/**
 * Wok Dragon - Modern Interactive JavaScript
 * Responsive Navigation, Menu Filtering, Live Hours Status & Location Switcher
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initMenuFilter();
  initLocationSwitcher();
  initLiveHours();
  initContactForm();
  initScrollEffects();
  initOrderModal();
  initAnalyticsTracking();
});

/* ==========================================================================
   Navigation & Mobile Drawer
   ========================================================================== */
function initNavigation() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const overlay = document.querySelector('.mobile-drawer-overlay');
  const closeBtn = document.querySelector('.mobile-drawer-close');
  const navLinks = document.querySelectorAll('.mobile-nav-links a');
  const drawerOrderBtn = drawer ? drawer.querySelector('.trigger-order-modal') : null;

  if (!toggleBtn || !drawer || !overlay) return;

  function openDrawer() {
    toggleBtn.classList.add('is-active');
    toggleBtn.setAttribute('aria-expanded', 'true');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer(restoreFocus = false) {
    toggleBtn.classList.remove('is-active');
    toggleBtn.setAttribute('aria-expanded', 'false');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    if (restoreFocus) toggleBtn.focus();
  }

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('is-open');
    if (isOpen) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => closeDrawer(true));
  }

  overlay.addEventListener('click', () => closeDrawer());

  navLinks.forEach(link => {
    link.addEventListener('click', () => closeDrawer());
  });

  if (drawerOrderBtn) {
    drawerOrderBtn.addEventListener('click', () => closeDrawer());
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeDrawer(true);
    }
  });
}

/* ==========================================================================
   Interactive Menu Category Filter
   ========================================================================== */
function initMenuFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const dishCards = document.querySelectorAll('.dish-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Active state on buttons
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filterValue = btn.getAttribute('data-filter');

      dishCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category') || '';
        const categories = cardCategory.trim().split(/\s+/);
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          card.style.transform = 'scale(0.96)';
          setTimeout(() => {
            card.style.transition = 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 30);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   Location Tab Switcher
   ========================================================================== */
let currentActiveLocation = 'lenox';
let updateLiveHoursFunction = null;

const SHARED_HOLIDAY_OVERRIDES = {
  '2026-12-25': { closed: true, label: 'Christmas Day' },
  '2026-12-31': { openMin: 630, closeMin: 1080, openLabel: '10:30 AM', closeLabel: '6:00 PM', label: "New Year's Eve" },
  '2027-01-01': { openMin: 630, closeMin: 1080, openLabel: '10:30 AM', closeLabel: '6:00 PM', label: "New Year's Day" }
};

const locationData = {
  lenox: {
    name: 'Lenox Square Mall (Food Court)',
    address: '3393 Peachtree Rd, Atlanta, GA 30326, USA',
    shortAddress: '3393 Peachtree Rd, Atlanta, GA 30326',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Wokdragon%2C+3393+Peachtree+Rd+NE%2C+Atlanta%2C+GA+30326',
    mapSearchUrl: 'https://www.google.com/maps/search/?api=1&query=Wokdragon%2C+3393+Peachtree+Rd+NE%2C+Atlanta%2C+GA+30326',
    mapEmbedUrl: 'https://maps.google.com/maps?q=Wokdragon%2C%203393%20Peachtree%20Rd%20NE%2C%20Atlanta%2C%20GA%2030326&t=&z=16&ie=UTF8&iwloc=B&output=embed',
    mapTitle: 'Wokdragon Lenox Square Mall Google Map',
    hoursMonSat: '10:30 am &ndash; 08:00 pm',
    hoursSun: '11:30 am &ndash; 07:00 pm',
    holidayHeading: 'Holiday Hours (Lenox Square):',
    holidayHours: [
      { date: 'Mon–Wed, Dec 21–23', time: '09:30 am &ndash; 09:00 pm' },
      { date: 'Christmas Eve (Dec 24)', time: '09:30 am &ndash; 06:00 pm' },
      { date: 'Christmas Day (Dec 25)', time: 'Closed', closed: true },
      { date: "New Year's Eve (Dec 31)", time: '10:30 am &ndash; 06:00 pm' },
      { date: "New Year's Day (Jan 1)", time: '10:30 am &ndash; 06:00 pm' }
    ],
    holidayOverrides: {
      ...SHARED_HOLIDAY_OVERRIDES,
      '2026-12-21': { openMin: 570, closeMin: 1260, openLabel: '9:30 AM', closeLabel: '9:00 PM', label: 'Holiday Extended Hours' },
      '2026-12-22': { openMin: 570, closeMin: 1260, openLabel: '9:30 AM', closeLabel: '9:00 PM', label: 'Holiday Extended Hours' },
      '2026-12-23': { openMin: 570, closeMin: 1260, openLabel: '9:30 AM', closeLabel: '9:00 PM', label: 'Holiday Extended Hours' },
      '2026-12-24': { openMin: 570, closeMin: 1080, openLabel: '9:30 AM', closeLabel: '6:00 PM', label: 'Christmas Eve' }
    },
    features: ['Food Court Seating', 'Lenox MARTA Station Adjacent', 'Fast Pickup Available'],
    platforms: [
      {
        name: 'DoorDash',
        url: 'https://www.doordash.com/store/wokdragon-atlanta-1108545/1638594/',
        btnClass: 'btn-doordash',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M23.071 8.41a6.09 6.09 0 0 0-5.397-3.328H1.615A1.614 1.614 0 0 0 .2 7.424a1.614 1.614 0 0 0 1.415 1.728h16.059a2.868 2.868 0 0 1 2.868 2.868 2.868 2.868 0 0 1-2.868 2.868H9.68a1.614 1.614 0 0 0-1.415 1.728 1.614 1.614 0 0 0 1.415 1.728h7.994a6.09 6.09 0 0 0 5.397-3.328 6.09 6.09 0 0 0 0-6.606z"/></svg>'
      },
      {
        name: 'Uber Eats',
        url: 'https://www.ubereats.com/store/wokdragon-lenox/JG9YA1eBW3e7_UIakWSRRg',
        btnClass: 'btn-ubereats',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/></svg>'
      }
    ]
  },
  chamblee: {
    name: 'Chamblee Location (Walmart Shopping Center)',
    address: '1891 Chamblee Tucker Rd Ste 4-2, Chamblee, GA 30341',
    shortAddress: '1891 Chamblee Tucker Rd Ste 4-2, Chamblee, GA 30341',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Wokdragon%2C+1891+Chamblee+Tucker+Rd+Ste+4-2%2C+Chamblee%2C+GA+30341',
    mapSearchUrl: 'https://www.google.com/maps/search/?api=1&query=Wokdragon%2C+1891+Chamblee+Tucker+Rd+Ste+4-2%2C+Chamblee%2C+GA+30341',
    mapEmbedUrl: 'https://maps.google.com/maps?q=Wokdragon%2C%201891%20Chamblee%20Tucker%20Rd%20Ste%204-2%2C%20Chamblee%2C%20GA%2030341&t=&z=16&ie=UTF8&iwloc=B&output=embed',
    mapTitle: 'Wokdragon Chamblee Google Map',
    hoursMonSat: '10:30 am &ndash; 08:45 pm',
    hoursSun: '11:30 am &ndash; 07:45 pm',
    holidayHeading: 'Holiday Hours (Chamblee):',
    holidayHours: [
      { date: 'Christmas Eve (Dec 24)', time: '10:30 am &ndash; 06:00 pm' },
      { date: 'Christmas Day (Dec 25)', time: 'Closed', closed: true },
      { date: "New Year's Eve (Dec 31)", time: '10:30 am &ndash; 06:00 pm' },
      { date: "New Year's Day (Jan 1)", time: '10:30 am &ndash; 06:00 pm' }
    ],
    holidayOverrides: {
      ...SHARED_HOLIDAY_OVERRIDES,
      '2026-12-24': { openMin: 630, closeMin: 1080, openLabel: '10:30 AM', closeLabel: '6:00 PM', label: 'Christmas Eve' }
    },
    features: ['Free Spacious Parking', 'Walmart Shopping Center', 'Convenient Curbside & Pickup'],
    platforms: [
      {
        name: 'DoorDash',
        url: 'https://www.doordash.com/store/wokdragon-chamblee-31642151/48371165/',
        btnClass: 'btn-doordash',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M23.071 8.41a6.09 6.09 0 0 0-5.397-3.328H1.615A1.614 1.614 0 0 0 .2 7.424a1.614 1.614 0 0 0 1.415 1.728h16.059a2.868 2.868 0 0 1 2.868 2.868 2.868 2.868 0 0 1-2.868 2.868H9.68a1.614 1.614 0 0 0-1.415 1.728 1.614 1.614 0 0 0 1.415 1.728h7.994a6.09 6.09 0 0 0 5.397-3.328 6.09 6.09 0 0 0 0-6.606z"/></svg>'
      },
      {
        name: 'Uber Eats',
        url: 'https://www.ubereats.com/store/wok-dragon-chamblee-1891-chamblee-tucker-road/efYsOINGVsCq7TD7JLxNog',
        btnClass: 'btn-ubereats',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/></svg>'
      },
      {
        name: 'Grubhub',
        url: 'https://www.grubhub.com/restaurant/wokdragon-1891-chamblee-tucker-rd-ste-4-2-chamblee/12688616',
        btnClass: 'btn-grubhub',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6h-2c0-2.76-2.24-5-5-5S7 3.24 7 6H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-7-3c1.66 0 3 1.34 3 3H9c0-1.66 1.34-3 3-3zm7 17H5V8h14v12zm-7-8c-1.66 0-3-1.34-3-3H7c0 2.76 2.24 5 5 5s5-2.24 5-5h-2c0 1.66-1.34 3-3 3z"/></svg>'
      }
    ]
  }
};

function initLocationSwitcher() {
  const tabs = document.querySelectorAll('.loc-tab-btn');
  const locTitle = document.getElementById('loc-title');
  const locAddress = document.getElementById('loc-address');
  const locDirections = document.getElementById('loc-directions');
  const locFeatures = document.getElementById('loc-features');
  const locHoursMonSat = document.getElementById('loc-hours-monsat');
  const locHoursSun = document.getElementById('loc-hours-sun');
  const locHolidayHours = document.getElementById('loc-holiday-hours');
  const locDeliveryBtns = document.getElementById('loc-delivery-buttons');
  const locMapIframe = document.getElementById('loc-map-iframe');
  const locMapOpen = document.getElementById('loc-map-open');
  const locCopyBtn = document.getElementById('loc-copy-address');
  const locCopyLabel = locCopyBtn ? locCopyBtn.querySelector('span') : null;
  let copyResetTimer = null;

  function renderDeliveryButtons(platforms) {
    if (!locDeliveryBtns || !platforms) return;
    locDeliveryBtns.innerHTML = platforms.map(p => `
      <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="btn ${p.btnClass} btn-sm">
        ${p.icon}
        <span>${p.name}</span>
      </a>
    `).join('');
  }

  // Initial render with default active store (lenox)
  renderDeliveryButtons(locationData.lenox.platforms);

  if (locCopyBtn) {
    locCopyBtn.addEventListener('click', async () => {
      const data = locationData[currentActiveLocation];
      const textToCopy = data ? data.shortAddress : '';
      if (!textToCopy) return;

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(textToCopy);
        } else {
          const temp = document.createElement('textarea');
          temp.value = textToCopy;
          temp.setAttribute('readonly', '');
          temp.style.position = 'absolute';
          temp.style.left = '-9999px';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        if (locCopyLabel) locCopyLabel.textContent = 'Address Copied!';
        clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(() => {
          if (locCopyLabel) locCopyLabel.textContent = 'Copy Address';
        }, 2200);
      } catch (err) {
        console.warn('Copy address failed:', err);
      }
    });
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const locKey = tab.getAttribute('data-loc');
      const data = locationData[locKey];

      if (!data) return;

      currentActiveLocation = locKey;
      if (locTitle) locTitle.textContent = data.name;
      if (locAddress) locAddress.textContent = data.address;
      if (locDirections) locDirections.href = data.directionsUrl;
      if (locMapIframe) {
        locMapIframe.src = data.mapEmbedUrl;
        locMapIframe.title = data.mapTitle;
      }
      if (locMapOpen) locMapOpen.href = data.mapSearchUrl;
      if (locCopyLabel) locCopyLabel.textContent = 'Copy Address';
      if (locHoursMonSat) locHoursMonSat.innerHTML = `Mon - Sat: ${data.hoursMonSat}`;
      if (locHoursSun) locHoursSun.innerHTML = `Sunday: ${data.hoursSun}`;
      if (locHolidayHours && data.holidayHours) {
        locHolidayHours.innerHTML = `
          <strong>${data.holidayHeading}</strong>
          <ul class="loc-holiday-list">
            ${data.holidayHours.map(item => `
              <li>
                <span class="holiday-date">${item.date}</span>
                <span class="holiday-time${item.closed ? ' is-closed' : ''}">${item.time}</span>
              </li>
            `).join('')}
          </ul>
        `;
      }

      if (locFeatures) {
        locFeatures.innerHTML = data.features.map(f => `
          <div class="loc-detail-row">
            <span class="icon">✓</span>
            <span>${f}</span>
          </div>
        `).join('');
      }

      renderDeliveryButtons(data.platforms);
      if (typeof updateLiveHoursFunction === 'function') {
        updateLiveHoursFunction();
      }
      trackEvent('location_tab_switch', {
        store_selected: data.name
      });
    });
  });
}

/* ==========================================================================
   Live Business Hours Status (Atlanta Eastern Time)
   ========================================================================== */
function getScheduleForDate(locKey, dateKey, dayOfWeek) {
  const loc = locationData[locKey];
  const override = loc && loc.holidayOverrides ? loc.holidayOverrides[dateKey] : null;
  if (override) {
    return override;
  }
  const isChamblee = locKey === 'chamblee';
  if (dayOfWeek === 0) {
    return {
      openMin: 690,
      closeMin: isChamblee ? 1185 : 1140,
      openLabel: '11:30 AM',
      closeLabel: isChamblee ? '7:45 PM' : '7:00 PM'
    };
  }
  return {
    openMin: 630,
    closeMin: isChamblee ? 1245 : 1200,
    openLabel: '10:30 AM',
    closeLabel: isChamblee ? '8:45 PM' : '8:00 PM'
  };
}

function getNextOpenLabel(locKey, year, month, dayNum, currentMinutes, todaySchedule) {
  if (!todaySchedule.closed && currentMinutes < todaySchedule.openMin) {
    return `${todaySchedule.openLabel} today`;
  }
  const shortDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  for (let offset = 1; offset <= 7; offset++) {
    const dt = new Date(Date.UTC(year, month - 1, dayNum + offset));
    const y = dt.getUTCFullYear();
    const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
    const d = String(dt.getUTCDate()).padStart(2, '0');
    const dateKey = `${y}-${m}-${d}`;
    const dow = dt.getUTCDay();
    const sched = getScheduleForDate(locKey, dateKey, dow);
    if (!sched.closed) {
      return offset === 1 ? `${sched.openLabel} tomorrow` : `${sched.openLabel} ${shortDays[dow]}`;
    }
  }
  return 'soon';
}

function initLiveHours() {
  function updateStatus() {
    const statusPill = document.getElementById('live-status-pill');
    const statusText = document.getElementById('live-status-text');
    if (!statusPill || !statusText) return;

    try {
      // Get current Atlanta time reliably across all browser locales
      const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
      }).formatToParts(new Date());
      const partValues = Object.fromEntries(parts.map(p => [p.type, p.value]));
      const year = Number(partValues.year);
      const month = Number(partValues.month);
      const dayNum = Number(partValues.day);
      const dateKey = `${partValues.year}-${partValues.month}-${partValues.day}`;
      const day = weekdayMap[partValues.weekday] ?? new Date().getDay();
      const hour = Number(partValues.hour) % 24;
      const min = Number(partValues.minute);
      const currentMinutes = hour * 60 + min;

      const todaySchedule = getScheduleForDate(currentActiveLocation, dateKey, day);
      const isOpen = !todaySchedule.closed &&
        currentMinutes >= todaySchedule.openMin &&
        currentMinutes < todaySchedule.closeMin;

      if (isOpen) {
        statusPill.className = 'live-status-pill open';
        const holidayTag = todaySchedule.label ? ` (${todaySchedule.label})` : '';
        statusText.innerHTML = `<span class="status-indicator-dot"></span> Open Now${holidayTag} • Closes ${todaySchedule.closeLabel}`;
      } else {
        const nextOpen = getNextOpenLabel(currentActiveLocation, year, month, dayNum, currentMinutes, todaySchedule);
        const closedReason = todaySchedule.closed && todaySchedule.label ? ` (${todaySchedule.label})` : '';
        statusPill.className = 'live-status-pill closed';
        statusText.innerHTML = `<span class="status-indicator-dot"></span> Closed${closedReason} • Opens ${nextOpen}`;
      }
    } catch (e) {
      console.warn('Live hours computation error', e);
    }
  }

  updateLiveHoursFunction = updateStatus;
  updateStatus();
  setInterval(updateStatus, 60000); // Check every minute
}

/* ==========================================================================
   Contact Us Form
   ========================================================================== */
const GAS_ENDPOINT = "https://script.google.com/macros/s/AKfycbzySdDA4vNmMXiZ1NTTR_fdB2kb96B8rx2bjh9d2HYbiY2JE-2SJdrZpashsdKuO6qN/exec";

function initContactForm() {
  const form = document.getElementById('contact-form');
  const successNotice = document.getElementById('contact-success');
  const resetBtn = document.getElementById('contact-reset-btn');
  const subjectSelect = document.getElementById('contact-subject');
  const deliveryGroup = document.getElementById('delivery-details-group');
  const deliveryFields = [
    document.getElementById('contact-delivery-app'),
    document.getElementById('contact-order-date'),
    document.getElementById('contact-order-number')
  ].filter(Boolean);

  if (!form) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn ? submitBtn.textContent : 'Send Message';

  // Anti-bot: Record timestamp when contact form is initialized (or reset)
  let formInitTime = Date.now();

  function syncDeliveryFields() {
    const isDelivery = Boolean(subjectSelect && subjectSelect.value === 'delivery');
    if (deliveryGroup) {
      deliveryGroup.hidden = !isDelivery;
    }
    deliveryFields.forEach(field => {
      field.disabled = !isDelivery;
      field.required = isDelivery;
      if (!isDelivery) {
        field.value = '';
      }
    });
  }

  function showSuccessNotice() {
    form.style.display = 'none';
    if (successNotice) {
      successNotice.style.display = 'block';
    }
  }

  function resetContactForm() {
    form.reset();
    syncDeliveryFields();
    form.style.display = 'block';
    if (successNotice) {
      successNotice.style.display = 'none';
    }
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }
    formInitTime = Date.now();
  }

  syncDeliveryFields();
  if (subjectSelect) {
    subjectSelect.addEventListener('change', syncDeliveryFields);
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', resetContactForm);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Message...';
    }

    const formData = new FormData(form);
    const formObject = {};
    formData.forEach((value, key) => { formObject[key] = value; });

    // Anti-bot check: Honeypot field and Time Gate
    const honeypotVal = (formObject.website || '').trim();
    const elapsedSeconds = (Date.now() - formInitTime) / 1000;
    const isBot = honeypotVal !== '' || elapsedSeconds < 2.5;

    // Clean up honeypot field from payload
    delete formObject.website;

    if (isBot) {
      console.warn('Bot detected and silently dropped.');
      // Simulate realistic network delay for stealth
      await new Promise(resolve => setTimeout(resolve, 800));
      showSuccessNotice();
      return;
    }

    const topic = formObject.subject || 'other';
    // Only genuine user submissions trigger conversion tracking
    trackEvent('contact_form_submit', { form_id: 'contact-form', topic });

    // Format customized subject line and embed delivery details in message body
    const subjectText = subjectSelect && subjectSelect.selectedIndex >= 0
      ? subjectSelect.options[subjectSelect.selectedIndex].text
      : 'Inquiry';

    if (topic === 'delivery') {
      const deliveryApp = String(formObject.delivery_app || '').trim();
      const orderDate = String(formObject.order_date || '').trim();
      const orderNumber = String(formObject.order_number || '').trim();
      formObject._subject = `[Wokdragon Web] Delivery Problem (${deliveryApp || 'App N/A'}) from ${formObject.name || 'Customer'}`;
      formObject.message = [
        '[Delivery Details]',
        `Delivery App: ${deliveryApp}`,
        `Order Date: ${orderDate}`,
        `Order Number / Time: ${orderNumber}`,
        '',
        '[Message]',
        String(formObject.message || '').trim()
      ].join('\n');
    } else {
      delete formObject.delivery_app;
      delete formObject.order_date;
      delete formObject.order_number;
      formObject._subject = `[Wokdragon Web] ${subjectText} from ${formObject.name || 'Customer'}`;
    }

    try {
      await fetch(GAS_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: {
          'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify(formObject)
      });

      // Keep confirmation visible until user chooses to send another message
      showSuccessNotice();
    } catch (err) {
      console.error('Contact form submission error:', err);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
      alert('We were unable to send your message. Please email us directly at wokdragonsupport@gmail.com.');
    }
  });
}


/* ==========================================================================
   Scroll Effects & Active Link Highlighter
   ========================================================================== */
function initScrollEffects() {
  const header = document.querySelector('.header');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Header shadow & blur
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active nav link highlight
    let currentId = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   Order Online / Location Delivery Modal
   ========================================================================== */
function initOrderModal() {
  const modal = document.getElementById('order-modal');
  if (!modal) return;

  const closeBtn = modal.querySelector('.order-modal-close');
  const triggers = document.querySelectorAll('.trigger-order-modal');
  let lastFocusedElement = null;

  function getFocusableElements() {
    return Array.from(
      modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    );
  }

  function openModal(triggerEl) {
    lastFocusedElement = triggerEl || document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    // Force style flush so visibility: visible takes effect before focusing
    void modal.offsetWidth;
    if (closeBtn) {
      closeBtn.focus({ preventScroll: true });
      requestAnimationFrame(() => {
        if (modal.classList.contains('is-open') && !modal.contains(document.activeElement)) {
          closeBtn.focus({ preventScroll: true });
        }
      });
      setTimeout(() => {
        if (modal.classList.contains('is-open') && !modal.contains(document.activeElement)) {
          closeBtn.focus({ preventScroll: true });
        }
      }, 320);
    }
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function' && document.contains(lastFocusedElement)) {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
  }

  triggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(btn);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;

    if (e.key === 'Escape') {
      closeModal();
      return;
    }

    if (e.key === 'Tab') {
      const focusables = getFocusableElements();
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (!modal.contains(document.activeElement)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
        return;
      }

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

/* ==========================================================================
   Website Analytics & Custom Event Tracking (Google Analytics 4 / GA4)
   ========================================================================== */
function trackEvent(eventName, params = {}) {
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
    // Custom DOM event for optional local debugging
    window.dispatchEvent(new CustomEvent('wokdragon_analytics', { detail: { event: eventName, params } }));
    console.debug('[Analytics Event]', eventName, params);
  } catch (err) {
    console.warn('Analytics tracking error:', err);
  }
}

function initAnalyticsTracking() {
  document.addEventListener('click', (e) => {
    // 1. Track Menu Item Clicks (Which dish gets most clicks)
    const triggerBtn = e.target.closest('.trigger-order-modal');
    if (triggerBtn) {
      const dishCard = triggerBtn.closest('.dish-card');
      const dishName = triggerBtn.getAttribute('data-dish') || (dishCard ? dishCard.querySelector('.dish-title')?.textContent.trim() : null);
      const dishCategory = triggerBtn.getAttribute('data-category') || (dishCard ? dishCard.getAttribute('data-category') : null);

      if (dishName) {
        trackEvent('menu_item_click', {
          dish_name: dishName,
          category: dishCategory || 'General',
          click_source: dishCard ? 'menu_grid' : 'hero_card'
        });
      }
    }

    // 2. Track Delivery Platform Outbound Clicks
    const platformBtn = e.target.closest('.btn-doordash, .btn-ubereats, .btn-grubhub');
    if (platformBtn) {
      const storeCard = platformBtn.closest('.order-store-card');
      const storeName = storeCard ? storeCard.querySelector('h3, h4')?.textContent.trim() : (document.getElementById('loc-title')?.textContent.trim() || 'Active Store');
      const platformName = platformBtn.classList.contains('btn-doordash') ? 'DoorDash' : (platformBtn.classList.contains('btn-ubereats') ? 'Uber Eats' : 'Grubhub');

      trackEvent('delivery_platform_click', {
        store_location: storeName,
        platform_name: platformName,
        outbound_url: platformBtn.href
      });
    }

    // 3. Track Directions Clicks (Google Maps)
    const directionsBtn = e.target.closest('#loc-directions, #loc-map-open');
    if (directionsBtn) {
      const activeStore = document.getElementById('loc-title')?.textContent.trim() || 'Store Location';
      trackEvent('get_directions_click', {
        store_location: activeStore,
        maps_url: directionsBtn.href
      });
    }
  });
}
