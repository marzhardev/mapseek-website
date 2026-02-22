// Mapseek marketing site JS (no dependencies)
(function () {
  const qs = (s, el = document) => el.querySelector(s);
  const qsa = (s, el = document) => [...el.querySelectorAll(s)];

  // Mobile menu toggle
  const burger = qs('[data-burger]');
  const mobile = qs('[data-mobile]');
  if (burger && mobile) {
    burger.addEventListener('click', () => {
      const open = mobile.getAttribute('data-open') === 'true';
      mobile.setAttribute('data-open', String(!open));
      mobile.style.display = open ? 'none' : 'block';
      burger.setAttribute('aria-expanded', String(!open));
    });
    // default closed on load (for safety)
    mobile.setAttribute('data-open', 'false');
    mobile.style.display = 'none';
  }

  // Smooth anchor scrolling
  qsa('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id.length < 2) return;
      const target = qs(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Pricing toggle (monthly/annual)
  const switchEl = qs('[data-price-switch]');
  const priceNodes = qsa('[data-price-monthly]');
  const pillNodes = qsa('[data-price-pill]');
  const updatePrices = (annual) => {
    priceNodes.forEach(node => {
      const m = node.getAttribute('data-price-monthly');
      const y = node.getAttribute('data-price-annual');
      node.textContent = annual ? y : m;
    });
    pillNodes.forEach(node => {
      node.textContent = annual ? 'per month (billed annually)' : 'per month';
    });
  };

  if (switchEl && priceNodes.length) {
    const set = (on) => {
      switchEl.dataset.on = String(on);
      updatePrices(on);
    };
    set(false);
    switchEl.addEventListener('click', () => {
      const on = switchEl.dataset.on === 'true';
      set(!on);
    });
  }

  // Highlight active nav item based on current page
  const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  qsa('[data-nav]').forEach(a => {
    const href = (a.getAttribute('href') || '').toLowerCase();
    if (!href) return;
    if (href === path) a.classList.add('active');
  });
})();
