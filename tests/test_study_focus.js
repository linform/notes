const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const SCRIPT = fs.readFileSync(
  path.join(__dirname, '..', 'docs', 'javascripts', 'study-focus.js'),
  'utf8'
);

class FakeClassList {
  constructor(el) {
    this.el = el;
    this.set = new Set();
  }
  add(...names) { names.forEach((n) => n && this.set.add(n)); this.sync(); }
  remove(...names) { names.forEach((n) => this.set.delete(n)); this.sync(); }
  toggle(name, force) {
    const on = force === undefined ? !this.set.has(name) : Boolean(force);
    if (on) this.set.add(name); else this.set.delete(name);
    this.sync();
    return on;
  }
  contains(name) { return this.set.has(name); }
  sync() { this.el._className = Array.from(this.set).join(' '); }
}

class FakeElement {
  constructor(tag) {
    this.tagName = tag.toUpperCase();
    this.children = [];
    this.parentNode = null;
    this.attrs = {};
    this.dataset = {};
    this.style = {};
    this.listeners = {};
    this.hidden = false;
    this.disabled = false;
    this.checked = false;
    this.textContent = '';
    this.classList = new FakeClassList(this);
    this._className = '';
  }
  set className(val) {
    this.classList.set = new Set(String(val).split(/\s+/).filter(Boolean));
    this._className = Array.from(this.classList.set).join(' ');
  }
  get className() { return this._className; }
  set innerHTML(html) {
    this._innerHTML = html;
    this.children = [];
    // Minimal HTML parser for the static markup created by study-focus.js
    const tokenRe = /<(\/)?([a-z0-9-]+)([^>]*)>|([^<]+)/gi;
    const stack = [this];
    let m;
    while ((m = tokenRe.exec(html)) !== null) {
      if (m[4]) {
        stack[stack.length - 1].textContent += m[4];
      } else if (m[1]) {
        if (stack.length > 1) stack.pop();
      } else {
        const el = new FakeElement(m[2]);
        const attrStr = m[3] || '';
        const attrRe = /([a-z0-9-]+)="([^"]*)"/gi;
        let a;
        while ((a = attrRe.exec(attrStr)) !== null) {
          el.setAttribute(a[1], a[2]);
        }
        stack[stack.length - 1].appendChild(el);
        if (!/\/\s*$/.test(attrStr) && !['input', 'br', 'hr'].includes(m[2].toLowerCase())) {
          stack.push(el);
        }
      }
    }
  }
  get innerHTML() { return this._innerHTML || ''; }
  setAttribute(k, v) {
    this.attrs[k] = String(v);
    if (k === 'class') this.className = v;
    if (k === 'disabled') this.disabled = true;
    if (k.startsWith('data-')) {
      const camel = k.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      this.dataset[camel] = String(v);
    }
  }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  hasAttribute(k) { return k in this.attrs; }
  removeAttribute(k) {
    delete this.attrs[k];
    if (k === 'disabled') this.disabled = false;
  }
  appendChild(child) {
    child.parentNode = this;
    this.children.push(child);
    return child;
  }
  prepend(child) {
    child.parentNode = this;
    this.children.unshift(child);
  }
  insertBefore(child, ref) {
    child.parentNode = this;
    const idx = this.children.indexOf(ref);
    if (idx === -1) this.children.push(child);
    else this.children.splice(idx, 0, child);
  }
  get nextSibling() {
    if (!this.parentNode) return null;
    const idx = this.parentNode.children.indexOf(this);
    return idx >= 0 && idx + 1 < this.parentNode.children.length ? this.parentNode.children[idx + 1] : null;
  }
  remove() {
    if (!this.parentNode) return;
    const idx = this.parentNode.children.indexOf(this);
    if (idx >= 0) this.parentNode.children.splice(idx, 1);
    this.parentNode = null;
  }
  addEventListener(type, fn) {
    (this.listeners[type] = this.listeners[type] || []).push(fn);
  }
  dispatch(type) {
    (this.listeners[type] || []).forEach((fn) => fn({ target: this }));
  }
  matches(sel) {
    if (sel.startsWith('.')) return this.classList.contains(sel.slice(1));
    if (sel === 'mark') return this.tagName === 'MARK';
    if (sel === 'h1') return this.tagName === 'H1';
    if (sel === 'li.task-list-item') return this.tagName === 'LI' && this.classList.contains('task-list-item');
    if (sel === 'input[type="checkbox"]') return this.tagName === 'INPUT' && this.attrs.type === 'checkbox';
    if (sel === '[data-exam-id]') return 'data-exam-id' in this.attrs;
    if (sel === 'a[href*="#exam-map"]') return this.tagName === 'A' && (this.attrs.href || '').includes('#exam-map');
    if (sel === '.admonition.abstract') return this.classList.contains('admonition') && this.classList.contains('abstract');
    return false;
  }
  querySelectorAll(sel) {
    const out = [];
    const walk = (node) => {
      for (const child of node.children) {
        if (child.matches(sel)) out.push(child);
        walk(child);
      }
    };
    walk(this);
    return out;
  }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
}

function makeSandbox(storageSeed = {}, confirmResult = true) {
  const store = new Map(Object.entries(storageSeed));
  const body = new FakeElement('body');
  const root = new FakeElement('document');
  root.appendChild(body);
  let onInstant = null;

  const sandbox = {
    window: {
      localStorage: {
        getItem: (k) => (store.has(k) ? store.get(k) : null),
        setItem: (k, v) => store.set(k, String(v)),
      },
      confirm: () => confirmResult,
    },
    document: {
      body,
      readyState: 'complete',
      createElement: (tag) => new FakeElement(tag),
      querySelector: (sel) => root.querySelector(sel),
      querySelectorAll: (sel) => root.querySelectorAll(sel),
      addEventListener: () => {},
    },
    document$: {
      subscribe: (fn) => {
        onInstant = fn;
        fn();
      },
    },
  };
  return { sandbox, store, body, emitInstant: () => onInstant && onInstant() };
}

test('highlight toolbar counts non-search marks, toggles clean mode, and persists across instant nav', () => {
  const { sandbox, store, body, emitInstant } = makeSandbox();
  const content = new FakeElement('div');
  content.className = 'md-content__inner';
  const h1 = new FakeElement('h1');
  const link = new FakeElement('a');
  link.setAttribute('href', '../review/#exam-map');
  const m1 = new FakeElement('mark');
  const m2 = new FakeElement('mark');
  const searchMark = new FakeElement('mark');
  searchMark.setAttribute('data-md-highlight', '');
  content.appendChild(h1);
  content.appendChild(link);
  content.appendChild(m1);
  content.appendChild(m2);
  content.appendChild(searchMark);
  body.appendChild(content);

  vm.runInNewContext(SCRIPT, sandbox);

  const info = content.querySelector('.notes-focus-toolbar__info');
  assert.equal(info.textContent, '本页已标 2 处荧光重点');
  const mapJump = content.querySelector('.notes-focus-toolbar__link');
  assert.equal(mapJump.getAttribute('href'), '../review/#exam-map');

  const toggle = content.querySelector('.notes-mark-toggle');
  assert.equal(body.classList.contains('notes-hide-marks'), false);
  toggle.dispatch('click');
  assert.equal(body.classList.contains('notes-hide-marks'), true);
  assert.equal(store.get('notes-study-hide-marks'), '1');

  // Simulate instant navigation to a new chapter page.
  content.children = [new FakeElement('h1'), new FakeElement('mark')];
  emitInstant();
  assert.equal(body.classList.contains('notes-hide-marks'), true);
  assert.equal(content.querySelector('.notes-focus-toolbar__info').textContent, '本页已标 1 处荧光重点');
});

test('exam checklist enables checkboxes, persists progress, filters todo/calc, handles empty state and corrupt storage', () => {
  const { sandbox, store, body } = makeSandbox({ 'notes-checklist:solid-state-2026': 'not-json' }, true);
  const checklist = new FakeElement('div');
  checklist.className = 'notes-exam-checklist';
  checklist.setAttribute('data-checklist-id', 'solid-state-2026');

  const part1 = new FakeElement('div');
  part1.className = 'notes-exam-part';
  const group1 = new FakeElement('div');
  group1.className = 'notes-exam-group';

  const makeItem = (id, isCalc) => {
    const li = new FakeElement('li');
    li.className = 'task-list-item';
    const inp = new FakeElement('input');
    inp.setAttribute('type', 'checkbox');
    inp.setAttribute('disabled', '');
    const marker = new FakeElement('span');
    marker.setAttribute('data-exam-id', id);
    li.appendChild(inp);
    li.appendChild(marker);
    if (isCalc) {
      const badge = new FakeElement('span');
      badge.className = 'notes-badge notes-badge--calc';
      li.appendChild(badge);
    }
    return { li, inp };
  };

  const item1 = makeItem('ch1-01', false);
  const item2 = makeItem('ch1-02', true);
  group1.appendChild(item1.li);
  group1.appendChild(item2.li);
  part1.appendChild(group1);
  checklist.appendChild(part1);
  body.appendChild(checklist);

  vm.runInNewContext(SCRIPT, sandbox);

  assert.equal(item1.inp.disabled, false);
  assert.equal(checklist.querySelector('.notes-exam-progress__summary').textContent, '复习进度：已掌握 0 / 2 项（0%）');

  // Check item1 and persist
  item1.inp.checked = true;
  item1.inp.dispatch('change');
  assert.equal(checklist.querySelector('.notes-exam-progress__summary').textContent, '复习进度：已掌握 1 / 2 项（50%）');
  assert.deepEqual(JSON.parse(store.get('notes-checklist:solid-state-2026')), { 'ch1-01': true });

  // Filter: calc
  const filterBtns = checklist.querySelectorAll('.notes-exam-filter__btn');
  const calcBtn = filterBtns.find((b) => b.dataset.filter === 'calc');
  const todoBtn = filterBtns.find((b) => b.dataset.filter === 'todo');
  calcBtn.dispatch('click');
  assert.equal(item1.li.hidden, true);
  assert.equal(item2.li.hidden, false);

  // Check item2 too, then filter: todo -> empty state appears & group/part hide
  item2.inp.checked = true;
  item2.inp.dispatch('change');
  todoBtn.dispatch('click');
  assert.equal(group1.hidden, true);
  assert.equal(part1.hidden, true);
  assert.equal(checklist.querySelector('.notes-exam-empty').hidden, false);

  // Reset clears storage and restores items
  checklist.querySelector('.notes-exam-reset').dispatch('click');
  assert.equal(checklist.querySelector('.notes-exam-progress__summary').textContent, '复习进度：已掌握 0 / 2 项（0%）');
  assert.equal(group1.hidden, false);
  assert.equal(checklist.querySelector('.notes-exam-empty').hidden, true);
});
