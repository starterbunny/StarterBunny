/**
 * StarterBunny — Minimal Client Enhancements (Phase 02)
 * Vanilla JS only. Zero dependencies, zero continuous animation loops.
 */
(function () {
  'use strict';

  /**
   * SELECTED WORKS DATA
   * Add genuine completed projects below when ready to publish them.
   * Each entry renders as a lightweight external link card (Google Drive PDF/folder,
   * YouTube video, or live website URL).
   */
  var STARTERBUNNY_SELECTED_WORK = [];
  var SHOW_PORTFOLIO_PLACEHOLDER = true;

  var WHATSAPP_NUMBER = '8801618672383';
  var CONTACT_EMAIL = 'hello.starterbunny@gmail.com';
  var DESKTOP_BREAKPOINT = 960;

  function initMobileNav() {
    var toggle = document.querySelector('[data-nav-toggle]');
    var menu = document.getElementById('primary-navigation');
    var header = document.querySelector('.site-header');
    if (!toggle || !menu) return;

    // Create subtle backdrop scrim outside header stacking context for reliable click-outside close
    var backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.appendChild(backdrop);

    function syncAccessibilityState() {
      var isDesktop = window.innerWidth >= DESKTOP_BREAKPOINT;
      var isOpen = menu.classList.contains('is-open');
      if (isDesktop) {
        menu.removeAttribute('aria-hidden');
      } else {
        menu.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      }
    }

    function closeMenu(restoreFocus) {
      menu.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
      syncAccessibilityState();
      if (restoreFocus) toggle.focus();
    }

    function openMenu() {
      menu.classList.add('is-open');
      backdrop.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('nav-open');
      syncAccessibilityState();
    }

    toggle.addEventListener('click', function () {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        closeMenu(false);
      } else {
        openMenu();
      }
    });

    backdrop.addEventListener('click', function () {
      closeMenu(true);
    });

    menu.addEventListener('click', function (event) {
      var link = event.target && event.target.closest ? event.target.closest('a') : null;
      if (link) {
        closeMenu(false);
      }
    });

    document.addEventListener('click', function (event) {
      if (!menu.classList.contains('is-open')) return;
      var insideHeader = header && header.contains(event.target);
      if (!insideHeader) {
        closeMenu(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menu.classList.contains('is-open')) {
        closeMenu(true);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= DESKTOP_BREAKPOINT && menu.classList.contains('is-open')) {
        closeMenu(false);
      } else {
        syncAccessibilityState();
      }
    }, { passive: true });

    syncAccessibilityState();
  }

  function createWorkCard(item) {
    var card = document.createElement('article');
    card.className = 'work-card';

    var meta = document.createElement('div');
    meta.className = 'work-card-meta';

    var unitTag = document.createElement('span');
    unitTag.className = 'badge badge-subtle';
    unitTag.textContent = item.unit || 'Project';

    var formatTag = document.createElement('span');
    formatTag.className = 'work-format';
    formatTag.textContent = item.format || 'External Link';

    meta.appendChild(unitTag);
    meta.appendChild(formatTag);

    var title = document.createElement('h3');
    title.className = 'work-card-title';
    title.textContent = item.title || 'Selected Project';

    var summary = document.createElement('p');
    summary.className = 'work-card-summary';
    summary.textContent = item.summary || '';

    var link = document.createElement('a');
    link.className = 'text-link';
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'View Project (' + (item.format || 'External') + ')';

    card.appendChild(meta);
    card.appendChild(title);
    if (item.summary) card.appendChild(summary);
    card.appendChild(link);

    return card;
  }

  function initSelectedWork() {
    var section = document.getElementById('selected-work');
    var list = document.getElementById('selected-work-list');
    var placeholder = document.getElementById('selected-work-placeholder');
    if (!section || !list || !placeholder) return;

    if (STARTERBUNNY_SELECTED_WORK.length === 0) {
      list.hidden = true;
      if (!SHOW_PORTFOLIO_PLACEHOLDER) {
        section.hidden = true;
      } else {
        placeholder.hidden = false;
      }
      return;
    }

    placeholder.hidden = true;
    list.hidden = false;
    var fragment = document.createDocumentFragment();
    for (var i = 0; i < STARTERBUNNY_SELECTED_WORK.length; i += 1) {
      fragment.appendChild(createWorkCard(STARTERBUNNY_SELECTED_WORK[i]));
    }
    list.appendChild(fragment);
  }

  function initBlogFilter() {
    var filterBar = document.querySelector('[data-blog-filter]');
    var grid = document.getElementById('blog-article-grid');
    if (!filterBar || !grid) return;

    var buttons = filterBar.querySelectorAll('[data-filter-value]');
    var cards = grid.querySelectorAll('[data-category]');
    var countEl = document.getElementById('blog-filter-count');

    function applyFilter(value) {
      var visible = 0;
      for (var i = 0; i < cards.length; i += 1) {
        var cat = cards[i].getAttribute('data-category');
        var show = value === 'all' || cat === value;
        cards[i].hidden = !show;
        if (show) visible += 1;
      }
      for (var j = 0; j < buttons.length; j += 1) {
        var btnVal = buttons[j].getAttribute('data-filter-value');
        buttons[j].setAttribute('aria-pressed', btnVal === value ? 'true' : 'false');
      }
      if (countEl) {
        countEl.textContent = 'Showing ' + visible + ' of ' + cards.length + ' articles';
      }
    }

    filterBar.addEventListener('click', function (event) {
      var btn = event.target && event.target.closest ? event.target.closest('[data-filter-value]') : null;
      if (!btn) return;
      applyFilter(btn.getAttribute('data-filter-value'));
    });

    applyFilter('all');
  }

  function initContactBriefBuilder() {
    var form = document.getElementById('project-brief-form');
    if (!form) return;

    var nameInput = document.getElementById('brief-name');
    var companyInput = document.getElementById('brief-company');
    var contactInput = document.getElementById('brief-contact');
    var serviceSelect = document.getElementById('brief-service');
    var messageInput = document.getElementById('brief-message');
    var statusEl = document.getElementById('brief-status');
    var whatsappBtn = document.getElementById('brief-whatsapp-btn');
    var copyBtn = document.getElementById('brief-copy-btn');

    try {
      var params = new URLSearchParams(window.location.search);
      var preselect = params.get('inquiry');
      if (preselect && serviceSelect) {
        for (var i = 0; i < serviceSelect.options.length; i += 1) {
          if (serviceSelect.options[i].value.toLowerCase() === preselect.toLowerCase()) {
            serviceSelect.selectedIndex = i;
            break;
          }
        }
      }
    } catch (err) {
      // Ignore malformed query string
    }

    function setStatus(msg, isError) {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.className = 'brief-status' + (isError ? ' is-error' : ' is-success');
    }

    function buildPayload() {
      var name = nameInput ? nameInput.value.trim() : '';
      var company = companyInput ? companyInput.value.trim() : '';
      var contact = contactInput ? contactInput.value.trim() : '';
      var service = serviceSelect ? serviceSelect.value : 'General Inquiry';
      var message = messageInput ? messageInput.value.trim() : '';

      if (!name || !contact || !message) {
        setStatus('Please complete your name, email or phone, and brief project details.', true);
        if (!name && nameInput) nameInput.focus();
        else if (!contact && contactInput) contactInput.focus();
        else if (!message && messageInput) messageInput.focus();
        return null;
      }

      var lines = [
        'Project Inquiry for StarterBunny',
        '----------------------------------------',
        'Name: ' + name,
        'Company / Brand: ' + (company || 'Not specified'),
        'Reply Email / Phone: ' + contact,
        'Area of Interest: ' + service,
        '',
        'Project Details:',
        message
      ];

      return {
        subject: 'Project Inquiry: ' + service + ' — ' + name,
        body: lines.join('\n')
      };
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var payload = buildPayload();
      if (!payload) return;

      var mailtoUrl = 'mailto:' + CONTACT_EMAIL +
        '?subject=' + encodeURIComponent(payload.subject) +
        '&body=' + encodeURIComponent(payload.body);

      setStatus('Opening your email application with your pre-filled brief...', false);
      window.location.href = mailtoUrl;
    });

    if (whatsappBtn) {
      whatsappBtn.addEventListener('click', function () {
        var payload = buildPayload();
        if (!payload) return;

        var waUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(payload.body);
        setStatus('Opening WhatsApp with your project brief...', false);
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var payload = buildPayload();
        if (!payload) return;

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(payload.body).then(function () {
            setStatus('Project brief copied. Paste it into an email to ' + CONTACT_EMAIL + ' or WhatsApp.', false);
          }, function () {
            setStatus('Copy unavailable in this browser; use Email or WhatsApp buttons.', true);
          });
        } else {
          setStatus('Clipboard access is unavailable; please use Email or WhatsApp.', true);
        }
      });
    }
  }

  function initSubtleReveal() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    if (!('IntersectionObserver' in window)) return;

    var targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    var observer = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i += 1) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('is-visible');
          observer.unobserve(entries[i].target);
        }
      }
    }, {
      rootMargin: '0px 0px -6% 0px',
      threshold: 0.06
    });

    for (var j = 0; j < targets.length; j += 1) {
      var rect = targets[j].getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        targets[j].classList.add('reveal-ready');
        observer.observe(targets[j]);
      }
    }
  }

  initMobileNav();
  initSelectedWork();
  initBlogFilter();
  initContactBriefBuilder();
  initSubtleReveal();
})();
