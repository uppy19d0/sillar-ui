import assert from 'node:assert/strict';
import test, { afterEach } from 'node:test';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html lang="en"><body></body></html>', { pretendToBeVisual: true, url: 'https://sillar-ui.test/' });
for (const name of ['window', 'document', 'navigator', 'HTMLElement', 'Element', 'Node', 'Event', 'FocusEvent', 'KeyboardEvent', 'MouseEvent']) {
  Object.defineProperty(globalThis, name, { configurable: true, writable: true, value: name === 'window' ? dom.window : dom.window[name] });
}
globalThis.requestAnimationFrame = dom.window.requestAnimationFrame.bind(dom.window);
globalThis.cancelAnimationFrame = dom.window.cancelAnimationFrame.bind(dom.window);
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const { default: React, act } = await import('react');
const { createRoot } = await import('react-dom/client');
const ui = await import('../dist/index.js');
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
const click = async (element) => { await act(async () => { element.focus(); element.click(); }); await wait(40); };
const key = async (name, options = {}) => {
  const event = new dom.window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true, ...options });
  await act(async () => document.activeElement.dispatchEvent(event));
  await wait(40);
  return event;
};
const pointer = (type, target, init = {}) => act(async () => target.dispatchEvent(new dom.window.MouseEvent(type, { bubbles: true, cancelable: true, ...init })));
const type = (input, value) => act(async () => {
  Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype, 'value').set.call(input, value);
  input.dispatchEvent(new dom.window.Event('input', { bubbles: true }));
});
afterEach(async () => {
  for (const root of roots.splice(0)) await act(async () => root.unmount());
  document.body.replaceChildren();
});

const select = h(ui.SelectRoot, null, h(ui.SelectTrigger, { id: 'trigger', 'aria-label': 'Role' }, h(ui.SelectValue)),
  h(ui.SelectContent, null, h(ui.SelectItem, { value: 'a' }, 'Admin'), h(ui.SelectItem, { value: 'b' }, 'Basic')));
const menu = h(ui.DropdownMenu, null, h(ui.DropdownMenuTrigger, { id: 'trigger' }, 'Menu'),
  h(ui.DropdownMenuContent, null, h(ui.DropdownMenuItem, null, 'One'), h(ui.DropdownMenuItem, null, 'Two')));
const popover = h(ui.Popover, null, h(ui.PopoverTrigger, { id: 'trigger' }, 'Filters'),
  h(ui.PopoverContent, null, h('input', { id: 'inside', 'aria-label': 'Name' })));

for (const [name, element, slot] of [['Select', select, 'select-content'], ['DropdownMenu', menu, 'dropdown-menu-content'], ['Popover', popover, 'popover-content']]) {
  test(`${name} holds focus inside a dialog and Escape closes only the ${name}`, async () => {
    await render(h(ui.Dialog, null, h(ui.DialogTrigger, { id: 'open' }, 'Open'), h(ui.DialogContent, { 'aria-label': 'Edit' }, h('button', null, 'First'), element)));
    await click($('#open'));
    await click($('#trigger'));
    assert.ok($(`[data-slot="${slot}"]`).contains(document.activeElement), 'focus must stay in the open layer');
    await pointer('pointerdown', $('[data-slot="dialog-overlay"]'));
    assert.equal($(`[data-slot="${slot}"]`), null);
    assert.ok($('[role="dialog"][aria-label="Edit"]'), 'the first press outside closes only the layer above');
    await click($('#trigger'));
    await key('Escape');
    assert.equal($(`[data-slot="${slot}"]`), null);
    assert.ok($('[role="dialog"][aria-label="Edit"]'));
    assert.equal(document.activeElement.id, 'trigger');
    await key('Escape');
    assert.equal($('[role="dialog"][aria-label="Edit"]'), null);
  });
}

test('a list opened inside a popover does not dismiss the popover', async () => {
  await render(h(ui.Popover, null, h(ui.PopoverTrigger, { id: 'pop' }, 'Filters'), h(ui.PopoverContent, null, select)));
  await click($('#pop'));
  await click($('#trigger'));
  await pointer('pointerdown', $$('[role="option"]')[1]);
  assert.ok($('[data-slot="popover-content"]'));
  await click($$('[role="option"]')[1]);
  assert.match($('#trigger').textContent, /Basic/);
});

test('Popover is named by its trigger and only takes focus when the user opens it', async () => {
  await render(popover);
  await click($('#trigger'));
  assert.equal(document.activeElement.id, 'inside');
  assert.equal($('[data-slot="popover-content"]').getAttribute('aria-labelledby'), 'trigger');
  await key('Tab');
  assert.equal(document.activeElement.id, 'trigger', 'Tab continues from the trigger');
  assert.equal($('[data-slot="popover-content"]'), null);
  document.activeElement.blur();
  await render(h(ui.Popover, { defaultOpen: true }, h(ui.PopoverTrigger, null, 'x'), h(ui.PopoverContent, null, h('button', null, 'y'))));
  await wait(40);
  assert.equal(document.activeElement, document.body);
});

test('Space chooses a select option unless a search is being typed', async () => {
  await render(select);
  await click($('#trigger'));
  assert.equal((await key(' ')).defaultPrevented, false);
  await key('b');
  assert.equal((await key(' ')).defaultPrevented, true);
});

test('notifications stay reachable while a dialog is open', async () => {
  function Notify() { const { toast } = ui.useToast(); return h('button', { id: 'notify', onClick: () => toast({ title: 'Saved' }) }, 'x'); }
  const host = await render(h(ui.ToastProvider, null, h('main', null, 'page'), h(ui.ToastViewport),
    h(ui.Dialog, { defaultOpen: true }, h(ui.DialogContent, { 'aria-label': 'Edit' }, h(Notify)))));
  await click($('#notify'));
  assert.equal(host.querySelector('main').getAttribute('aria-hidden'), 'true');
  assert.equal($('[data-slot="toast"]').closest('[aria-hidden="true"]'), null);
  await click($('.slr-toast__close'));
  assert.equal($('[data-slot="toast"]'), null);
});

test('controlled MoneyInput keeps what is typed and formats on blur', async () => {
  let clear;
  function Price() { const [value, setValue] = React.useState(null); clear = () => setValue(null); return h('div', null, h(ui.MoneyInput, { value, onValueChange: setValue }), h('output', null, String(value))); }
  await render(h(Price));
  const input = $('input');
  await act(async () => input.focus());
  for (const text of ['1', '12', '12.', '12.5']) { await type(input, text); assert.equal(input.value, text); }
  assert.equal($('output').textContent, '12.5');
  await act(async () => input.blur());
  assert.equal(input.value, '$12.50');
  await act(async () => input.focus());
  await type(input, '7');
  await act(async () => clear());
  assert.equal(input.value, '');
});

const cities = [{ value: 'nyc', label: 'New York' }, { value: 'lon', label: 'London' }];
test('controlled Combobox can be searched, cleared and set from outside', async () => {
  let set;
  function City() { const [value, setValue] = React.useState('nyc'); set = setValue; return h('div', null, h(ui.Combobox, { value, onValueChange: setValue, options: cities, name: 'city' }), h('output', null, value)); }
  await render(h(City));
  const input = $('[role="combobox"]');
  assert.equal(input.value, 'New York');
  await act(async () => input.focus());
  await type(input, 'Lon');
  assert.equal(input.value, 'Lon');
  await act(async () => input.blur());
  assert.equal(input.value, 'New York', 'text without a choice goes back to the selection');
  await act(async () => set('lon'));
  assert.equal(input.value, 'London');
  await type(input, '');
  assert.equal($('output').textContent, '');
  assert.equal($('input[type="hidden"]').value, '');
});

test('Combobox creates with the keyboard next to partial matches and ignores keys while composing', async () => {
  const created = [];
  await render(h(ui.Combobox, { options: [{ value: '1', label: 'Laptop' }], onCreateOption: (value) => created.push(value) }));
  const input = $('[role="combobox"]');
  await act(async () => input.focus());
  await type(input, 'Lap');
  await key('ArrowDown');
  assert.equal(input.getAttribute('aria-activedescendant'), $('.slr-combobox__create').id);
  await key('Enter', { isComposing: true });
  assert.deepEqual(created, []);
  await key('Enter');
  assert.deepEqual(created, ['Lap']);
});

test('Checkbox, Switch and disabled radios behave like native controls in a form', async () => {
  const host = await render(h('form', null,
    h(ui.Checkbox, { name: 'terms', value: 'yes', 'aria-label': 'a' }), h(ui.Switch, { name: 'alerts', defaultChecked: true, 'aria-label': 'b' }),
    h(ui.Switch, { name: 'off', defaultChecked: true, disabled: true, 'aria-label': 'c' }),
    h(ui.RadioGroup, { name: 'plan', defaultValue: 'x', disabled: true, 'aria-label': 'd' }, h(ui.RadioGroupItem, { value: 'x', 'aria-label': 'x' }))));
  const data = () => [...new dom.window.FormData(host.querySelector('form'))];
  assert.deepEqual(data(), [['alerts', 'on']]);
  await click($('[role="checkbox"]'));
  assert.deepEqual(data(), [['terms', 'yes'], ['alerts', 'on']]);
});

test('RadioGroup and Tabs always expose exactly one Tab stop', async () => {
  const radio = (props) => h(ui.RadioGroup, { 'aria-label': 'r', ...props }, ['a', 'b', 'c'].map((value) => h(ui.RadioGroupItem, { key: value, value, 'aria-label': value, disabled: value === 'a' })));
  const stops = (host) => [...host.querySelectorAll('[tabindex="0"][data-value]')].map((item) => item.dataset.value);
  assert.deepEqual(stops(await render(radio())), ['b']);
  assert.deepEqual(stops(await render(radio({ value: 'a' }))), ['b']);
  assert.deepEqual(stops(await render(radio({ value: 'c' }))), ['c']);
  assert.deepEqual(stops(await render(h(ui.Tabs, null, h(ui.TabsList, null, h(ui.TabsTrigger, { value: 'one' }, '1'), h(ui.TabsTrigger, { value: 'two' }, '2'))))), ['one']);
});

test('NavigationMenu closes with Escape, outside presses and when a link is followed', async () => {
  await render(h(ui.NavigationMenu, null, h(ui.NavigationMenuList, null, h(ui.NavigationMenuItem, null,
    h(ui.NavigationMenuTrigger, { value: 'the products' }, 'Products'), h(ui.NavigationMenuContent, { value: 'the products' }, h(ui.NavigationMenuLink, { href: '#one' }, 'One'))))));
  const trigger = $('button');
  const open = () => trigger.getAttribute('aria-expanded') === 'true';
  assert.doesNotMatch(trigger.getAttribute('aria-controls'), /\s/);
  await click(trigger); assert.ok(open());
  await key('Escape'); assert.ok(!open()); assert.equal(document.activeElement, trigger);
  await click(trigger); await pointer('pointerdown', document.body); assert.ok(!open());
  await click(trigger); await click($('a')); assert.ok(!open());
});

test('Tooltip can be hovered and dismissed without focus', async () => {
  await render(h(ui.Tooltip, { delayDuration: 0 }, h(ui.TooltipTrigger, { 'aria-describedby': 'own' }, 'Help'), h(ui.TooltipContent, null, 'Text')));
  const tip = () => $('[role="tooltip"]');
  const trigger = $('button');
  await pointer('pointerover', trigger); await wait(20); assert.ok(tip());
  assert.equal(trigger.getAttribute('aria-describedby'), `own ${tip().id}`);
  await pointer('pointerout', trigger, { relatedTarget: tip() }); await pointer('pointerover', tip(), { relatedTarget: trigger });
  await wait(180); assert.ok(tip(), 'stays while the pointer is on the text');
  await key('Escape'); assert.equal(tip(), null);
});

test('disabled accordion items and collapsibles cannot be toggled', async () => {
  await render(h('div', null,
    h(ui.Accordion, null, h(ui.AccordionItem, { value: 'a', disabled: true }, h(ui.AccordionTrigger, null, 'A'), h(ui.AccordionContent, null, 'x'))),
    h(ui.Collapsible, { disabled: true }, h(ui.CollapsibleTrigger, null, 'B'), h(ui.CollapsibleContent, null, 'y'))));
  for (const trigger of $$('button')) { assert.ok(trigger.disabled); await click(trigger); assert.equal(trigger.getAttribute('aria-expanded'), 'false'); }
});

test('DatePicker keeps an enabled day reachable and changes month on the same day', async () => {
  const host = await render(h(ui.DatePicker, { defaultValue: new Date(2026, 0, 31), min: new Date(2026, 0, 10), locale: 'en' }));
  await act(async () => host.querySelector('[tabindex="0"]').focus());
  await key('PageDown');
  assert.equal(document.activeElement.dataset.sillarDate, '2026-1-28');
  const limited = await render(h(ui.DatePicker, { defaultMonth: new Date(2026, 0, 1), min: new Date(2026, 0, 10), locale: 'en' }));
  const stop = [...limited.querySelectorAll('[role="gridcell"][tabindex="0"]')];
  assert.equal(stop.length, 1); assert.equal(stop[0].dataset.sillarDate, '2026-0-10');
});
