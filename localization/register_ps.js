// Registers Afghan Pashto (ps) in the prebuilt app, the same way scratch_patch_js.js
// and scratch_patch_css.js registered Persian. Safe to run more than once.
//
//   1. assets/index-4NePqLyW.js: adds the "ps" entry to the language list (Ht),
//      right after Persian. It is RTL and lazily loads ./ps.js like fa.js.
//   2. assets/index-D7FMEo1m.css: uses the bundled Vazirmatn font for Pashto text
//      (Vazirmatn covers ټ ډ ړ ږ ښ څ ځ ګ ڼ ې ۍ) and keeps code/hex in Iosevka.
//
// Usage (from any directory): node localization/register_ps.js

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const jsFile = path.join(root, 'assets', 'index-4NePqLyW.js');
const cssFile = path.join(root, 'assets', 'index-D7FMEo1m.css');

// 1. language list
let js = fs.readFileSync(jsFile, 'utf8');
const faEntry = '{code:"fa",name:"فارسی",short:"FA",html:"fa",dir:"rtl",load:()=>Oe(()=>import("./fa.js"),[])},';
const psEntry = '{code:"ps",name:"پښتو",short:"PS",html:"ps",dir:"rtl",load:()=>Oe(()=>import("./ps.js"),[])},';
if (js.includes(psEntry)) {
  console.log('index JS: Pashto already registered.');
} else {
  if (!js.includes(faEntry)) throw new Error('Persian language entry not found in ' + jsFile);
  js = js.replace(faEntry, faEntry + psEntry);
  fs.writeFileSync(jsFile, js, 'utf8');
  console.log('index JS: Pashto added to the language list.');
}

// 2. typography
let css = fs.readFileSync(cssFile, 'utf8');
const marker = '/* Pashto (ps) */';
const psRules = `${marker}
[lang|=ps]{font-family:'Vazirmatn',Iosevka,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif}
[lang|=ps] pre,[lang|=ps] code,[lang|=ps] .mono,[lang|=ps] .packet-byte,[lang|=ps] .wire-cell,[lang|=ps] .f-hex,[lang|=ps] .f-dec{font-family:Iosevka,'Vazirmatn',monospace}
`;
if (css.includes(marker)) {
  console.log('CSS: Pashto rules already present.');
} else {
  css = css.replace(/\s*$/, '\n') + psRules;
  fs.writeFileSync(cssFile, css, 'utf8');
  console.log('CSS: Pashto font rules added.');
}
