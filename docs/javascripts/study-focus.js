/* Lightweight exam-review enhancements:
 * 1. Persistent exam checklist progress + filter controls (localStorage).
 * 2. Per-reader highlight visibility toggle ("冲刺模式" / "精读模式").
 * Works with Material for MkDocs instant navigation via document$.
 */
(() => {
  const HIDE_MARKS_KEY = 'notes-study-hide-marks';

  function storageGet(key, fallback) {
    try {
      const value = window.localStorage.getItem(key);
      return value === null ? fallback : value;
    } catch {
      return fallback;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage quota / privacy-mode failures.
    }
  }

  function parseSavedMap(raw) {
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  function applyMarkMode(hidden) {
    document.body.classList.toggle('notes-hide-marks', hidden);
    document.querySelectorAll('.notes-mark-toggle').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(!hidden));
      btn.classList.toggle('notes-mark-toggle--off', hidden);
      const label = btn.querySelector('.notes-mark-toggle__text');
      if (label) {
        label.textContent = hidden ? '精读模式（已隐藏高亮）' : '冲刺模式（高亮已开启）';
      }
    });
  }

  function setupHighlightToolbar() {
    const content = document.querySelector('.md-content__inner');
    if (!content) return;
    const marks = Array.from(content.querySelectorAll('mark')).filter(
      (el) => !el.hasAttribute('data-md-highlight')
    );
    const existing = content.querySelector('.notes-focus-toolbar');
    const hidden = storageGet(HIDE_MARKS_KEY, '0') === '1';
    if (marks.length === 0) {
      if (existing) existing.remove();
      applyMarkMode(hidden);
      return;
    }
    if (existing) {
      applyMarkMode(hidden);
      return;
    }

    const toolbar = document.createElement('div');
    toolbar.className = 'notes-focus-toolbar';
    toolbar.setAttribute('role', 'region');
    toolbar.setAttribute('aria-label', '重点高亮显示控制');

    const info = document.createElement('span');
    info.className = 'notes-focus-toolbar__info';
    info.textContent = `本页已标 ${marks.length} 处荧光重点`;

    const actions = document.createElement('div');
    actions.className = 'notes-focus-toolbar__actions';

    const examMapLink = content.querySelector('a[href*="#exam-map"]');
    if (examMapLink && examMapLink.getAttribute('href')) {
      const jumpLink = document.createElement('a');
      jumpLink.className = 'notes-focus-toolbar__link';
      jumpLink.setAttribute('href', examMapLink.getAttribute('href'));
      jumpLink.textContent = '期末考点地图 ↗';
      actions.appendChild(jumpLink);
    }

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'notes-mark-toggle';
    toggleBtn.innerHTML =
      '<span class="notes-mark-toggle__dot" aria-hidden="true"></span>' +
      '<span class="notes-mark-toggle__text"></span>';
    toggleBtn.addEventListener('click', () => {
      const nextHidden = !document.body.classList.contains('notes-hide-marks');
      storageSet(HIDE_MARKS_KEY, nextHidden ? '1' : '0');
      applyMarkMode(nextHidden);
    });
    actions.appendChild(toggleBtn);

    toolbar.appendChild(info);
    toolbar.appendChild(actions);

    const anchor =
      content.querySelector('.notes-chapter-jump') ||
      content.querySelector('.admonition.abstract') ||
      content.querySelector('h1');
    if (anchor && anchor.parentNode) {
      anchor.parentNode.insertBefore(toolbar, anchor.nextSibling);
    } else {
      content.prepend(toolbar);
    }

    applyMarkMode(hidden);
  }

  function setupExamChecklists() {
    document.querySelectorAll('.notes-exam-checklist').forEach((container) => {
      if (container.dataset.notesReady === '1') return;
      container.dataset.notesReady = '1';

      const listId = container.dataset.checklistId || 'default';
      const storageKey = `notes-checklist:${listId}`;
      const saved = parseSavedMap(storageGet(storageKey, '{}'));

      const items = Array.from(container.querySelectorAll('li.task-list-item'));
      if (items.length === 0) return;

      const entries = items.map((li, index) => {
        const input = li.querySelector('input[type="checkbox"]');
        if (!input) return null;
        const marker = li.querySelector('[data-exam-id]');
        const explicitId = marker ? marker.getAttribute('data-exam-id') : null;
        const key = explicitId || `item-${index + 1}`;
        const isCalc = Boolean(li.querySelector('.notes-badge--calc'));

        input.disabled = false;
        input.removeAttribute('disabled');
        input.checked = Boolean(saved[key]);
        input.setAttribute('aria-label', `标记第 ${index + 1} 项考点掌握状态`);
        li.classList.toggle('notes-exam-item--done', input.checked);
        return { li, input, key, isCalc };
      }).filter(Boolean);

      if (entries.length === 0) return;

      const bar = document.createElement('div');
      bar.className = 'notes-exam-progress';
      bar.innerHTML =
        '<div class="notes-exam-progress__top">' +
          '<span class="notes-exam-progress__summary" aria-live="polite"></span>' +
          '<div class="notes-exam-progress__controls">' +
            '<div class="notes-exam-filter" role="group" aria-label="考点筛选">' +
              '<button type="button" class="notes-exam-filter__btn is-active" data-filter="all">全部</button>' +
              '<button type="button" class="notes-exam-filter__btn" data-filter="todo">未掌握</button>' +
              '<button type="button" class="notes-exam-filter__btn" data-filter="calc">计算重点</button>' +
            '</div>' +
            '<button type="button" class="notes-exam-reset">重置进度</button>' +
          '</div>' +
        '</div>' +
        '<div class="notes-exam-progress__track" aria-hidden="true">' +
          '<div class="notes-exam-progress__fill"></div>' +
        '</div>';

      const emptyNote = document.createElement('p');
      emptyNote.className = 'notes-exam-empty';
      emptyNote.textContent = '当前筛选下暂无未掌握考点，可切回“全部”复盘。';
      emptyNote.hidden = true;

      const summaryEl = bar.querySelector('.notes-exam-progress__summary');
      const fillEl = bar.querySelector('.notes-exam-progress__fill');
      const filterBtns = Array.from(bar.querySelectorAll('.notes-exam-filter__btn'));
      const resetBtn = bar.querySelector('.notes-exam-reset');
      let activeFilter = 'all';

      function persist() {
        const next = {};
        entries.forEach(({ input, key }) => {
          if (input.checked) next[key] = true;
        });
        storageSet(storageKey, JSON.stringify(next));
      }

      function render() {
        const total = entries.length;
        const done = entries.filter(({ input }) => input.checked).length;
        const pct = total ? Math.round((done / total) * 100) : 0;
        summaryEl.textContent = `复习进度：已掌握 ${done} / ${total} 项（${pct}%）`;
        fillEl.style.width = `${pct}%`;

        let visibleCount = 0;
        entries.forEach(({ li, input, isCalc }) => {
          li.classList.toggle('notes-exam-item--done', input.checked);
          let visible = true;
          if (activeFilter === 'todo') visible = !input.checked;
          else if (activeFilter === 'calc') visible = isCalc;
          li.hidden = !visible;
          if (visible) visibleCount += 1;
        });

        container.querySelectorAll('.notes-exam-group').forEach((group) => {
          const groupItems = Array.from(group.querySelectorAll('li.task-list-item'));
          group.hidden = !groupItems.some((li) => !li.hidden);
        });

        container.querySelectorAll('.notes-exam-part').forEach((part) => {
          const partItems = Array.from(part.querySelectorAll('li.task-list-item'));
          part.hidden = !partItems.some((li) => !li.hidden);
        });

        emptyNote.hidden = visibleCount > 0;
      }

      entries.forEach(({ input }) => {
        input.addEventListener('change', () => {
          persist();
          render();
        });
      });

      filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          activeFilter = btn.dataset.filter || 'all';
          filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
          render();
        });
      });

      resetBtn.addEventListener('click', () => {
        if (!entries.some(({ input }) => input.checked)) return;
        if (typeof window.confirm === 'function' && !window.confirm('确定清空当前浏览器中保存的考纲复习勾选进度吗？')) {
          return;
        }
        entries.forEach(({ input }) => {
          input.checked = false;
        });
        persist();
        render();
      });

      container.prepend(emptyNote);
      container.prepend(bar);
      render();
    });
  }

  function initialize() {
    setupHighlightToolbar();
    setupExamChecklists();
  }

  if (typeof document$ !== 'undefined') {
    document$.subscribe(initialize);
  } else if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();
