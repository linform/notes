/* Keep desktop sidebars expanded by default; reader toggles are per-page only. */
(() => {
  function setupToggle({
    sidebarSelector,
    navSelector,
    navId,
    sidebarClass,
    collapsedClass,
    buttonClass,
    collapseLabel,
    expandLabel,
  }) {
    const sidebar = document.querySelector(sidebarSelector);
    const nav = sidebar?.querySelector(navSelector);
    if (!nav?.querySelector('a[href]') || sidebar.querySelector(`.${buttonClass}`)) return;

    let collapsed = false;
    nav.id = navId;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = buttonClass;
    button.setAttribute('aria-controls', nav.id);
    sidebar.prepend(button);
    sidebar.classList.add(sidebarClass);

    function render() {
      sidebar.classList.toggle(collapsedClass, collapsed);
      button.textContent = collapsed ? expandLabel : collapseLabel;
      button.setAttribute('aria-expanded', String(!collapsed));
    }

    button.addEventListener('click', () => {
      collapsed = !collapsed;
      render();
    });
    render();
  }

  function initialize() {
    setupToggle({
      sidebarSelector: '.md-sidebar--primary:not([hidden])',
      navSelector: '.md-nav--primary',
      navId: 'notes-site-nav',
      sidebarClass: 'notes-nav',
      collapsedClass: 'notes-nav--collapsed',
      buttonClass: 'notes-nav-toggle',
      collapseLabel: '收起导航',
      expandLabel: '展开导航',
    });
    setupToggle({
      sidebarSelector: '.md-sidebar--secondary:not([hidden])',
      navSelector: '.md-nav--secondary',
      navId: 'notes-page-toc',
      sidebarClass: 'notes-toc',
      collapsedClass: 'notes-toc--collapsed',
      buttonClass: 'notes-toc-toggle',
      collapseLabel: '收起目录',
      expandLabel: '展开目录',
    });
  }

  // Material emits on initial load and when instant navigation is enabled.
  if (typeof document$ !== 'undefined') {
    document$.subscribe(initialize);
  } else if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();
