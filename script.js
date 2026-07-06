(function () {
  'use strict';

  /* ------------------------------------------------------------------
     Mobile nav toggle
     ------------------------------------------------------------------ */
  var navToggle = document.getElementById('navToggle');
  var primaryNav = document.getElementById('primaryNav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close mobile nav when a link inside it is clicked
    primaryNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        primaryNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------
     Tabs (role="tablist") — works for any tablist on the page
     ------------------------------------------------------------------ */
  function initTabs(tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));

    function activate(tab) {
      tabs.forEach(function (t) {
        var selected = t === tab;
        t.setAttribute('aria-selected', String(selected));
        t.classList.toggle('active', selected);

        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !selected;
      });
      tab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activate(tab);
      });

      // Keyboard support: left/right arrows move between tabs
      tab.addEventListener('keydown', function (e) {
        var newIndex = null;
        if (e.key === 'ArrowRight') newIndex = (index + 1) % tabs.length;
        if (e.key === 'ArrowLeft') newIndex = (index - 1 + tabs.length) % tabs.length;
        if (newIndex !== null) {
          e.preventDefault();
          activate(tabs[newIndex]);
        }
      });
    });
  }

  document.querySelectorAll('[role="tablist"]').forEach(initTabs);

  // "View all" link inside the Overview card jumps to the Key Contacts tab
  document.querySelectorAll('[data-goto-tab]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var target = document.getElementById(link.getAttribute('data-goto-tab'));
      if (target) target.click();
      window.scrollTo({ top: document.querySelector('.tab-bar-wrapper').offsetTop - 8, behavior: 'smooth' });
    });
  });

  /* ------------------------------------------------------------------
     Accordions — Key Contacts (independent open/close per item)
     ------------------------------------------------------------------ */
  document.querySelectorAll('.accordion-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var item = trigger.closest('.accordion-item');
      var isOpen = item.classList.contains('open');

      item.classList.toggle('open', !isOpen);
      trigger.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* ------------------------------------------------------------------
     "Show more" pill groups (Technology Stack)
     ------------------------------------------------------------------ */
  document.querySelectorAll('.show-more-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var group = btn.previousElementSibling; // .pill-row
      var expanded = group.classList.toggle('expanded');
      var hiddenCount = group.querySelectorAll('.hidden-extra').length;
      btn.textContent = expanded ? 'Show less' : 'Show ' + hiddenCount + ' more';
    });
  });

  /* ------------------------------------------------------------------
     Sticky tab-bar shadow once the page has scrolled past the header
     ------------------------------------------------------------------ */
  var tabBarWrapper = document.getElementById('tabBarWrapper');
  if (tabBarWrapper) {
    var header = document.getElementById('siteHeader');
    window.addEventListener('scroll', function () {
      var stuck = tabBarWrapper.getBoundingClientRect().top <= header.offsetHeight;
      tabBarWrapper.classList.toggle('is-stuck', stuck);
    }, { passive: true });
  }
})();
