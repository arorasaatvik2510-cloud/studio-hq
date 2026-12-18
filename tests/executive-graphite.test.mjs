import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root = new URL('../',import.meta.url);
const app = fs.readFileSync(new URL('src/App.tsx',root),'utf8');
const css = fs.readFileSync(new URL('src/index.css',root),'utf8');

test('workspace still uses the AppDeploy client and existing signed-in guard',()=>{
  assert.match(app,/import \{ auth, api \} from '@appdeploy\/client'/);
  assert.match(app,/className="login-shell"/);
  assert.match(app,/onClick=\{signOut\}/);
  assert.match(app,/onClick=\{signIn\}/);
});
test('keyboard skip target and accessible current navigation are connected',()=>{
  assert.match(app,/href="#studio-main"/);
  assert.match(app,/id="studio-main" tabIndex=\{-1\}/);
  assert.match(app,/aria-label=\{n.name\}/);
  assert.match(app,/aria-current=\{section === n.name \? 'page' : undefined\}/);
});
test('mobile layout keeps labelled navigation and the sign-out control accessible',()=>{
  assert.match(css,/Executive Graphite/);
  assert.match(css,/\.sidebar nav \.nav-item\.selected\s*\{[^}]*font-size: 12px !important/s);
  assert.match(css,/\.profile-row \.icon-button \{ display: grid; width: 44px; height: 44px/);
  assert.match(css,/\.main-content \{ margin-left: 0; min-width: 0; \}/);
});
test('focus indicators, readable graphite palette and reduced motion declared',()=>{
  assert.match(css,/--amber: #c9aa72/);
  assert.match(css,/:focus-visible \{ outline: 3px solid/);
  assert.match(css,/@media \(prefers-reduced-motion: reduce\)/);
});
