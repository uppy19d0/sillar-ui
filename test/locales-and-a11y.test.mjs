import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test, { afterEach } from 'node:test';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html lang="es"><body></body></html>', { pretendToBeVisual: true, url: 'https://sillar-ui.test/' });
for (const name of ['window', 'document', 'navigator', 'HTMLElement', 'Element', 'Node', 'Event', 'FocusEvent', 'KeyboardEvent', 'MouseEvent']) {
  Object.defineProperty(globalThis, name, { configurable: true, writable: true, value: name === 'window' ? dom.window : dom.window[name] });
}
globalThis.requestAnimationFrame = dom.window.requestAnimationFrame.bind(dom.window);
globalThis.cancelAnimationFrame = dom.window.cancelAnimationFrame.bind(dom.window);
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const { default: React, act } = await import('react');
const { createRoot } = await import('react-dom/client');
const ui = await import('../dist/index.js');
const locales = await import('../dist/locales.js');
const h = React.createElement;
const roots = [];
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const wait = (ms) => act(() => new Promise((resolve) => setTimeout(resolve, ms)));
async function render(element) {
  const host = document.body.appendChild(document.createElement('div'));
  const root = createRoot(host);
  roots.push(root);
  await act(async () => root.render(element));
  return host;
}
const click = (element) => act(async () => element.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, cancelable: true })));
const type = (input, value) => act(async () => {
  Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype, 'value').set.call(input, value);
  input.dispatchEvent(new dom.window.Event('input', { bubbles: true }));
});
afterEach(async () => {
  for (const root of roots.splice(0)) await act(async () => root.unmount());
  document.body.replaceChildren();
});

test('every language translates every sentence', () => {
  const keys = Object.keys(locales.en).sort();
  for (const name of ['es', 'pt', 'fr', 'it', 'zh', 'ja']) {
    assert.deepEqual(Object.keys(locales[name]).sort(), keys);
    for (const key of keys) {
      assert.equal(typeof locales[name][key], typeof locales.en[key], `${name}.${key}`);
      const text = typeof locales[name][key] === 'function' ? locales[name][key](2, 5) : locales[name][key];
      assert.ok(text.trim(), `${name}.${key} is empty`);
    }
  }
  assert.equal(locales.ja.characters(4, 20), '20文字中4文字');
  assert.equal(locales.es.optionsAvailable(1), '1 opción disponible');
  assert.equal(locales.es.optionsAvailable(3), '3 opciones disponibles');
});

test('LocaleProvider translates defaults, props win and nested providers inherit', async () => {
  const text = (host) => host.textContent;
  const tree = (extra) => h('div', null, h(ui.LoadingState), h(ui.ErrorState, { title: 'x', onRetry() {}, ...extra }), h(ui.Pagination, { pageCount: 3 }));
  assert.match(text(await render(tree())), /Loading.*Try again.*Previous/s);
  const es = await render(h(ui.LocaleProvider, { locale: 'es-DO', messages: locales.es }, tree()));
  assert.match(text(es), /Cargando.*Reintentar.*Anterior/s);
  assert.equal(es.querySelector('nav').getAttribute('aria-label'), 'Paginación');
  const own = await render(h(ui.LocaleProvider, { messages: locales.es }, h(ui.LocaleProvider, { messages: { loading: 'Un momento' } }, tree({ retryLabel: 'Otra vez' }))));
  assert.match(text(own), /Un momento.*Otra vez.*Anterior/s);
  const dates = await render(h(ui.LocaleProvider, { locale: 'es-DO', messages: locales.es }, h(ui.DatePicker, { defaultMonth: new Date(2026, 0, 1) })));
  assert.match(text(dates), /enero/);
});

test('updating a toast restarts its time', async () => {
  let api;
  const Grab = () => { api = ui.useToast(); return null; };
  await render(h(ui.ToastProvider, null, h(Grab), h(ui.ToastViewport)));
  await act(async () => { api.toast({ id: 'save', title: 'Saving', duration: 120 }); });
  await wait(80);
  await act(async () => { api.toast({ id: 'save', title: 'Saved', duration: 400 }); });
  await wait(120);
  assert.equal($('.slr-toast__title')?.textContent, 'Saved');
  await wait(400);
  assert.equal($('.slr-toast'), null);
});

test('a toast waits while it has keyboard focus', async () => {
  let api;
  const Grab = () => { api = ui.useToast(); return null; };
  await render(h('div', null, h('button', { id: 'out' }), h(ui.ToastProvider, null, h(Grab), h(ui.ToastViewport))));
  await act(async () => { api.toast({ title: 'Read me', duration: 100 }); });
  await act(async () => $('.slr-toast__close').focus());
  await wait(250);
  assert.ok($('.slr-toast'), 'it closed while focused');
  await act(async () => $('#out').focus());
  await wait(1200);
  assert.equal($('.slr-toast'), null);
});

test('ConfirmDialog stays open and busy until the action finishes', async () => {
  let finish;
  const run = [() => new Promise((_, reject) => { finish = reject; }), () => new Promise((resolve) => { finish = resolve; })];
  await render(h(ui.ConfirmDialog, { trigger: h(ui.Button, null, 'Delete'), title: 'Sure?', onConfirm: () => run.shift()() }));
  await click($('button'));
  const button = () => $$('[role=dialog] button').at(-1);
  await click(button());
  assert.equal(button().getAttribute('aria-busy'), 'true');
  await act(async () => finish(new Error('no')));
  assert.ok($('[role=dialog]'), 'it closed although the action failed');
  await click(button());
  await act(async () => finish());
  await wait(20);
  assert.equal($('[role=dialog]'), null);
});

test('TextField counts uncontrolled typing and describes the input', async () => {
  await render(h(ui.TextField, { label: 'Name', maxLength: 10, defaultValue: 'ab' }));
  const input = $('input');
  const counter = document.getElementById(input.getAttribute('aria-describedby'));
  assert.match(counter.textContent, /2\/10.*2 of 10 characters/);
  await type(input, 'abcde');
  assert.match(counter.textContent, /5\/10.*5 of 10 characters/);
});

test('Combobox finds accented words without typing the accent', async () => {
  await render(h(ui.Combobox, { 'aria-label': 'x', options: [{ value: '1', label: 'Teléfono' }, { value: '2', label: 'Correo' }] }));
  await act(async () => $('input').focus());
  await type($('input'), 'telefono');
  assert.deepEqual($$('[role=option]').map((option) => option.textContent), ['Teléfono']);
});

test('DatePicker keeps focus in its own calendar and always offers a day', async () => {
  const day = new Date(2026, 0, 15);
  await render(h('div', null, h('div', { id: 'a' }, h(ui.DatePicker, { defaultValue: day })), h('div', { id: 'b' }, h(ui.DatePicker, { defaultValue: day }))));
  const cell = $('#b [tabindex="0"][role=gridcell]');
  await act(async () => { cell.focus(); cell.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })); });
  await wait(40);
  assert.ok($('#b').contains(document.activeElement), 'focus jumped to the other calendar');
  const next = $$('#b .slr-date-picker__nav')[1];
  await click(next); await click(next); await click(next);
  assert.equal($$('#b [role=gridcell][tabindex="0"]').length, 1);
});

test('hidden controls are not part of the focus trap', async () => {
  await render(h(ui.Dialog, { defaultOpen: true }, h(ui.DialogContent, { 'aria-label': 'x' }, h('button', { id: 'one' }), h('button', { id: 'two' }), h('input', { type: 'hidden' }), h('div', { hidden: true }, h('button')))));
  await act(async () => { $('#two').focus(); $('#two').dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true })); });
  assert.equal(document.activeElement.id, 'one');
});

test('field edges reach 3:1 against every surface they sit on', async () => {
  const css = await readFile(new URL('../src/tokens.css', import.meta.url), 'utf8');
  const luminance = (hex) => hex.match(/\w\w/g).map((pair) => parseInt(pair, 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  for (const theme of css.split(':is(.dark')) {
    const token = (name) => theme.match(new RegExp(`--slr-color-${name}: #(\\w{6})`))[1];
    for (const surface of ['bg', 'surface', 'surface-raised', 'surface-sunken']) {
      const [a, b] = [luminance(token('field-border')), luminance(token(surface))].sort((x, y) => y - x);
      assert.ok((a + 0.05) / (b + 0.05) >= 3, `${surface}: ${((a + 0.05) / (b + 0.05)).toFixed(2)}`);
    }
  }
});

test('text field input fills its control and leaves the focus ring to it', async () => {
  const css = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8');
  const input = css.match(/^\.slr-text-field__input \{[^}]+\}/m)[0];
  assert.match(input, /flex: 1;/);
  assert.match(input, /outline: 0;/);
  assert.match(css, /\.slr-text-field:focus-within \.slr-text-field__control \{[^}]*outline: 2px solid var\(--slr-color-focus\)/);
});
