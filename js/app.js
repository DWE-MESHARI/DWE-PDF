/* ══════════════════════════════════════════════
   DWE PDF — app.js
   Vanilla JS · Client-side · Arabic RTL
   ══════════════════════════════════════════════ */
'use strict';

/* ══════════════════════════════════════════════
   LANGUAGE / i18n
   ══════════════════════════════════════════════ */

const LANG_KEY = 'ui-lang';
let currentLang = localStorage.getItem(LANG_KEY) || 'ar';

const T = {
  ar: {
    'brand.title':'DWE','brand.sub':'PDF',
    'nav.home':'الرئيسية','cat.organize':'تنظيم','cat.edit':'تحرير',
    'nav.merge':'دمج PDF','nav.split':'تقسيم PDF','nav.rotate':'تدوير PDF',
    'nav.delete':'حذف صفحات','nav.extract':'استخراج صفحات','nav.reorder':'إعادة الترتيب',
    'nav.pagenum':'ترقيم الصفحات','nav.edit':'تحرير PDF','nav.watermark':'علامة مائية',
    'nav.protect':'حماية PDF','nav.unlock':'فك الحماية','nav.compress':'ضغط PDF',
    'nav.crop':'قص PDF',
    'upload.drag':'اسحب ملف PDF هنا','upload.or':'أو اضغط للاختيار',
    'upload.multi':'أو اضغط للاختيار — يمكن اختيار أكثر من ملف',
    'btn.anotherFile':'ملف آخر','btn.merge':'دمج الملفات','btn.split':'تقسيم الملف',
    'btn.applyRotate':'تطبيق التدوير وتنزيل PDF',
    'btn.deletePages':'حذف الصفحات','btn.extractPages':'استخراج الصفحات',
    'btn.reorder':'حفظ الترتيب الجديد','btn.pagenum':'إضافة الترقيم',
    'btn.watermark':'إضافة العلامة المائية','btn.protect':'تشفير الملف',
    'btn.unlock':'فك الحماية','btn.compress':'ضغط الملف وتنزيله','btn.clearAll':'مسح الكل',
    'btn.exportPdf':'تنزيل PDF','btn.applySign':'إضافة التوقيع','btn.clearSign':'مسح اللوحة',
    'btn.applyCrop':'تطبيق القص',
    
    'btn.addWatermark':'إضافة العلامة المائية',
    'lbl.splitMode':'طريقة التقسيم','lbl.splitRange':'النطاقات','lbl.splitEvery':'كل كم صفحة',
    'lbl.pnPos':'الموضع','lbl.pnPrefix':'بادئة',
    'lbl.wmText':'نص العلامة','lbl.wmOpacity':'الشفافية','lbl.wmAngle':'الزاوية',
    'lbl.wmSize':'حجم الخط','lbl.wmMode':'الأسلوب',
    'lbl.protPass':'كلمة مرور الفتح','lbl.protOwner':'كلمة مرور المالك (اختياري)',
    'lbl.unlockPass':'كلمة المرور','lbl.compLevel':'مستوى الضغط','lbl.rotAngle':'زاوية الدوران',
    'lbl.delPages':'أرقام الصفحات للحذف','lbl.extPages':'أرقام الصفحات للاستخراج',
    'lbl.cropLeft':'هامش يسار (%)','lbl.cropRight':'هامش يمين (%)','lbl.cropTop':'هامش أعلى (%)','lbl.cropBottom':'هامش أسفل (%)',
    'lbl.imgQuality':'الجودة','lbl.imgFormat':'الصيغة',
    'opt.split.all':'كل صفحة في ملف منفصل','opt.split.range':'نطاقات محددة (مثال: 1-3, 4-6)','opt.split.every':'كل N صفحات',
    'opt.comp.light':'خفيف — تقليص بسيط، جودة كاملة','opt.comp.medium':'متوسط — ضغط جيد','opt.comp.heavy':'قوي — تقليص كبير (يحوّل لصور)',
    'opt.pn.bc':'أسفل — وسط','opt.pn.br':'أسفل — يمين','opt.pn.bl':'أسفل — يسار','opt.pn.tc':'أعلى — وسط',
    'opt.wm.center':'وسط الصفحة','opt.wm.tile':'متكرر في كل الصفحة',
    'merge.title':'دمج ملفات PDF','merge.desc':'ادمج عدة ملفات PDF في ملف واحد بالترتيب الذي تريده',
    'split.title':'تقسيم PDF','split.desc':'قسّم ملف PDF إلى أجزاء منفصلة بطرق متعددة',
    'rotate.title':'تدوير صفحات PDF','rotate.desc':'دوّر جميع الصفحات أو صفحات محددة',
    'delete.title':'حذف صفحات','delete.desc':'احذف صفحات محددة من ملف PDF',
    'extract.title':'استخراج صفحات','extract.desc':'استخرج صفحات محددة كملف PDF جديد',
    'reorder.title':'إعادة ترتيب الصفحات','reorder.desc':'رتّب صفحات PDF بالسحب والإفلات',
    'pn.title':'ترقيم الصفحات','pn.desc':'أضف أرقام صفحات تلقائية لملف PDF',
    'edit.title':'تحرير PDF','edit.desc':'أضف نصوصاً وتوقيعاً وتظليلاً ورسوماً على الملف',
    'wm.title':'علامة مائية','wm.desc':'أضف علامة مائية نصية على كل صفحات PDF',
    'protect.title':'حماية PDF بكلمة مرور','protect.desc':'شفّر ملف PDF لمنع الفتح أو التعديل',
    'unlock.title':'فك الحماية','unlock.desc':'احذف كلمة مرور من ملف PDF محمي',
    'compress.title':'ضغط PDF','compress.desc':'قلّل حجم ملف PDF مع الحفاظ على الجودة',
    'crop.title':'قص PDF','crop.desc':'حدّد هوامش القص لتقليص كل صفحات الملف',
    
    
    
    'reorder.hint':'اسحب البطاقات لتغيير الترتيب — تظهر جميع صفحات الملف أدناه',
    'del.hint':'اضغط على الصفحة لتحديدها للحذف (تتلوّن باللون الأحمر)',
    'ext.hint':'اضغط على الصفحة لتحديدها للاستخراج (تتلوّن باللون الأزرق)',
    'sign.draw':'رسم التوقيع','sign.upload':'رفع صورة توقيع','sign.hint':'ارسم توقيعك في المساحة أدناه',
    'sign.uploadHint':'اضغط لرفع صورة التوقيع (PNG شفاف أفضل)',
    'save.label':'اسم الملف','save.btn':'حفظ وتنزيل','save.cancel':'إلغاء','save.title':'حفظ الملف',
    'lang.btn':'EN',
    'home.title':'DWE PDF','home.sub':'جميع أدوات PDF التي تحتاجها — تعمل مباشرة في متصفحك بدون إنترنت',
    'home.drop':'اسحب وأسقط ملف PDF للتحرير المباشر','home.dropOr':'أو اضغط لاختيار ملف من جهازك',
    'home.dropBtn':'اختيار ملف PDF','home.step1':'اختر ملفك','home.step2':'اختر الأداة','home.step3':'نزّل النتيجة','home.allA':'أدوات','home.allB':'سريعة','brand.note':'تعمل الملفات على جهازك فقط','home.dropHint':'نص · توقيع · تظليل · رسم · وأكثر',
    'tc.merge':'دمج PDF','tc.split':'تقسيم PDF','tc.compress':'ضغط PDF','tc.rotate':'تدوير PDF',
    'tc.watermark':'علامة مائية','tc.protect':'حماية PDF',
    'tc.crop':'قص PDF',
    'del.pages.lbl':'أرقام الصفحات للحذف','ext.pages.lbl':'أرقام الصفحات للاستخراج',
    'btn.applyRotate2':'تطبيق التدوير وتنزيل PDF','lbl.rotAngle2':'زاوية الدوران',
    'editor.delete':'حذف المحدد','editor.export':'تنزيل PDF',
  },
  en: {
    'brand.title':'DWE','brand.sub':'PDF',
    'nav.home':'Home','cat.organize':'Organize','cat.edit':'Edit',
    'nav.merge':'Merge PDF','nav.split':'Split PDF','nav.rotate':'Rotate PDF',
    'nav.delete':'Delete Pages','nav.extract':'Extract Pages','nav.reorder':'Reorder Pages',
    'nav.pagenum':'Page Numbers','nav.edit':'Edit PDF','nav.watermark':'Watermark',
    'nav.protect':'Protect PDF','nav.unlock':'Unlock PDF','nav.compress':'Compress PDF',
    'nav.crop':'Crop PDF',
    'upload.drag':'Drag a PDF file here','upload.or':'or click to choose',
    'upload.multi':'or click to choose — multiple files supported',
    'btn.anotherFile':'Another File','btn.merge':'Merge Files','btn.split':'Split File',
    'btn.applyRotate':'Apply Rotation & Download PDF',
    'btn.deletePages':'Delete Pages','btn.extractPages':'Extract Pages',
    'btn.reorder':'Save New Order','btn.pagenum':'Add Numbers',
    'btn.watermark':'Add Watermark','btn.protect':'Encrypt File',
    'btn.unlock':'Unlock PDF','btn.compress':'Compress & Download','btn.clearAll':'Clear All',
    'btn.exportPdf':'Download PDF','btn.applySign':'Add Signature','btn.clearSign':'Clear Canvas',
    'btn.applyCrop':'Apply Crop',
    
    'btn.addWatermark':'Add Watermark',
    'lbl.splitMode':'Split Method','lbl.splitRange':'Ranges','lbl.splitEvery':'Every N pages',
    'lbl.pnPos':'Position','lbl.pnPrefix':'Prefix',
    'lbl.wmText':'Watermark Text','lbl.wmOpacity':'Opacity','lbl.wmAngle':'Angle',
    'lbl.wmSize':'Font Size','lbl.wmMode':'Style',
    'lbl.protPass':'Open Password','lbl.protOwner':'Owner Password (optional)',
    'lbl.unlockPass':'Password','lbl.compLevel':'Compression Level','lbl.rotAngle':'Rotation Angle',
    'lbl.delPages':'Pages to Delete','lbl.extPages':'Pages to Extract',
    'lbl.cropLeft':'Left margin (%)','lbl.cropRight':'Right margin (%)','lbl.cropTop':'Top margin (%)','lbl.cropBottom':'Bottom margin (%)',
    'lbl.imgQuality':'Quality','lbl.imgFormat':'Format',
    'opt.split.all':'Each page as separate file','opt.split.range':'Custom ranges (e.g. 1-3, 4-6)','opt.split.every':'Every N pages',
    'opt.comp.light':'Light — minimal reduction, full quality','opt.comp.medium':'Medium — good compression','opt.comp.heavy':'Heavy — maximum reduction (converts to images)',
    'opt.pn.bc':'Bottom — Center','opt.pn.br':'Bottom — Right','opt.pn.bl':'Bottom — Left','opt.pn.tc':'Top — Center',
    'opt.wm.center':'Center of page','opt.wm.tile':'Tiled across page',
    'merge.title':'Merge PDF Files','merge.desc':'Combine multiple PDF files into one in the order you choose',
    'split.title':'Split PDF','split.desc':'Split a PDF into separate parts using multiple methods',
    'rotate.title':'Rotate PDF Pages','rotate.desc':'Rotate all pages or specific pages',
    'delete.title':'Delete Pages','delete.desc':'Remove specific pages from a PDF file',
    'extract.title':'Extract Pages','extract.desc':'Extract specific pages as a new PDF file',
    'reorder.title':'Reorder Pages','reorder.desc':'Drag and drop to rearrange PDF pages',
    'pn.title':'Add Page Numbers','pn.desc':'Automatically number the pages of your PDF',
    'edit.title':'Edit PDF','edit.desc':'Add text, signatures, highlights and drawings to your PDF',
    'wm.title':'Watermark','wm.desc':'Add a text watermark to all PDF pages',
    'protect.title':'Password Protect PDF','protect.desc':'Encrypt a PDF to prevent opening or editing',
    'unlock.title':'Unlock PDF','unlock.desc':'Remove password from a protected PDF file',
    'compress.title':'Compress PDF','compress.desc':'Reduce PDF file size while preserving quality',
    'crop.title':'Crop PDF','crop.desc':'Set crop margins to trim all pages of the file',
    
    
    
    'reorder.hint':'Drag cards to change order — all pages are shown below',
    'del.hint':'Click a page to mark it for deletion (turns red)',
    'ext.hint':'Click a page to select it for extraction (turns blue)',
    'sign.draw':'Draw Signature','sign.upload':'Upload Signature Image','sign.hint':'Draw your signature in the space below',
    'sign.uploadHint':'Click to upload a signature image (transparent PNG preferred)',
    'save.label':'File name','save.btn':'Save & Download','save.cancel':'Cancel','save.title':'Save File',
    'lang.btn':'AR',
    'home.title':'DWE PDF','home.sub':'All the PDF tools you need — running directly in your browser, no internet required',
    'home.drop':'Drag & drop a PDF file for direct editing','home.dropOr':'or click to choose from your device',
    'home.dropBtn':'Choose PDF File','home.step1':'Pick your file','home.step2':'Choose a tool','home.step3':'Download the result','home.allA':'Quick','home.allB':'Tools','brand.note':'Files stay on your device','home.dropHint':'Text · Signature · Highlight · Draw · and more',
    'tc.merge':'Merge PDF','tc.split':'Split PDF','tc.compress':'Compress PDF','tc.rotate':'Rotate PDF',
    'tc.watermark':'Watermark','tc.protect':'Protect PDF',
    'tc.crop':'Crop PDF',
    'del.pages.lbl':'Pages to delete','ext.pages.lbl':'Pages to extract',
    'btn.applyRotate2':'Apply Rotation & Download PDF','lbl.rotAngle2':'Rotation angle',
    'editor.delete':'Delete Selected','editor.export':'Download PDF',
  }
};

function t(key) { return (T[currentLang] && T[currentLang][key]) || (T.ar[key]) || key; }

function applyLang() {
  const html = document.documentElement;
  html.lang = currentLang;
  html.dir  = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n; if (T[currentLang][k]) el.textContent = T[currentLang][k];
  });
  /* update save-dialog texts */
  const sdLabel = document.querySelector('#save-dialog label');
  if (sdLabel) sdLabel.textContent = t('save.label');
  const sdBtn = document.querySelector('#save-dialog .btn-primary span');
  if (sdBtn) sdBtn.textContent = t('save.btn');
  /* update lang toggle button text */
  const lb = document.getElementById('lang-label'); if (lb) lb.textContent = t('lang.btn');
  /* re-run navigate to update page title */
  navigate();
}

function toggleLang() {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  localStorage.setItem(LANG_KEY, currentLang);
  applyLang();
}

/* ══════════════════════════════════════════════
   DARK MODE
   ══════════════════════════════════════════════ */

const DARK_KEY = 'dm-pref';

function _applyTheme(dark) {
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  const icon  = document.getElementById('dark-icon');
  const label = document.getElementById('dark-label');
  if (!icon || !label) return;
  if (dark) {
    icon.innerHTML = '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>';
    label.textContent = 'فاتح';
  } else {
    icon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    label.textContent = 'مظلم';
  }
}

function toggleDarkMode() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const next   = !isDark;
  localStorage.setItem(DARK_KEY, next ? '1' : '0');
  _applyTheme(next);
}

/* Auto-detect system preference on first visit */
(function initTheme() {
  const saved = localStorage.getItem(DARK_KEY);
  let dark;
  if (saved !== null) {
    dark = saved === '1';
  } else {
    dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  _applyTheme(dark);
  if (saved === null && window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
      if (localStorage.getItem(DARK_KEY) === null) _applyTheme(e.matches);
    });
  }
})();

/* Apply saved language on load (runs after DOM ready) */
document.addEventListener('DOMContentLoaded', () => applyLang());

/* ══════════════════════════════════════════════
   DEVICE DETECTION — adapts the editor's shape/controls
   automatically when opened from a touch/mobile device.
   ══════════════════════════════════════════════ */
let isMobileDevice = false;

function detectDevice() {
  const isTouch  = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  const isNarrow = window.matchMedia('(max-width: 860px)').matches;
  isMobileDevice = isTouch && isNarrow;
  document.documentElement.classList.toggle('is-mobile-editor', isMobileDevice);
  return isMobileDevice;
}
detectDevice();
window.addEventListener('resize', detectDevice);
window.addEventListener('orientationchange', detectDevice);

/* ══════════════════════════════════════════════
   SECURITY UTILITIES
   ══════════════════════════════════════════════ */

/* Escape HTML special chars to prevent XSS via innerHTML */
function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/`/g, '&#96;');
}

/* Sanitize a user-supplied filename: strip path separators & control chars */
function sanitizeFilename(raw) {
  return String(raw)
    .replace(/[/\\:*?"<>|]/g, '_')   // illegal filename chars
    .replace(/[\x00-\x1f\x7f]/g, '') // control characters
    .trim()
    .substring(0, 200);
}

const MAX_PDF_SIZE_BYTES = 20 * 1024 * 1024;          // 20 MB
const PDF_MAGIC          = [0x25, 0x50, 0x44, 0x46];  // %PDF

/**
 * Validate a File object as a genuine PDF.
 * Checks: (1) size ≤ 20 MB  (2) magic bytes %PDF
 * Returns true if valid, false and shows toast if not.
 */
async function validatePdf(file) {
  /* 1 — size */
  if (file.size > MAX_PDF_SIZE_BYTES) {
    toast(`الملف كبير جداً — الحد الأقصى ${MAX_PDF_SIZE_BYTES / 1024 / 1024} MB`, 'error');
    return false;
  }
  /* 2 — magic bytes (%PDF) */
  try {
    const head = await file.slice(0, 4).arrayBuffer();
    const hb   = new Uint8Array(head);
    if (!PDF_MAGIC.every((b, i) => hb[i] === b)) {
      toast('الملف ليس PDF صالحاً — فشل التحقق من البنية (magic bytes)', 'error');
      return false;
    }
  } catch {
    toast('تعذّر قراءة الملف', 'error');
    return false;
  }
  /* 3 — structure: let pdf.js parse the file once, so a truncated/corrupt file is rejected here
         with a clear message instead of failing half-way inside whichever tool opens it. */
  let task = null;
  try {
    task = pdfGetDocument({ data: await readFileBytes(file) });
    const d = await task.promise;
    if (!d.numPages) throw new Error('no pages');
  } catch (e) {
    if (e && e.name === 'PasswordException') return true;      /* encrypted but structurally fine */
    toast('الملف تالف أو غير صالح كملف PDF', 'error');
    return false;
  } finally {
    if (task) { try { await task.destroy(); } catch (_) {} }
  }
  return true;
}

/* PDF.js — local worker + CMaps only (no CDN; matches CSP script-src 'self'). */
const IS_FILE_PROTOCOL = location.protocol === 'file:';
const PDFJS_BASE = document.baseURI || location.href;
const PDFJS_CMAP_URL = new URL('libs/pdfjs/cmaps/', PDFJS_BASE).href;
const PDFJS_STANDARD_FONT_URL = new URL('libs/pdfjs/standard_fonts/', PDFJS_BASE).href;
const PDFJS_WASM_URL = new URL('libs/pdfjs/wasm/', PDFJS_BASE).href;
const PDFJS_ICC_URL = new URL('libs/pdfjs/iccs/', PDFJS_BASE).href;

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'libs/pdf.worker.min.js?v=6.2.108',
  PDFJS_BASE
).href;

/* One shared pdf.js worker for the whole app, and at most one live document per "slot":
   opening a new file in a slot releases the previous one (memory + worker-side caches). */
let _pdfSharedWorker = null;
const _pdfSlots = {};
function pdfGetDocument(opts, slot) {
  const o = { ...opts };
  if (o.data instanceof Uint8Array) o.data = o.data.slice();
  const docOpts = {
    ...o,
    cMapUrl: PDFJS_CMAP_URL,
    cMapPacked: true,
    standardFontDataUrl: PDFJS_STANDARD_FONT_URL,
    wasmUrl: PDFJS_WASM_URL,
    iccUrl: PDFJS_ICC_URL,
    /* pdf.js 6.x already fixes CVE-2024-4367; eval stays disabled as defence in depth. */
    isEvalSupported: false,
    enableXfa: false,
  };
  /* Browsers block file:// workers; run PDF.js in-page instead of loading a worker script. */
  if (IS_FILE_PROTOCOL) docOpts.disableWorker = true;
  else {
    try { if (!_pdfSharedWorker || _pdfSharedWorker.destroyed) _pdfSharedWorker = new pdfjsLib.PDFWorker({ name: 'dwe' }); docOpts.worker = _pdfSharedWorker; } catch (_) { /* fall back to a private worker */ }
  }
  if (slot) { const prev = _pdfSlots[slot]; if (prev) { try { prev.destroy(); } catch (_) {} } }
  const task = pdfjsLib.getDocument(docOpts);
  if (slot) _pdfSlots[slot] = task;
  return task;
}

/* ── Route map ──────────────────────────────── */
const ROUTES = {
  '/':             { sid: 'tool-home',         ar:'الرئيسية',       en:'Home' },
  '/merge':        { sid: 'tool-merge',         ar:'دمج PDF',        en:'Merge PDF' },
  '/split':        { sid: 'tool-split',         ar:'تقسيم PDF',      en:'Split PDF' },
  '/rotate':       { sid: 'tool-rotate',        ar:'تدوير PDF',      en:'Rotate PDF' },
  '/delete-pages': { sid: 'tool-delete-pages',  ar:'حذف صفحات',     en:'Delete Pages' },
  '/extract-pages':{ sid: 'tool-extract-pages', ar:'استخراج صفحات', en:'Extract Pages' },
  '/reorder-pages':{ sid: 'tool-reorder-pages', ar:'إعادة الترتيب', en:'Reorder Pages' },
  '/page-numbers': { sid: 'tool-page-numbers',  ar:'ترقيم الصفحات', en:'Page Numbers' },
  '/edit':         { sid: 'tool-edit',          ar:'تحرير PDF',      en:'Edit PDF' },
  '/watermark':    { sid: 'tool-watermark',     ar:'علامة مائية',   en:'Watermark' },
  '/protect':      { sid: 'tool-protect',       ar:'حماية PDF',      en:'Protect PDF' },
  '/unlock':       { sid: 'tool-unlock',        ar:'فك الحماية',    en:'Unlock PDF' },
  '/compress':     { sid: 'tool-compress',      ar:'ضغط PDF',        en:'Compress PDF' },
  '/crop':         { sid: 'tool-crop',          ar:'قص PDF',         en:'Crop PDF' },
};

/* ── Router ─────────────────────────────────── */
function navigate() {
  const hash = location.hash.replace('#','') || '/';
  const route = ROUTES[hash] || ROUTES['/'];
  document.querySelectorAll('.tool-section').forEach(s => s.classList.add('hidden'));
  document.getElementById(route.sid).classList.remove('hidden');
  document.getElementById('page-title').textContent = route[currentLang] || route.ar;
  const toolKey = hash.replace('/','') || 'home';
  document.querySelectorAll('.nav-item').forEach(a =>
    a.classList.toggle('active', a.dataset.tool === toolKey));
  window.scrollTo(0,0);
}
window.addEventListener('hashchange', navigate);
window.addEventListener('load', navigate);

/* ── Sidebar & nav ──────────────────────────── */
function toggleSidebar() { document.getElementById('sidebar').classList.toggle('open'); }
function toggleCat(btn) {
  const items = btn.nextElementSibling;
  items.classList.toggle('collapsed');
  btn.querySelector('.cat-arrow').textContent = items.classList.contains('collapsed') ? '▸' : '▾';
}

/* ── Keyboard shortcuts ─────────────────────── */
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); editUndo(); }
  if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.shiftKey && e.key === 'z'))) { e.preventDefault(); editRedo(); }
});

/* ── Toast ──────────────────────────────────── */
function toast(msg, type = '') {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className = 'toast' + (type ? ' ' + type : '');
  el.classList.remove('hidden');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.add('hidden'), 3500);
}

/* ── Utilities ──────────────────────────────── */
function fmtBytes(b) {
  if (b < 1024) return b + ' B';
  if (b < 1048576) return (b/1024).toFixed(1) + ' KB';
  return (b/1048576).toFixed(2) + ' MB';
}

function readFileBytes(file) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = e => res(new Uint8Array(e.target.result));
    r.onerror = rej;
    r.readAsArrayBuffer(file);
  });
}

function download(bytes, name, mime = 'application/pdf') {
  downloadBlob(new Blob([bytes], { type: mime }), name);
}

function downloadBlob(blob, name) {
  _triggerDownload(blob, name);
  showResultCard(blob, name);
}
function _anchorDownload(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1200);
}
/* داخل Claude (Artifact / تطبيق سطح المكتب) المتصفح معزول ويمنع التنزيل المباشر،
   فنستخدم قدرة downloads؛ وخارجه (فتح الملف محليًا) نرجع للتنزيل العادي. */
let _dlCap;
async function _getDownloadsCap() {
  if (_dlCap !== undefined) return _dlCap;
  try { _dlCap = (window.claude && window.claude.use) ? await window.claude.use('downloads') : null; } catch { _dlCap = null; }
  return _dlCap || null;
}
async function _triggerDownload(blob, name) {
  const cap = await _getDownloadsCap();
  if (cap && cap.save) {
    try { await cap.save({ filename: name, data: blob }); return; }
    catch (e) {
      if (e && e.code === 'declined') return;                 /* المستخدم رفض: لا نكرر */
      if (e && e.code === 'rejected_extension') { toast('صيغة الملف غير مدعومة للحفظ هنا', 'error'); return; }
      console.warn('downloads.save', e);                       /* غير ذلك: نجرب التنزيل العادي */
    }
  }
  _anchorDownload(blob, name);
}

/* ── بطاقة النجاح بعد كل عملية (اسم الملف + الحجم + إعادة التنزيل) ── */
let _resultBlob = null, _resultName = '', _resultTimer = null;
function showResultCard(blob, name) {
  _resultBlob = blob; _resultName = name;
  const en = document.documentElement.lang === 'en';
  let card = document.getElementById('result-card');
  if (!card) {
    card = document.createElement('div');
    card.id = 'result-card'; card.className = 'result-card'; card.setAttribute('role', 'status');
    card.innerHTML =
      '<span class="rc-check" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.2 4.2L19 7"/></svg></span>' +
      '<div class="rc-body"><div class="rc-title"></div><div class="rc-name"></div><div class="rc-meta"></div></div>' +
      '<div class="rc-actions"><button type="button" class="btn btn-primary btn-sm rc-again"></button><button type="button" class="rc-close" aria-label="close">✕</button></div>' +
      '<span class="rc-bar" aria-hidden="true"></span>';
    document.body.appendChild(card);
    card.querySelector('.rc-again').onclick = () => { if (_resultBlob) _triggerDownload(_resultBlob, _resultName); };
    card.querySelector('.rc-close').onclick = hideResultCard;
  }
  card.querySelector('.rc-title').textContent = en ? 'Done successfully' : 'تمت العملية بنجاح';
  card.querySelector('.rc-name').textContent = name;
  card.querySelector('.rc-meta').textContent = fmtBytes(blob.size) + (blob.type === 'application/zip' || /\.zip$/i.test(name) ? ' · ZIP' : ' · PDF');
  card.querySelector('.rc-again').textContent = en ? 'Download again' : 'تنزيل مرة أخرى';
  card.classList.remove('rc-show'); void card.offsetWidth; card.classList.add('rc-show');
  clearTimeout(_resultTimer); _resultTimer = setTimeout(hideResultCard, 14000);
}
function hideResultCard() {
  const card = document.getElementById('result-card'); if (card) card.classList.remove('rc-show');
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') hideResultCard(); });

function parsePageRanges(str, total) {
  const pages = new Set();
  String(str).split(',').forEach(p => {
    p = p.trim();
    if (!p) return;
    if (/^\d+\s*-\s*\d+$/.test(p)) {
      const [a, b] = p.split('-').map(n => parseInt(n, 10));
      for (let i = Math.max(1, a); i <= Math.min(b, total); i++) pages.add(i);
    } else if (/^\d+$/.test(p)) {
      const n = parseInt(p, 10);
      if (n >= 1 && n <= total) pages.add(n);
    }
  });
  return [...pages].sort((a, b) => a - b);
}

function dropFile(inputId, e) {
  e.preventDefault(); e.currentTarget.classList.remove('dragover');
  const f = e.dataTransfer.files[0]; if (!f) return;
  const input = document.getElementById(inputId);
  const dt = new DataTransfer(); dt.items.add(f);
  input.files = dt.files;
  input.dispatchEvent(new Event('change'));
}

function dropFiles(inputId, e) {
  e.preventDefault(); e.currentTarget.classList.remove('dragover');
  const files = e.dataTransfer.files; if (!files.length) return;
  const input = document.getElementById(inputId);
  const dt = new DataTransfer();
  if (input.files) for (const f of input.files) dt.items.add(f);
  for (const f of files) dt.items.add(f);
  input.files = dt.files;
  input.dispatchEvent(new Event('change'));
}

function resetTool(tool) {
  const sec = document.getElementById('tool-' + tool);
  sec.querySelectorAll('input[type=file]').forEach(i => { i.value = ''; });
  sec.querySelectorAll('.tool-form').forEach(el => el.classList.add('hidden'));
  sec.querySelectorAll('.upload-area').forEach(el => el.style.display = '');
}

function clearList(listId, actionsId, inputId) {
  document.getElementById(listId).innerHTML = '';
  document.getElementById(actionsId).style.display = 'none';
  const inp = document.getElementById(inputId); if (inp) inp.value = '';
}

function showProgress(id, pct, label) {
  const wrap = document.getElementById(id); if (!wrap) return;
  wrap.classList.remove('hidden');
  wrap.querySelector('.progress-fill').style.width = pct + '%';
  const lbl = wrap.querySelector('.progress-label'); if (lbl && label) lbl.textContent = label;
}

/* ── PDF preview panel (base img + live-overlay canvas) ──── */
async function renderPreview(bytes, containerId, fileName, pageCount, fileSize) {
  const container = document.getElementById(containerId); if (!container) return;
  let _pvTask = null;
  try {
    _pvTask = pdfGetDocument({ data: bytes });
    const pdfDoc = await _pvTask.promise;
    const page   = await pdfDoc.getPage(1);
    const scale  = Math.min(110 / page.getViewport({ scale: 1 }).width, 1.8);
    const vp     = page.getViewport({ scale });
    const c      = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
    const ctx    = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0,0,c.width,c.height);
    try {
      await page.render({ canvas: c, canvasContext: ctx, viewport: vp }).promise;
    } catch (e) {
      console.error('PDF.js render (preview)', e);
      toast('فشل رسم المعاينة: ' + (e && e.message ? e.message : String(e)), 'error');
      return;
    }
    const pages = pageCount || pdfDoc.numPages;
    container.innerHTML = '';

    /* wrapper: base img + transparent overlay canvas */
    const wrap = document.createElement('div');
    wrap.setAttribute('dir', 'ltr');
    wrap.style.cssText = 'position:relative;display:inline-block;line-height:0;';

    const img = document.createElement('img');
    img.id  = containerId + '-base';
    img.src = c.toDataURL();
    img.style.cssText = 'display:block;max-width:110px;border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.12);transition:transform .35s ease;';
    wrap.appendChild(img);

    const ov = document.createElement('canvas');
    ov.id  = containerId + '-ov';
    ov.width  = c.width; ov.height = c.height;
    ov.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;border-radius:4px;';
    wrap.appendChild(ov);

    container.appendChild(wrap);
    const info = document.createElement('div'); info.className = 'preview-info';
    info.innerHTML = `
      <div class="pi-name" title="${escHtml(fileName || '')}">${escHtml(fileName || 'الملف')}</div>
      <div class="pi-pages">${pages} صفحة</div>
      ${fileSize ? `<div class="pi-size">${fmtBytes(fileSize)}</div>` : ''}`;
    container.appendChild(info);
  } catch (e) {
    if (e && e.name === 'PasswordException') { toast('الملف محمي بكلمة مرور — لا تتوفر معاينة له', ''); return; }
    console.error('preview', e);
    toast('تعذّر قراءة الملف — قد يكون تالفاً', 'error');
  } finally {
    if (_pvTask) { try { await _pvTask.destroy(); } catch (_) {} }
  }
}

/* ══════════════════════════════════════════════
   LIVE PREVIEW FUNCTIONS
   ══════════════════════════════════════════════ */

/* Watermark — redraw overlay on every setting change */
function wmUpdatePreview() {
  const ov = document.getElementById('wm-preview-ov'); if (!ov) return;
  const ctx = ov.getContext('2d');
  ctx.clearRect(0, 0, ov.width, ov.height);
  const text    = document.getElementById('wm-text')?.value || 'WATERMARK';
  const opacity = parseFloat(document.getElementById('wm-opacity')?.value || 20) / 100;
  const angle   = parseInt(document.getElementById('wm-angle')?.value  || 45);
  const fSize   = Math.max(5, parseInt(document.getElementById('wm-size')?.value || 60) * ov.width / 595);
  const mode    = document.getElementById('wm-mode')?.value || 'center';
  const rad     = (-angle * Math.PI) / 180;
  ctx.font = `bold ${fSize}px 'Segoe UI', Tahoma, Arial, sans-serif`;
  ctx.fillStyle = '#444';
  ctx.textBaseline = 'middle';
  ctx.globalAlpha = opacity;
  const tw = ctx.measureText(text).width;
  if (mode === 'center') {
    ctx.save();
    ctx.translate(ov.width / 2, ov.height / 2);
    ctx.rotate(rad);
    ctx.fillText(text, -tw / 2, 0);
    ctx.restore();
  } else {
    /* tile to match actual PDF output — same step logic */
    const xStep = Math.max(tw * 1.4, 80  * ov.width  / 595);
    const yStep = Math.max(fSize * 3, 60  * ov.height / 842);
    for (let x = -ov.width; x < ov.width * 2; x += xStep) {
      for (let y = -ov.height; y < ov.height * 2; y += yStep) {
        ctx.save();
        ctx.translate(x + tw / 2, y);
        ctx.rotate(rad);
        ctx.fillText(text, -tw / 2, 0);
        ctx.restore();
      }
    }
  }
  ctx.globalAlpha = 1;
}

/* Page Numbers — draw label at chosen position */
function pnUpdatePreview() {
  const ov = document.getElementById('pn-preview-ov'); if (!ov) return;
  const ctx = ov.getContext('2d');
  ctx.clearRect(0, 0, ov.width, ov.height);
  const prefix = document.getElementById('pn-prefix')?.value || '';
  const pos    = document.getElementById('pn-pos')?.value || 'bottom-center';
  const label  = prefix + '1';
  const fSize     = Math.max(6, 11 * ov.width / 595);
  ctx.font = `bold ${fSize}px 'Segoe UI', Tahoma, Arial, sans-serif`;
  ctx.textBaseline = 'alphabetic';
  const tw  = ctx.measureText(label).width;
  const pad = Math.max(4, 8 * ov.width / 595);
  let x, y;
  if      (pos === 'bottom-center') { x = ov.width / 2 - tw / 2; y = ov.height - pad; }
  else if (pos === 'bottom-right')  { x = ov.width - tw - pad;    y = ov.height - pad; }
  else if (pos === 'bottom-left')   { x = pad;                     y = ov.height - pad; }
  else /* top-center */             { x = ov.width / 2 - tw / 2;  y = fSize + pad; }
  /* white pill background */
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillRect(x - 3, y - fSize - 1, tw + 6, fSize + 4);
  ctx.fillStyle = '#333';
  ctx.fillText(label, x, y);
}

/* Rotate — accumulate angle, show CSS preview; rotatePdf() on confirm */
let _rotateAccumulated = 0;
function rotateSetAngle(delta) {
  _rotateAccumulated = (_rotateAccumulated + delta + 360) % 360;
  const base = document.getElementById('rotate-preview-base');
  if (base) {
    base.style.transform  = `rotate(${_rotateAccumulated}deg)`;
    base.style.transition = 'transform .35s ease';
  }
  const applyBtn = document.getElementById('rotate-apply-btn');
  if (applyBtn) applyBtn.disabled = (_rotateAccumulated === 0);
}
function rotateApply() {
  if (!_rotateAccumulated) return toast('اختر زاوية الدوران أولاً', 'error');
  rotatePdf(_rotateAccumulated);
  _rotateAccumulated = 0;
  const base = document.getElementById('rotate-preview-base');
  if (base) { base.style.transform = 'rotate(0deg)'; }
  const btn = document.getElementById('rotate-apply-btn');
  if (btn) btn.disabled = true;
}

/* ── Save dialog (Promise-based) ────────────── */
let _saveRes, _saveRej;
function showSaveDialog(defaultName, ext = '.pdf', opts = {}) {
  return new Promise((resolve, reject) => {
    _saveRes = resolve; _saveRej = reject;
    const _x = document.getElementById('save-extra'), _c = document.getElementById('save-letterhead');
    if (_x && _c) { _c.checked = false; _x.classList.toggle('hidden', !opts.letterhead); }
    const base = defaultName.replace(/\.pdf$/i,'').replace(/\.zip$/i,'');
    document.getElementById('save-filename').value = base;
    document.getElementById('save-ext').textContent = ext;
    document.getElementById('save-dialog').classList.remove('hidden');
    setTimeout(() => {
      const inp = document.getElementById('save-filename');
      inp.focus(); inp.select();
    }, 50);
  });
}
function confirmSave() {
  const raw  = document.getElementById('save-filename').value.trim();
  const name = sanitizeFilename(raw);
  const ext  = document.getElementById('save-ext').textContent;
  document.getElementById('save-dialog').classList.add('hidden');
  _saveRes(name ? name + ext : 'ملف' + ext);
}
function cancelSave() {
  document.getElementById('save-dialog').classList.add('hidden');
  _saveRej(new Error('cancelled'));
}

/* ══════════════════════════════════════════════
   HOME
   ══════════════════════════════════════════════ */
async function homeDrop(e) {
  e.preventDefault();
  document.getElementById('home-dropzone').classList.remove('dragover');
  const f = e.dataTransfer.files[0];
  if (!f) return;
  if (!await validatePdf(f)) return;
  location.hash = '#/edit';
  requestAnimationFrame(() => requestAnimationFrame(() => editLoadFile(f)));
}
async function homeFilePick(input) {
  const f = input.files[0];
  if (!f) return;
  if (!await validatePdf(f)) return;
  location.hash = '#/edit';
  requestAnimationFrame(() => requestAnimationFrame(() => editLoadFile(f)));
}

/* ══════════════════════════════════════════════
   MERGE
   ══════════════════════════════════════════════ */
let mergeFiles = [];
const MERGE_MAX_FILES = 60;                          /* limits keep the tab from running out of memory */
const MERGE_MAX_TOTAL_BYTES = 150 * 1024 * 1024;     /* 150 MB of input in one merge */

async function mergeAddFiles(input) {
  for (const f of input.files) {
    if (mergeFiles.length >= MERGE_MAX_FILES) { toast(`الحد الأقصى ${MERGE_MAX_FILES} ملفاً في عملية دمج واحدة`, 'error'); break; }
    if (mergeFiles.reduce((s, x) => s + x.size, 0) + f.size > MERGE_MAX_TOTAL_BYTES) { toast(`تجاوز الحجم الإجمالي المسموح للدمج (${MERGE_MAX_TOTAL_BYTES / 1024 / 1024} MB)`, 'error'); break; }
    if (await validatePdf(f)) mergeFiles.push(f);
  }
  input.value = '';
  renderMergeList();
}
function renderMergeList() {
  const list = document.getElementById('merge-list');
  list.innerHTML = '';
  mergeFiles.forEach((f, i) => {
    const card = document.createElement('div'); card.className = 'file-card';
    card.innerHTML = `
      <button class="remove-btn" type="button">✕</button>
      <div class="file-card-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/>
          <path d="M10 13h4M10 17h4M8 9h1"/>
        </svg>
      </div>
      <div class="file-card-name" title="${escHtml(f.name)}">${escHtml(f.name)}</div>
      <div class="file-card-size">${fmtBytes(f.size)}</div>
      <div class="file-order">ملف ${i+1}</div>`;
    card.querySelector('.remove-btn').addEventListener('click', () => mergeRemove(i));
    list.appendChild(card);
  });
  document.getElementById('merge-actions').style.display = mergeFiles.length >= 2 ? 'flex' : 'none';
}
function mergeRemove(i) { mergeFiles.splice(i, 1); renderMergeList(); }

async function mergePdfs() {
  if (mergeFiles.length < 2) return toast('يرجى اختيار ملفين على الأقل', 'error');
  let fileName;
  try { fileName = await showSaveDialog('ملف-مدموج', '.pdf'); } catch { return; }
  try {
    showProgress('merge-progress', 5, 'جاري الدمج...');
    const { PDFDocument } = PDFLib;
    const merged = await PDFDocument.create();
    for (let idx = 0; idx < mergeFiles.length; idx++) {
      let bytes = await readFileBytes(mergeFiles[idx]);
      let doc = await PDFDocument.load(bytes, { updateMetadata: false });
      const pages = await merged.copyPages(doc, doc.getPageIndices());
      pages.forEach(p => merged.addPage(p));
      bytes = null; doc = null;                       /* release the source before loading the next one */
      showProgress('merge-progress', Math.round(5 + ((idx+1)/mergeFiles.length)*88), `دُمج ${idx+1} من ${mergeFiles.length}`);
      await new Promise(r => setTimeout(r, 0));       /* let the browser repaint / stay responsive */
    }
    const out = await merged.save();
    showProgress('merge-progress', 100, 'تم!');
    download(out, fileName);
    toast('تم دمج الملفات بنجاح ✓', 'success');
    setTimeout(() => document.getElementById('merge-progress').classList.add('hidden'), 2500);
  } catch (e) { toast('خطأ في الدمج: ' + e.message, 'error'); }
}

/* ══════════════════════════════════════════════
   SPLIT
   ══════════════════════════════════════════════ */
let splitFileData = null;

async function splitLoad(input) {
  const f = input.files[0]; if (!f) return;
  if (!await validatePdf(f)) return;
  splitFileData = f;
  const bytes = await readFileBytes(f);
  const { PDFDocument } = PDFLib;
  const doc = await PDFDocument.load(bytes);
  document.getElementById('split-ui').classList.remove('hidden');
  await renderPreview(bytes, 'split-preview', f.name, doc.getPageCount(), f.size);
  toast(`تم التحميل — ${doc.getPageCount()} صفحة`);
}
function splitModeChange() {
  const mode = document.getElementById('split-mode').value;
  document.getElementById('split-range-row').classList.toggle('hidden', mode !== 'range');
  document.getElementById('split-every-row').classList.toggle('hidden', mode !== 'every');
}
async function splitPdf() {
  if (!splitFileData) return;
  const mode = document.getElementById('split-mode').value;
  const { PDFDocument } = PDFLib;
  const bytes = await readFileBytes(splitFileData);
  const src = await PDFDocument.load(bytes);
  const total = src.getPageCount();

  /* ── Range mode: selected pages + remaining pages ── */
  if (mode === 'range') {
    const selectedSet = new Set();
    document.getElementById('split-range').value.split(',').forEach(part => {
      part = part.trim();
      if (part.includes('-')) {
        const [a,b] = part.split('-').map(n => parseInt(n)-1);
        for (let i=a; i<=b && i<total; i++) if (i>=0) selectedSet.add(i);
      } else { const n=parseInt(part)-1; if (n>=0&&n<total) selectedSet.add(n); }
    });
    if (!selectedSet.size) return toast(currentLang==='ar'?'لا توجد صفحات للتقسيم':'No pages to split','error');
    const selIdxs = [...selectedSet].sort((a,b)=>a-b);
    const remIdxs = Array.from({length:total},(_,i)=>i).filter(i=>!selectedSet.has(i));
    let fileName;
    try { fileName = await showSaveDialog('ملف-مقسوم', remIdxs.length ? '.zip' : '.pdf'); } catch { return; }
    try {
      const part1 = await PDFDocument.create();
      const pages1 = await part1.copyPages(src, selIdxs);
      pages1.forEach(p => part1.addPage(p));
      if (!remIdxs.length) {
        download(await part1.save(), fileName);
      } else {
        const zip = new JSZip();
        zip.file('part-1-selected.pdf', await part1.save());
        const part2 = await PDFDocument.create();
        const pages2 = await part2.copyPages(src, remIdxs);
        pages2.forEach(p => part2.addPage(p));
        zip.file('part-2-remaining.pdf', await part2.save());
        downloadBlob(await zip.generateAsync({type:'blob'}), fileName);
      }
      toast(currentLang==='ar'
        ? `تم الحفظ — جزء 1 (${selIdxs.length} ص) + جزء 2 (${remIdxs.length} ص) ✓`
        : `Saved — Part 1 (${selIdxs.length} p) + Part 2 (${remIdxs.length} p) ✓`, 'success');
    } catch(e) { toast('خطأ: '+e.message,'error'); }
    return;
  }

  /* ── All / Every-N modes ── */
  let groups = [];
  if (mode === 'all') {
    groups = Array.from({ length: total }, (_, i) => [i]);
  } else {
    const n = parseInt(document.getElementById('split-every-n').value)||2;
    for (let i=0; i<total; i+=n) groups.push(Array.from({length:Math.min(n,total-i)},(_,j)=>i+j));
  }
  if (!groups.length) return toast(currentLang==='ar'?'لا توجد صفحات للتقسيم':'No pages to split','error');
  const ext = groups.length === 1 ? '.pdf' : '.zip';
  let fileName;
  try { fileName = await showSaveDialog('ملف-مقسوم', ext); } catch { return; }
  try {
    if (groups.length === 1) {
      const part = await PDFDocument.create();
      const pages = await part.copyPages(src, groups[0]);
      pages.forEach(p => part.addPage(p));
      download(await part.save(), fileName);
    } else {
      const zip = new JSZip();
      for (let i=0; i<groups.length; i++) {
        const part = await PDFDocument.create();
        const pages = await part.copyPages(src, groups[i]);
        pages.forEach(p => part.addPage(p));
        zip.file(`part-${i+1}.pdf`, await part.save());
      }
      downloadBlob(await zip.generateAsync({type:'blob'}), fileName);
    }
    toast(currentLang==='ar'?`تم تقسيم الملف إلى ${groups.length} جزء ✓`:`Split into ${groups.length} parts ✓`,'success');
  } catch (e) { toast('خطأ: ' + e.message, 'error'); }
}

/* ══════════════════════════════════════════════
   ROTATE
   ══════════════════════════════════════════════ */
let rotateFileData = null;

async function rotateLoad(input) {
  const f = input.files[0]; if (!f) return;
  if (!await validatePdf(f)) return;
  rotateFileData = f; _rotateAccumulated = 0;
  const bytes = await readFileBytes(f);
  document.getElementById('rotate-ui').classList.remove('hidden');
  await renderPreview(bytes, 'rotate-preview', f.name, null, f.size);
  const btn = document.getElementById('rotate-apply-btn');
  if (btn) btn.disabled = true;
  toast('تم التحميل — انقر زاوية الدوران وشاهد المعاينة قبل التطبيق');
}
async function rotatePdf(angle) {
  if (!rotateFileData) return;
  const { PDFDocument, degrees } = PDFLib;
  const bytes = await readFileBytes(rotateFileData);
  const doc = await PDFDocument.load(bytes);
  const scope = document.getElementById('rotate-scope').value;
  doc.getPages().forEach((p,i) => {
    if (scope==='all'||(scope==='odd'&&i%2===0)||(scope==='even'&&i%2===1))
      p.setRotation(degrees((p.getRotation().angle+angle)%360));
  });
  let fileName;
  try { fileName = await showSaveDialog('ملف-مدور', '.pdf'); } catch { return; }
  download(await doc.save(), fileName);
  toast('تم التدوير وتنزيل الملف ✓', 'success');
}

/* ══════════════════════════════════════════════
   DELETE PAGES
   ══════════════════════════════════════════════ */
let delFileData = null, delTotal = 0;

async function delLoad(input) {
  const f = input.files[0]; if (!f) return;
  if (!await validatePdf(f)) return;
  delFileData = f; delSelectedPages.clear();

  /* Read two independent copies — PDFLib and pdfjsLib each consume the buffer */
  const bytesA = await readFileBytes(f);
  const bytesB = await readFileBytes(f);

  const doc = await PDFLib.PDFDocument.load(bytesA);
  delTotal = doc.getPageCount();
  document.getElementById('del-total').textContent = `إجمالي الصفحات: ${delTotal}`;
  document.getElementById('del-pages').value = '';
  document.getElementById('del-ui').classList.remove('hidden');
  await renderPreview(bytesA.slice(), 'del-preview', f.name, delTotal, f.size);

  /* Render ALL pages as clickable thumbnails */
  const grid   = document.getElementById('del-thumbs');
  grid.innerHTML = '';
  const hint = document.createElement('p');
  hint.style.cssText = 'font-size:12px;color:#64748b;margin-bottom:8px;width:100%';
  hint.textContent   = 'اضغط على الصفحة لتحديدها للحذف (تتلوّن باللون الأحمر)';
  grid.appendChild(hint);

  const pdfDoc = await pdfGetDocument({ data: bytesB }, 'thumbsB').promise;
  for (let i = 1; i <= delTotal; i++) {
    const page = await pdfDoc.getPage(i);
    const vp   = page.getViewport({ scale: 0.22 });
    const c    = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
    const ctx  = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0,0,c.width,c.height);
    await page.render({ canvas: c, canvasContext: ctx, viewport: vp }).promise;
    const label = document.createElement('div'); label.className='thumb-num'; label.textContent=`صفحة ${i}`;
    const card  = document.createElement('div');
    card.className = 'thumb-card'; card.dataset.page = i; card.style.cursor = 'pointer';
    card.appendChild(c); card.appendChild(label);
    card.addEventListener('click', () => {
      if (delSelectedPages.has(i)) {
        delSelectedPages.delete(i);
        card.style.outline = ''; card.style.boxShadow = ''; card.style.opacity = '';
      } else {
        delSelectedPages.add(i);
        card.style.outline = '2px solid #ef4444';
        card.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.25)';
        card.style.opacity = '0.65';
      }
      document.getElementById('del-pages').value = [...delSelectedPages].sort((a,b)=>a-b).join(', ');
    });
    grid.appendChild(card);
  }
}
async function deletePages() {
  if (!delFileData) return;
  const { PDFDocument } = PDFLib;
  const bytes = await readFileBytes(delFileData);
  const doc = await PDFDocument.load(bytes);
  const toDelete = parsePageRanges(document.getElementById('del-pages').value, delTotal);
  if (!toDelete.length) return toast('أدخل أرقام الصفحات للحذف', 'error');
  const keep = Array.from({length:delTotal},(_,i)=>i+1).filter(n=>!toDelete.includes(n));
  if (!keep.length) return toast('لا يمكن حذف جميع الصفحات', 'error');
  const out = await PDFDocument.create();
  const pages = await out.copyPages(doc, keep.map(n=>n-1));
  pages.forEach(p => out.addPage(p));
  let fileName;
  try { fileName = await showSaveDialog('ملف-محذوف-صفحات', '.pdf'); } catch { return; }
  download(await out.save(), fileName);
  toast(`تم حذف ${toDelete.length} صفحة ✓`, 'success');
}

/* ══════════════════════════════════════════════
   EXTRACT PAGES
   ══════════════════════════════════════════════ */
let extFileData = null, extTotal = 0;

async function extLoad(input) {
  const f = input.files[0]; if (!f) return;
  if (!await validatePdf(f)) return;
  extFileData = f;

  const bytesA = await readFileBytes(f);
  const bytesB = await readFileBytes(f);

  const doc = await PDFLib.PDFDocument.load(bytesA);
  extTotal = doc.getPageCount();
  document.getElementById('ext-total').textContent = `إجمالي الصفحات: ${extTotal}`;
  document.getElementById('ext-ui').classList.remove('hidden');
  await renderPreview(bytesA.slice(), 'ext-preview', f.name, extTotal, f.size);

  /* Render ALL pages as clickable thumbnails */
  const extSelPages = window._extSelPages = new Set();
  const grid = document.getElementById('ext-thumbs');
  if (!grid) return;
  grid.innerHTML = '';
  const hint = document.createElement('p');
  hint.style.cssText = 'font-size:12px;color:#64748b;margin-bottom:8px;width:100%';
  hint.textContent   = 'اضغط على الصفحة لتحديدها للاستخراج (تتلوّن باللون الأزرق)';
  grid.appendChild(hint);

  const pdfDoc = await pdfGetDocument({ data: bytesB }, 'thumbsB').promise;
  for (let i = 1; i <= extTotal; i++) {
    const page = await pdfDoc.getPage(i);
    const vp   = page.getViewport({ scale: 0.22 });
    const c    = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
    const ctx  = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0,0,c.width,c.height);
    await page.render({ canvas: c, canvasContext: ctx, viewport: vp }).promise;
    const label = document.createElement('div'); label.className='thumb-num'; label.textContent=`صفحة ${i}`;
    const card  = document.createElement('div');
    card.className = 'thumb-card'; card.dataset.page = i; card.style.cursor = 'pointer';
    card.appendChild(c); card.appendChild(label);
    card.addEventListener('click', () => {
      if (extSelPages.has(i)) {
        extSelPages.delete(i);
        card.style.outline = ''; card.style.boxShadow = ''; card.style.opacity = '';
      } else {
        extSelPages.add(i);
        card.style.outline = '2px solid #1a56db';
        card.style.boxShadow = '0 0 0 3px rgba(26,86,219,0.25)';
        card.style.opacity = '0.75';
      }
      document.getElementById('ext-pages').value = [...extSelPages].sort((a,b)=>a-b).join(', ');
    });
    grid.appendChild(card);
  }
}
async function extractPages() {
  if (!extFileData) return;
  const { PDFDocument } = PDFLib;
  const bytes = await readFileBytes(extFileData);
  const doc = await PDFDocument.load(bytes);
  const toExtract = parsePageRanges(document.getElementById('ext-pages').value, extTotal);
  if (!toExtract.length) return toast('أدخل أرقام الصفحات للاستخراج', 'error');
  const out = await PDFDocument.create();
  const pages = await out.copyPages(doc, toExtract.map(n=>n-1));
  pages.forEach(p => out.addPage(p));
  let fileName;
  try { fileName = await showSaveDialog('صفحات-مستخرجة', '.pdf'); } catch { return; }
  download(await out.save(), fileName);
  toast(`تم استخراج ${toExtract.length} صفحة ✓`, 'success');
}

/* ══════════════════════════════════════════════
   REORDER PAGES
   ══════════════════════════════════════════════ */
let reorderFileData = null;

async function reorderLoad(input) {
  const f = input.files[0]; if (!f) return;
  if (!await validatePdf(f)) return;
  reorderFileData = f;
  const bytesA = await readFileBytes(f);
  const bytesB = await readFileBytes(f);
  const pdfDoc = await pdfGetDocument({ data: bytesA }, 'thumbsA').promise;
  await renderPreview(bytesB, 'reorder-preview', f.name, pdfDoc.numPages, f.size);
  const grid = document.getElementById('reorder-thumbs');
  grid.innerHTML = '';
  for (let i=1; i<=pdfDoc.numPages; i++) {
    const page = await pdfDoc.getPage(i);
    const vp = page.getViewport({ scale: 0.28 });
    const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
    const rctx = c.getContext('2d'); rctx.fillStyle = '#fff'; rctx.fillRect(0,0,c.width,c.height);
    await page.render({ canvas: c, canvasContext: rctx, viewport: vp }).promise;
    const label = document.createElement('div'); label.className='thumb-num'; label.textContent=`صفحة ${i}`;
    const card = document.createElement('div');
    card.className = 'thumb-card'; card.draggable = true; card.dataset.idx = i-1;
    card.appendChild(c); card.appendChild(label);
    card.dataset.orig = i-1; /* original 0-based page index — never changes */
    card.addEventListener('dragstart', e => {
      const fromPos = [...grid.children].indexOf(card);
      e.dataTransfer.setData('text/plain', fromPos); card.style.opacity='.5';
    });
    card.addEventListener('dragend', () => card.style.opacity='1');
    card.addEventListener('dragover', e => { e.preventDefault(); card.style.boxShadow='0 0 0 2px #4d7c0f'; });
    card.addEventListener('dragleave', () => card.style.boxShadow='');
    card.addEventListener('drop', e => {
      e.preventDefault(); card.style.boxShadow='';
      const from = parseInt(e.dataTransfer.getData('text/plain'));
      const to   = [...grid.children].indexOf(card);
      if (from===to) return;
      const cards = [...grid.children];
      if (from<to) grid.insertBefore(cards[from], cards[to].nextSibling);
      else         grid.insertBefore(cards[from], cards[to]);
    });
    grid.appendChild(card);
  }
  document.getElementById('reorder-ui').classList.remove('hidden');
  toast(`تم التحميل — ${pdfDoc.numPages} صفحة. اسحب لإعادة الترتيب`);
}
async function reorderSave() {
  if (!reorderFileData) return;
  const { PDFDocument } = PDFLib;
  const bytes = await readFileBytes(reorderFileData);
  const src = await PDFDocument.load(bytes);
  const grid = document.getElementById('reorder-thumbs');
  const finalOrder = [...grid.children].map(c => parseInt(c.dataset.orig));
  const out = await PDFDocument.create();
  const pages = await out.copyPages(src, finalOrder);
  pages.forEach(p => out.addPage(p));
  let fileName;
  try { fileName = await showSaveDialog('ملف-مرتب', '.pdf'); } catch { return; }
  download(await out.save(), fileName);
  toast('تم حفظ الترتيب الجديد ✓', 'success');
}

/* ══════════════════════════════════════════════
   PAGE NUMBERS
   ══════════════════════════════════════════════ */
let pnFileData = null;

async function pnLoad(input) {
  const f = input.files[0]; if (!f) return;
  if (!await validatePdf(f)) return;
  pnFileData = f;
  const bytes = await readFileBytes(f);
  document.getElementById('pn-ui').classList.remove('hidden');
  await renderPreview(bytes, 'pn-preview', f.name, null, f.size);
  pnUpdatePreview();
  toast('تم التحميل');
}
async function addPageNumbers() {
  if (!pnFileData) return;
  const { PDFDocument, rgb, StandardFonts } = PDFLib;
  const bytes = await readFileBytes(pnFileData);
  const doc = await PDFDocument.load(bytes);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const prefix = document.getElementById('pn-prefix').value;
  const pos = document.getElementById('pn-pos').value;
  const size = 11;
  doc.getPages().forEach((page,i) => {
    /* CropBox = المساحة المرئية فعليًا (نفس ما يعرضه pdf.js)؛ getSize() يقرأ MediaBox فقط */
    const cb = page.getCropBox(); const width = cb.width, height = cb.height;
    const label = prefix + (i + 1);
    const tw = font.widthOfTextAtSize(label, size);
    let x, y;
    if (pos==='bottom-center')      { x=width/2-tw/2; y=22; }
    else if (pos==='bottom-right')  { x=width-tw-22;  y=22; }
    else if (pos==='bottom-left')   { x=22;            y=22; }
    else                             { x=width/2-tw/2; y=height-28; }
    page.drawText(label, { x: x + cb.x, y: y + cb.y, size, font, color: rgb(.25,.25,.25) });
  });
  let fileName;
  try { fileName = await showSaveDialog('ملف-مرقم', '.pdf'); } catch { return; }
  download(await doc.save(), fileName);
  toast('تم إضافة الترقيم ✓', 'success');
}

/* ══════════════════════════════════════════════
   WATERMARK
   ══════════════════════════════════════════════ */
let wmFileData = null;

async function wmLoad(input) {
  const f = input.files[0]; if (!f) return;
  if (!await validatePdf(f)) return;
  wmFileData = f;
  const bytes = await readFileBytes(f);
  document.getElementById('wm-ui').classList.remove('hidden');
  await renderPreview(bytes, 'wm-preview', f.name, null, f.size);
  wmUpdatePreview();
  toast('تم التحميل');
}
/* Rasterise the watermark text onto a canvas and return PNG bytes.
   Using canvas avoids WinAnsi font encoding errors with Arabic/Unicode text. */
async function _wmRasterize(text, opacity, angleDeg, fSize, mode, pageW, pageH) {
  const sc  = 2; /* 2× for sharpness */
  const W   = Math.round(pageW * sc), H = Math.round(pageH * sc);
  const tc  = document.createElement('canvas'); tc.width = W; tc.height = H;
  const ctx = tc.getContext('2d');
  const fs  = fSize * sc;
  ctx.font        = `bold ${fs}px 'Segoe UI', Tahoma, Arial, sans-serif`;
  ctx.fillStyle   = '#808080';
  ctx.globalAlpha = opacity;
  ctx.textBaseline = 'middle';
  const tw = ctx.measureText(text).width;
  const rad = (-angleDeg * Math.PI) / 180;
  if (mode === 'center') {
    ctx.save(); ctx.translate(W/2, H/2); ctx.rotate(rad);
    ctx.fillText(text, -tw/2, 0); ctx.restore();
  } else {
    const xStep = Math.max(tw * 1.4, 80  * sc);
    const yStep = Math.max(fs  * 3,  60  * sc);
    for (let x = -W; x < W*2; x += xStep)
      for (let y = -H; y < H*2; y += yStep) {
        ctx.save(); ctx.translate(x + tw/2, y); ctx.rotate(rad);
        ctx.fillText(text, -tw/2, 0); ctx.restore();
      }
  }
  return new Promise(res => tc.toBlob(b => b.arrayBuffer().then(ab => res(new Uint8Array(ab))), 'image/png'));
}

async function applyWatermark() {
  if (!wmFileData) return toast('اختر ملف PDF أولاً', 'error');
  let fileName;
  try { fileName = await showSaveDialog('ملف-بعلامة-مائية', '.pdf'); } catch { return; }
  try {
    const { PDFDocument } = PDFLib;
    const bytes   = await readFileBytes(wmFileData);
    const doc     = await PDFDocument.load(bytes);
    const text    = document.getElementById('wm-text').value || 'WATERMARK';
    const opacity = parseInt(document.getElementById('wm-opacity').value) / 100;
    const angle   = parseInt(document.getElementById('wm-angle').value);
    const fSize   = parseInt(document.getElementById('wm-size').value);
    const mode    = document.getElementById('wm-mode').value;

    /* Rasterize once per unique page size */
    const imgCache = new Map();
    for (const page of doc.getPages()) {
      const cb = page.getCropBox(); const width = cb.width, height = cb.height;
      const key = `${Math.round(width)}x${Math.round(height)}`;
      if (!imgCache.has(key)) {
        const pngBytes = await _wmRasterize(text, opacity, angle, fSize, mode, width, height);
        imgCache.set(key, await doc.embedPng(pngBytes));
      }
      page.drawImage(imgCache.get(key), { x: cb.x, y: cb.y, width, height });
    }
    download(await doc.save(), fileName);
    toast('تمت إضافة العلامة المائية ✓', 'success');
  } catch(e) { toast('فشلت العملية: ' + e.message, 'error'); }
}

/* ══════════════════════════════════════════════
   PROTECT
   ══════════════════════════════════════════════ */
let protFileData = null;

async function protLoad(input) {
  const f = input.files[0]; if (!f) return;
  if (!await validatePdf(f)) return;
  protFileData = f;
  const bytes = await readFileBytes(f);
  document.getElementById('prot-ui').classList.remove('hidden');
  await renderPreview(bytes, 'prot-preview', f.name, null, f.size);
  toast('تم التحميل');
}
async function protectPdf() {
  if (!protFileData) return;
  const pass = document.getElementById('prot-pass').value;
  if (!pass) return toast('أدخل كلمة مرور', 'error');
  const owner = document.getElementById('prot-owner').value || '';   /* empty → random owner password */
  if (typeof DwePdfCrypt === 'undefined') return toast('مكتبة التشفير غير متوفرة', 'error');
  const bytes = await readFileBytes(protFileData);
  let fileName;
  try { fileName = await showSaveDialog('ملف-محمي', '.pdf'); } catch { return; }
  try {
    /* AES-256 (PDF 2.0, V5/R6) via WebCrypto. Never hand out the file before proving it round-trips. */
    const out = await DwePdfCrypt.encryptAES256(bytes, pass, owner);
    const check = await DwePdfCrypt.decryptPDF(out.slice(), pass);
    const [n0, n1] = await Promise.all([PDFLib.PDFDocument.load(bytes.slice()), PDFLib.PDFDocument.load(check)]).then(d => d.map(x => x.getPageCount()));
    if (n0 !== n1) throw new Error('verification failed');
    download(out, fileName);
    toast('تم تشفير الملف (AES-256) ✓', 'success');
  } catch (e) {
    console.error('protectPdf', e);
    const m = String(e && e.message || e);
    toast(/encrypt/i.test(m) && /PDFDocument|Encrypted/i.test(m) ? 'هذا الملف محمي مسبقاً — فك حمايته أولاً' : 'فشل تشفير الملف', 'error');
  }
}

/* ══════════════════════════════════════════════
   UNLOCK
   ══════════════════════════════════════════════ */
let unlockFileData = null;

async function unlockLoad(input) {
  const f = input.files[0]; if (!f) return;
  if (!await validatePdf(f)) return;
  unlockFileData = f;
  const bytes = await readFileBytes(f);
  document.getElementById('unlock-ui').classList.remove('hidden');
  await renderPreview(bytes, 'unlock-preview', f.name, null, f.size);
  toast('تم التحميل — أدخل كلمة المرور لفك الحماية');
}
async function unlockPdf() {
  if (!unlockFileData) return;
  const pass = document.getElementById('unlock-pass').value;
  if (!pass) return toast('أدخل كلمة المرور', 'error');
  const bytes = await readFileBytes(unlockFileData);
  let out;
  try {
    out = await DwePdfCrypt.decryptPDF(bytes, pass);   /* RC4-40/128, AES-128, AES-256 */
  } catch (e) {
    const m = String(e && e.message || e);
    if (m !== 'WRONG_PASSWORD' && m !== 'NOT_ENCRYPTED') console.error('unlockPdf', e);
    if (m === 'WRONG_PASSWORD') return toast('كلمة المرور غير صحيحة', 'error');
    if (m === 'NOT_ENCRYPTED') return toast('هذا الملف غير محمي بكلمة مرور', 'error');
    if (/UNSUPPORTED/.test(m)) return toast('نوع التشفير في هذا الملف غير مدعوم', 'error');
    return toast('تعذّر فك حماية الملف — قد يكون تالفاً', 'error');
  }
  let fileName;
  try { fileName = await showSaveDialog('ملف-غير-محمي', '.pdf'); } catch { return; }
  download(out, fileName);
  toast('تم فك الحماية ✓', 'success');
}

/* ══════════════════════════════════════════════
   COMPRESS
   ══════════════════════════════════════════════ */
let compFileData = null;

async function compLoad(input) {
  const f = input.files[0]; if (!f) return;
  if (!await validatePdf(f)) return;
  compFileData = f;
  const bytes = await readFileBytes(f);
  document.getElementById('comp-info').textContent = `الحجم الأصلي: ${fmtBytes(f.size)}`;
  document.getElementById('comp-ui').classList.remove('hidden');
  await renderPreview(bytes, 'comp-preview', f.name, null, f.size);
  toast(`تم التحميل — ${fmtBytes(f.size)}`);
}
async function compressPdf() {
  if (!compFileData) return;
  const level = document.getElementById('comp-level').value;
  const { PDFDocument } = PDFLib;

  /* ── Heavy: rasterise each page to JPEG ── */
  if (level === 'heavy') {
    const bytesA = await readFileBytes(compFileData);
    const pdfjs  = await pdfGetDocument({ data: bytesA }, 'thumbsC').promise;
    const out    = await PDFDocument.create();
    const scale  = 1.0;
    for (let i = 1; i <= pdfjs.numPages; i++) {
      const page = await pdfjs.getPage(i);
      const vp   = page.getViewport({ scale });
      const c    = document.createElement('canvas');
      c.width = vp.width; c.height = vp.height;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
      await page.render({ canvas: c, canvasContext: ctx, viewport: vp }).promise;
      const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.60));
      const arr  = new Uint8Array(await blob.arrayBuffer());
      const img  = await out.embedJpg(arr);
      const pdfW = vp.width  / scale;
      const pdfH = vp.height / scale;
      const pg   = out.addPage([pdfW, pdfH]);
      pg.drawImage(img, { x: 0, y: 0, width: pdfW, height: pdfH });
    }
    const outBytes = await out.save({ useObjectStreams: true });
    const origSize = compFileData.size;
    /* The strongest level flattens pages to images: for text-based/already-small PDFs this makes the file
       LARGER and removes selectable text — never hand the user a bigger file as a "compressed" one. */
    if (outBytes.length >= origSize) {
      document.getElementById('comp-info').innerHTML =
        `${currentLang==='ar'?'الحجم الأصلي':'Original'}: <strong>${fmtBytes(origSize)}</strong> &rarr; ${currentLang==='ar'?'الضغط الأقوى سيعطي':'Maximum would give'}: <strong>${fmtBytes(outBytes.length)}</strong>`;
      toast(currentLang==='ar'?'لم يُحفظ الملف: الضغط الأقوى سيزيد الحجم (الملف نصّي أو مضغوط أصلاً). جرّب «خفيف» أو «متوسط».':'Not saved: maximum compression would make this file larger (text-based or already small). Try Light or Medium.', 'error');
      return;
    }
    const reduction = Math.max(0, Math.round((1 - outBytes.length / origSize) * 100));
    let fileName;
    try { fileName = await showSaveDialog('ملف-مضغوط', '.pdf'); } catch { return; }
    download(outBytes, fileName);
    document.getElementById('comp-info').innerHTML =
      `${currentLang==='ar'?'الحجم الأصلي':'Original'}: <strong>${fmtBytes(origSize)}</strong> &larr; ${currentLang==='ar'?'بعد الضغط':'After'}: <strong>${fmtBytes(outBytes.length)}</strong>&ensp;(${reduction}%)`;
    toast(currentLang==='ar'?`تم الضغط — تقليص ${reduction}% ✓`:`Compressed — ${reduction}% reduction ✓`, 'success');
    return;
  }

  /* ── Light / Medium ── */
  const bytes = await readFileBytes(compFileData);
  const doc = await PDFDocument.load(bytes);
  doc.setTitle(''); doc.setAuthor(''); doc.setSubject('');
  doc.setKeywords([]); doc.setProducer(''); doc.setCreator('');
  const saveOpts = level === 'medium' ? { useObjectStreams: true } : {};
  const out = await doc.save(saveOpts);
  const reduction = Math.max(0, Math.round((1 - out.length / bytes.length) * 100));
  let fileName;
  try { fileName = await showSaveDialog('ملف-مضغوط', '.pdf'); } catch { return; }
  download(out, fileName);
  document.getElementById('comp-info').innerHTML =
    `${currentLang==='ar'?'الحجم الأصلي':'Original'}: <strong>${fmtBytes(bytes.length)}</strong> &larr; ${currentLang==='ar'?'بعد الضغط':'After'}: <strong>${fmtBytes(out.length)}</strong>&ensp;(${reduction}%)`;
  toast(currentLang==='ar'?`تم الضغط — تقليص ${reduction}% ✓`:`Compressed — ${reduction}% reduction ✓`, 'success');
}

/* ══════════════════════════════════════════════
   EDITOR
   ══════════════════════════════════════════════ */
let delSelectedPages = new Set(); /* pages marked for deletion via thumbnail clicks */
let editFile = null, editPdfDoc = null, editCurrentPage = 1;
let editTool = 'select', editColor = '#1a56db', editFontSize = 18;
let editFontFamily = "'Segoe UI',Tahoma,Arial,sans-serif"; /* current font family */
let editAnnotations = [], editHistory = [[]], editHistoryIdx = 0;
let editIsDrawing = false, editCurrentPts = [];
let editDragging = null, editDragOffset = {x:0,y:0}, editDragHappened = false;
let editSignDataUrl = null;
let editSelectedId = null;
/* resize handle state — tracks corner-drag for text/signature resizing */
let editResizing = null; /* { id, startX, startY, origW, origH, origFontSize } */
/* custom loaded fonts: name → dataUrl */
const _customFonts = {};

const getMainCanvas = () => document.getElementById('edit-main-canvas');
const getAnnCanvas  = () => document.getElementById('edit-ann-canvas');
const getOverlays   = () => document.getElementById('edit-overlays');

let _editResizeTimer = 0, _editResizeLastW = -1, _editResizeObserver = null;
let _pageNaturalDims = {}; /* pageNum -> {w,h} in PDF points (scale:1) — constant per page */

/* ── Scale-independent coordinate helpers ─────────────────────────
   Every annotation's position/size (x, y, w, h, rect, points) is stored
   as a FRACTION (0..1) of the page's natural size, NOT as canvas pixels.
   A fraction never needs "rescaling" when the canvas is re-rendered at a
   different zoom/resolution (window resize, mobile rotation, sidebar
   width change, etc.) — multiplying it by whatever the CURRENT canvas
   size happens to be always gives the right pixel position. This is
   what previously caused text/signatures/redactions to drift: their
   position was stored in pixels *at one particular resolution* and had
   to be manually rescaled every time that resolution changed.
   font size is the one exception: it is stored directly in PDF points
   (also scale-independent — a 14pt font is 14pt regardless of zoom). */
function fracToCanvasPx(frac, canvasDim) { return frac * canvasDim; }
function canvasPxToFrac(px, canvasDim)   { return canvasDim > 0 ? px / canvasDim : 0; }

async function waitEditorCanvasReady(maxMs = 2500) {
  const area = document.getElementById('edit-canvas-area');
  const t0 = Date.now();
  while (Date.now() - t0 < maxMs) {
    if (area && area.clientWidth >= 48) return;
    await new Promise(r => requestAnimationFrame(r));
  }
}

function mountEditResizeObserver() {
  const el = document.getElementById('edit-canvas-area');
  if (!el || typeof ResizeObserver === 'undefined') return;
  if (_editResizeObserver) { _editResizeObserver.disconnect(); _editResizeObserver = null; }
  _editResizeLastW = -1;
  _editResizeObserver = new ResizeObserver(entries => {
    if (!editPdfDoc) return;
    const w = entries[0] && entries[0].contentRect ? entries[0].contentRect.width : el.clientWidth;
    if (w < 48) return;
    if (_editResizeLastW >= 0 && Math.abs(w - _editResizeLastW) < 16) return;
    _editResizeLastW = w;
    clearTimeout(_editResizeTimer);
    _editResizeTimer = setTimeout(() => { renderPage(editCurrentPage).catch(() => {}); }, 160);
  });
  _editResizeObserver.observe(el);
}

/* ── Layers panel — lists every text/signature/highlight/redact/drawing
   across the whole document so the user can find, select, move or
   change any element even after adding several of them. ── */
function renderLayersPanel() {
  const list = document.getElementById('edit-layers-list');
  if (!list) return;
  if (!editAnnotations.length) {
    list.innerHTML = '<div class="edit-layers-empty">لا توجد عناصر مضافة بعد</div>';
    return;
  }
  const byPage = {};
  editAnnotations.forEach(a => { (byPage[a.pageNum] = byPage[a.pageNum] || []).push(a); });
  const pages = Object.keys(byPage).map(Number).sort((a,b)=>a-b);
  const iconFor = t => ({
    text:'ico-text', signature:'ico-pen-nib', draw:'ico-pencil',
    highlight:'ico-highlight', redact:'ico-redact'
  }[t] || 'ico-layers');
  const labelFor = a => {
    if (a.type==='text')      return a.cover ? (a.text ? `تعديل نص: ${a.text.slice(0,14)}${a.text.length>14?'…':''}` : 'نص محذوف') : (a.text ? `نص: ${a.text.slice(0,16)}${a.text.length>16?'…':''}` : 'نص');
    if (a.type==='signature') return 'توقيع';
    if (a.type==='highlight') return 'تظليل';
    if (a.type==='redact')    return 'تنقيح (حذف نهائي)';
    if (a.type==='draw')      return 'رسم حر';
    return a.type;
  };
  list.innerHTML = '';
  pages.forEach(pn => {
    const hdr = document.createElement('div');
    hdr.className = 'layer-page-hdr';
    hdr.textContent = `صفحة ${pn}`;
    list.appendChild(hdr);
    byPage[pn].forEach(ann => {
      const row = document.createElement('div');
      row.className = 'layer-item' + (ann.id===editSelectedId ? ' active' : '');
      row.innerHTML =
        `<svg class="layer-icon"><use href="#${iconFor(ann.type)}"/></svg>`+
        `<span class="layer-label">${escHtml(labelFor(ann))}</span>`+
        `<svg class="layer-del" title="حذف"><use href="#ico-trash"/></svg>`;
      row.addEventListener('click', e => {
        if (e.target.closest('.layer-del')) {
          editAnnotations = editAnnotations.filter(x=>x.id!==ann.id);
          if (editSelectedId===ann.id) editSelectedId=null;
          redrawStrokes(); pushHistory(); renderOverlays(); renderLayersPanel();
          return;
        }
        editSelectedId = ann.id;
        if (editCurrentPage !== ann.pageNum) {
          editCurrentPage = ann.pageNum;
          document.querySelectorAll('#edit-thumbs .thumb-card')
            .forEach(x => x.classList.toggle('active', x.dataset.page == ann.pageNum));
          renderPage(ann.pageNum).then(() => { renderOverlays(); renderLayersPanel(); });
        } else {
          renderOverlays(); renderLayersPanel();
        }
      });
      list.appendChild(row);
    });
  });
}

async function editLoad(input) {
  const f = input.files[0]; if (!f) return;
  await editLoadFile(f);
}
async function editLoadFile(f) {
  if (!await validatePdf(f)) return;
  editFile = f; editAnnotations = []; editHistory = [[]]; editHistoryIdx = 0; editCurrentPage = 1;
  const bytes = await readFileBytes(f);
  editPdfDoc = await pdfGetDocument({ data: bytes }, 'edit').promise;
  document.getElementById('edit-drop-area').style.display = 'none';
  document.getElementById('edit-ui').classList.remove('hidden');
  mountEditResizeObserver();
  await buildThumbs();
  await waitEditorCanvasReady();
  await renderPage(1);
  toast(`تم فتح الملف — ${editPdfDoc.numPages} صفحة`);
}

async function buildThumbs() {
  const tc = document.getElementById('edit-thumbs'); tc.innerHTML='';
  for (let i=1; i<=editPdfDoc.numPages; i++) {
    const page = await editPdfDoc.getPage(i);
    const vp = page.getViewport({scale:0.16});
    const c = document.createElement('canvas'); c.width=vp.width; c.height=vp.height;
    await page.render({canvas:c,canvasContext:c.getContext('2d'),viewport:vp}).promise;
    const card = document.createElement('div');
    card.className='thumb-card'+(i===1?' active':'');
    card.dataset.page=i; card.appendChild(c);
    const num = document.createElement('div');
    num.className = 'thumb-num';
    num.textContent = String(i);
    card.appendChild(num);
    card.onclick=()=>{
      editCurrentPage=i; renderPage(i);
      tc.querySelectorAll('.thumb-card').forEach(x=>x.classList.toggle('active',x.dataset.page==i));
    };
    tc.appendChild(card);
  }
}

let _editRenderTask = null;
async function renderPage(pageNum) {
  const page = await editPdfDoc.getPage(pageNum);
  const area = document.getElementById('edit-canvas-area');
  /* Wait for layout so clientWidth is not 0 (otherwise scale → 0 → broken glyphs). */
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const natW = page.getViewport({ scale: 1 }).width;
  const natH = page.getViewport({ scale: 1 }).height;
  const avail = Math.max((area && area.clientWidth) ? area.clientWidth : 0, 280) - 36;
  let rawScale = avail / natW;
  if (isMobileDevice) {
    /* On touch/mobile, also fit the available height so the whole page is
       visible without needing to scroll while drawing/dragging (the canvas
       has touch-action:none, so scrolling over it is otherwise blocked). */
    const availH = Math.max((area && area.clientHeight) ? area.clientHeight : 0, 280) - 24;
    rawScale = Math.min(rawScale, availH / natH);
  }
  const scale = Math.max(0.12, Math.min(rawScale, 2.2, 1400 / natW));
  const vp = page.getViewport({ scale });
  const mc = getMainCanvas(), ac = getAnnCanvas();

  /* pdf.js ≥ 4 forbids two render() calls on one canvas: cancel any in-flight render first. */
  if (_editRenderTask) {
    const prev = _editRenderTask; _editRenderTask = null;
    try { prev.cancel(); } catch (_) {}
    try { await prev.promise; } catch (_) {}
  }

  mc.width=ac.width=vp.width; mc.height=ac.height=vp.height;
  _pageNaturalDims[pageNum] = { w: natW, h: natH };
  const ctx = mc.getContext('2d'); ctx.fillStyle='#fff'; ctx.fillRect(0,0,vp.width,vp.height);
  try {
    const task = page.render({canvas:mc, canvasContext:ctx, viewport:vp});
    _editRenderTask = task;
    await task.promise;
    if (_editRenderTask === task) _editRenderTask = null;
  } catch (e) {
    if (e && e.name === 'RenderingCancelledException') return;   /* superseded by a newer render */
    console.error('PDF.js render (editor)', e);
    toast('فشل رسم الصفحة: ' + (e && e.message ? e.message : String(e)), 'error');
    return;
  }
  getOverlays().style.width=vp.width+'px'; getOverlays().style.height=vp.height+'px';
  redrawStrokes(); renderOverlays(); renderLayersPanel(); setupCanvasEvents();
  if (typeof onEditorPageRendered==='function') onEditorPageRendered();
}

function redrawStrokes() {
  const ac = getAnnCanvas(); if (!ac) return;
  const ctx = ac.getContext('2d'); ctx.clearRect(0,0,ac.width,ac.height);
  editAnnotations.filter(a=>(a.type==='draw'||a.type==='highlight'||a.type==='redact')&&a.pageNum===editCurrentPage)
    .forEach(ann=>{
      ctx.save();
      if (ann.type==='redact' && ann.rect) {
        ctx.globalAlpha = 1;
        ctx.fillStyle = ann.color;
        ctx.fillRect(ann.rect.x*ac.width, ann.rect.y*ac.height, ann.rect.w*ac.width, ann.rect.h*ac.height);
      } else if (ann.type==='highlight') {
        ctx.globalAlpha = 0.35;
        if (ann.rect) {
          /* rectangle highlight */
          ctx.fillStyle = ann.color;
          ctx.fillRect(ann.rect.x*ac.width, ann.rect.y*ac.height, ann.rect.w*ac.width, ann.rect.h*ac.height);
        } else if (ann.points?.length >= 2) {
          /* legacy freehand highlight */
          ctx.lineCap='round'; ctx.lineJoin='round'; ctx.lineWidth=20;
          ctx.strokeStyle=ann.color; ctx.beginPath();
          ctx.moveTo(ann.points[0].x*ac.width,ann.points[0].y*ac.height);
          ann.points.slice(1).forEach(p=>ctx.lineTo(p.x*ac.width,p.y*ac.height));
          ctx.stroke();
        }
      } else if (ann.points?.length >= 2) {
        ctx.lineCap='round'; ctx.lineJoin='round'; ctx.lineWidth=2.5;
        ctx.strokeStyle=ann.color; ctx.beginPath();
        ctx.moveTo(ann.points[0].x*ac.width,ann.points[0].y*ac.height);
        ann.points.slice(1).forEach(p=>ctx.lineTo(p.x*ac.width,p.y*ac.height));
        ctx.stroke();
      }
      ctx.restore();
    });
}

/* Resize handle (bottom-right corner) for a highlight/redact rectangle —
   lets the user fine-tune coverage after drawing it, instead of having
   to delete and redraw the whole box to fix an imprecise size. */
function makeRectResizeHandle(ann) {
  const rh = document.createElement('div');
  rh.style.cssText=
    'position:absolute;bottom:-6px;right:-6px;width:14px;height:14px;'+
    'background:#1a56db;border:2px solid #fff;border-radius:3px;cursor:se-resize;'+
    'z-index:30;box-shadow:0 1px 4px rgba(0,0,0,.3);touch-action:none;';
  rh.title='اسحب لتغيير الحجم';
  rh.addEventListener('pointerdown', e => {
    e.stopPropagation(); e.preventDefault();
    editResizing = {
      id: ann.id,
      startX: e.clientX,
      startY: e.clientY,
      origW: ann.rect.w,
      origH: ann.rect.h,
      type: 'rect'
    };
  });
  return rh;
}

function renderOverlays() {
  const ov = getOverlays(); if (!ov) return; ov.innerHTML='';
  const ac = getAnnCanvas(); if (!ac) return;
  const r = ac.getBoundingClientRect();
  const sx=r.width/ac.width, sy=r.height/ac.height;
  /* scale = canvas pixels per PDF point, at the CURRENT zoom level for this page */
  const nat = _pageNaturalDims[editCurrentPage];
  const pageScale = nat && nat.w > 0 ? ac.width / nat.w : 1;

  /* click on blank canvas area → deselect */
  ov.onclick = e => { if (e.target===ov){ editSelectedId=null; renderOverlays(); } };

  /* أغطية النص الأصلي (تحرير النص الموجود) تُرسم تحت العناصر */
  editAnnotations.filter(a=>a.type==='text' && a.cover && a.pageNum===editCurrentPage).forEach(a=>{
    const cv=document.createElement('div'), c=a.cover;
    cv.style.cssText=`position:absolute;pointer-events:none;left:${c.x*ac.width*sx}px;top:${c.y*ac.height*sy}px;`+
      `width:${c.w*ac.width*sx}px;height:${c.h*ac.height*sy}px;background:${c.color};`;
    ov.appendChild(cv);
  });
  editAnnotations
    .filter(a=>a.pageNum===editCurrentPage &&
      (a.type==='text'||a.type==='signature'||((a.type==='highlight'||a.type==='redact')&&a.rect)))
    .forEach(ann=>{
      const sel = ann.id===editSelectedId;
      const el  = document.createElement('div');
      const ff  = ann.fontFamily || "'Segoe UI',Tahoma,Arial,sans-serif";
      /* fraction (0..1) → canvas px → CSS px, for this annotation's box */
      const left   = ann.x!=null ? ann.x*ac.width*sx : 0;
      const top    = ann.y!=null ? ann.y*ac.height*sy : 0;

      if (ann.type==='highlight' && ann.rect) {
        el.style.cssText=
          `position:absolute;pointer-events:auto;box-sizing:border-box;`+
          `left:${ann.rect.x*ac.width*sx}px;top:${ann.rect.y*ac.height*sy}px;`+
          `width:${ann.rect.w*ac.width*sx}px;height:${ann.rect.h*ac.height*sy}px;`+
          `background:${ann.color};opacity:0.38;border-radius:2px;`+
          `cursor:${editTool==='select'?'move':'default'};`+
          `outline:${sel?'2px solid #1a56db':'none'};`;
        if (sel) el.appendChild(makeRectResizeHandle(ann));

      } else if (ann.type==='redact' && ann.rect) {
        el.style.cssText=
          `position:absolute;pointer-events:auto;box-sizing:border-box;`+
          `left:${ann.rect.x*ac.width*sx}px;top:${ann.rect.y*ac.height*sy}px;`+
          `width:${ann.rect.w*ac.width*sx}px;height:${ann.rect.h*ac.height*sy}px;`+
          `background:${ann.color};opacity:1;border-radius:2px;`+
          `cursor:${editTool==='select'?'move':'default'};`+
          `outline:${sel?'2px solid #1a56db':'2px dashed rgba(0,0,0,.3)'};`;
        if (sel) el.appendChild(makeRectResizeHandle(ann));

      } else if (ann.type==='text') {
        /* fontSize: PDF points → canvas px (× pageScale) → CSS px (× sx) */
        const cssFontPx = ann.fontSize * pageScale * sx;
        const emptyCover = !ann.text && ann.cover;
        let boxCss;
        if (emptyCover) {
          boxCss = `left:${ann.cover.x*ac.width*sx}px;top:${ann.cover.y*ac.height*sy}px;width:${ann.cover.w*ac.width*sx}px;height:${ann.cover.h*ac.height*sy}px;`;
        } else {
          const tr = ann.w==null ? (ann.ax==='right' ? 'transform:translateX(-100%);' : ann.ax==='center' ? 'transform:translateX(-50%);' : '') : '';
          boxCss = `left:${left}px;top:${top}px;${ann.w!=null?`width:${ann.w*ac.width*sx}px;`:''}${tr}`;
        }
        el.style.cssText=
          `position:absolute;pointer-events:auto;box-sizing:border-box;${boxCss}`+
          `color:${ann.color};font-size:${cssFontPx}px;font-family:${ff};line-height:${ann.lineHeight||1.35};`+
          `font-weight:${ann.bold?700:400};font-style:${ann.italic?'italic':'normal'};`+
          `text-decoration:${ann.underline?'underline':'none'};`+
          `text-align:${ann.align&&ann.align!=='auto'?ann.align:'start'};`+
          `white-space:${ann.w!=null?'pre-wrap':'pre'};overflow-wrap:break-word;`+
          `cursor:${editTool==='select'?'move':(editTool==='edittext'?'text':'default')};`+
          `user-select:none;padding:0;`+
          `outline:${sel?'2px solid #1a56db':(emptyCover?'1.5px dashed #dc2626':'none')};border-radius:3px;`;
        el.dir='auto';
        if (emptyCover) {
          el.style.background='repeating-linear-gradient(45deg,rgba(220,38,38,.10),rgba(220,38,38,.10) 6px,transparent 6px,transparent 12px)';
          el.title='نص محذوف — احذف هذا العنصر لإرجاع النص الأصلي';
        } else el.textContent=ann.text;

        if (sel) {
          /* عجلة الفأرة → حجم الخط */
          el.addEventListener('wheel', e => {
            e.preventDefault(); e.stopPropagation();
            ann.fontSize = Math.max(4, Math.min(400, ann.fontSize + (e.deltaY < 0 ? 1 : -1)));
            document.getElementById('edit-font-size').value = Math.round(ann.fontSize);
            pushHistory(); renderOverlays();
          }, { passive: false });

          /* مقبض الزاوية → حجم الخط */
          const rh = document.createElement('div');
          rh.style.cssText=
            'position:absolute;bottom:-6px;right:-6px;width:14px;height:14px;'+
            'background:#1a56db;border:2px solid #fff;border-radius:3px;cursor:se-resize;'+
            'z-index:30;box-shadow:0 1px 4px rgba(0,0,0,.3);touch-action:none;';
          rh.title='اسحب لتغيير حجم الخط';
          rh.addEventListener('pointerdown', e => {
            e.stopPropagation(); e.preventDefault();
            editResizing = { id: ann.id, startX: e.clientX, startY: e.clientY, origFontSize: ann.fontSize, type: 'text' };
          });
          el.appendChild(rh);

          /* مقبض الحافة اليمنى → عرض الصندوق (التفاف الأسطر) */
          if (!emptyCover) {
            const wh = document.createElement('div');
            wh.style.cssText=
              'position:absolute;top:50%;right:-7px;width:10px;height:24px;margin-top:-12px;'+
              'background:#1a56db;border:2px solid #fff;border-radius:4px;cursor:ew-resize;'+
              'z-index:30;box-shadow:0 1px 4px rgba(0,0,0,.3);touch-action:none;';
            wh.title='اسحب لتغيير عرض الصندوق';
            wh.addEventListener('pointerdown', e => {
              e.stopPropagation(); e.preventDefault();
              const rr = getAnnCanvas().getBoundingClientRect();
              const bw = el.getBoundingClientRect().width / rr.width;
              if (ann.w==null) {
                if (ann.ax==='right') ann.x -= bw; else if (ann.ax==='center') ann.x -= bw/2;
                ann.ax = 'left';
              }
              editResizing = { id: ann.id, startX: e.clientX, origW: ann.w!=null ? ann.w : bw, type: 'textw' };
            });
            el.appendChild(wh);
          }

          /* زر تعديل المحتوى (أعلى اليسار) */
          const eb = document.createElement('div');
          eb.style.cssText=
            'position:absolute;top:-13px;left:-13px;width:22px;height:22px;'+
            'background:#1a56db;border:2px solid #fff;border-radius:50%;cursor:pointer;'+
            'z-index:41;box-shadow:0 1px 4px rgba(0,0,0,.3);'+
            'display:flex;align-items:center;justify-content:center;touch-action:none;';
          eb.title='تعديل النص والتنسيق';
          eb.innerHTML='<svg width="12" height="12" style="stroke:#fff;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none"><use href="#ico-pencil"/></svg>';
          eb.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); });
          eb.addEventListener('click', e => {
            e.stopPropagation(); e.preventDefault();
            const target = editAnnotations.find(a=>a.id===ann.id);
            if (target) editAskText(null, target);
          });
          el.appendChild(eb);
        }

      } else if (ann.type==='signature') {
        el.style.cssText=
          `position:absolute;pointer-events:auto;`+
          `left:${left}px;top:${top}px;`+
          `cursor:${editTool==='select'?'move':'default'};`+
          `outline:${sel?'2px solid #1a56db':'none'};`;
        const img=document.createElement('img'); img.src=ann.dataUrl;
        img.style.cssText=`width:${ann.w*ac.width*sx}px;height:${ann.h*ac.height*sy}px;display:block;pointer-events:none;image-rendering:high-quality;`;
        el.appendChild(img);

        /* ── resize handle (bottom-right corner) for signature ── */
        if (sel) {
          const rh = document.createElement('div');
          rh.style.cssText=
            'position:absolute;bottom:-6px;right:-6px;width:14px;height:14px;'+
            'background:#1a56db;border:2px solid #fff;border-radius:3px;cursor:se-resize;'+
            'z-index:30;box-shadow:0 1px 4px rgba(0,0,0,.3);touch-action:none;';
          rh.title='اسحب لتغيير الحجم';
          rh.addEventListener('pointerdown', e => {
            e.stopPropagation(); e.preventDefault();
            editResizing = {
              id: ann.id,
              startX: e.clientX,
              startY: e.clientY,
              origW: ann.w,
              origH: ann.h,
              type: 'signature'
            };
          });
          el.appendChild(rh);
        }
      }

      /* Click → select (always stop propagation to prevent canvas click) */
      el.addEventListener('click', e=>{
        e.stopPropagation();
        editSelectedId=ann.id;
        if (typeof syncStyleControls==='function') syncStyleControls(ann);
        renderOverlays();
        if (editTool==='edittext' && ann.type==='text') editAskText(null, ann);
      });

      /* Mousedown → always stop propagation, then handle drag in select mode */
      el.style.touchAction = 'none';
      el.addEventListener('pointerdown', e=>{
        e.stopPropagation(); /* prevent canvas events from firing */
        if (editTool!=='select') return;
        /* ignore if it's a resize handle itself */
        if (e.target && e.target.style && /resize/.test(e.target.style.cursor||'')) return;
        if (typeof syncStyleControls==='function') syncStyleControls(ann);
        e.preventDefault();
        editSelectedId=ann.id; editDragging=ann.id;
        const ac2=getAnnCanvas(), r2=ac2.getBoundingClientRect();
        const cx=(e.clientX-r2.left)*(ac2.width/r2.width);
        const cy=(e.clientY-r2.top)*(ac2.height/r2.height);
        if ((ann.type==='highlight'||ann.type==='redact')&&ann.rect)
          editDragOffset={ x:cx-ann.rect.x*ac2.width, y:cy-ann.rect.y*ac2.height };
        else
          editDragOffset={ x:cx-ann.x*ac2.width, y:cy-ann.y*ac2.height };
        renderOverlays();
      });

      /* Text elements: hint that a double-click edits the content
         (actual detection happens in the click handler above). */
      if (ann.type==='text' && ann.text) el.title = 'اضغط Enter أو زر القلم لتعديل النص';
      ov.appendChild(el);
    });
}

window.addEventListener('pointermove', e=>{
  /* ── resize handle drag ── */
  if (editResizing) {
    const ann = editAnnotations.find(a=>a.id===editResizing.id);
    if (!ann) { editResizing=null; return; }
    const dx = e.clientX - editResizing.startX;
    const dy = e.clientY - editResizing.startY;
    const ac=getAnnCanvas(), r=ac.getBoundingClientRect();
    if (editResizing.type==='text') {
      /* dx is in CSS px → convert to PDF points via the page's current
         canvas-px-per-point scale, so the result stays a scale-independent
         point size (no rescaling ever needed again). */
      const nat = _pageNaturalDims[editCurrentPage];
      const pageScale = nat && nat.w > 0 ? ac.width / nat.w : 1;
      const scaleX = ac.width / r.width; /* canvas px per CSS px */
      const deltaPoints = (dx * scaleX) / pageScale;
      ann.fontSize = Math.max(4, Math.min(400, editResizing.origFontSize + deltaPoints * 0.5));
      document.getElementById('edit-font-size').value = Math.round(ann.fontSize);
    } else if (editResizing.type==='textw') {
      ann.w = Math.max(0.04, Math.min(1 - ann.x, editResizing.origW + dx / r.width));
    } else if (editResizing.type==='signature') {
      const scaleX = ac.width / r.width;
      const origWpx = editResizing.origW * ac.width, origHpx = editResizing.origH * ac.height;
      const newWpx = Math.max(20, origWpx + dx * scaleX);
      /* maintain aspect ratio */
      const ratio = origHpx / origWpx;
      ann.w = canvasPxToFrac(newWpx, ac.width);
      ann.h = canvasPxToFrac(newWpx * ratio, ac.height);
    } else if (editResizing.type==='rect') {
      /* highlight/redact box — free resize (width & height independently),
         no aspect-ratio lock, so it can be fine-tuned to exactly cover
         whatever content it needs to hide. */
      const scaleX = ac.width / r.width, scaleY = ac.height / r.height;
      const origWpx = editResizing.origW * ac.width, origHpx = editResizing.origH * ac.height;
      const newWpx = Math.max(8, origWpx + dx * scaleX);
      const newHpx = Math.max(8, origHpx + dy * scaleY);
      ann.rect.w = canvasPxToFrac(newWpx, ac.width);
      ann.rect.h = canvasPxToFrac(newHpx, ac.height);
      redrawStrokes();
    }
    renderOverlays();
    return;
  }
  /* ── drag (move) ── */
  if (!editDragging||!getAnnCanvas()) return;
  editDragHappened = true;
  const ac=getAnnCanvas(), r=ac.getBoundingClientRect();
  const sX=ac.width/r.width, sY=ac.height/r.height;
  const ann=editAnnotations.find(a=>a.id===editDragging);
  if (!ann) return;
  const nx=(e.clientX-r.left)*sX-editDragOffset.x; /* canvas px */
  const ny=(e.clientY-r.top)*sY-editDragOffset.y;  /* canvas px */
  if ((ann.type==='highlight'||ann.type==='redact')&&ann.rect) {
    ann.rect.x=canvasPxToFrac(nx,ac.width); ann.rect.y=canvasPxToFrac(ny,ac.height);
    redrawStrokes();
  } else {
    ann.x=canvasPxToFrac(nx,ac.width); ann.y=canvasPxToFrac(ny,ac.height);
  }
  renderOverlays();
});
window.addEventListener('pointerup', ()=>{
  if (editResizing) { editResizing=null; pushHistory(); renderOverlays(); return; }
  if (editDragging){ editDragging=null; pushHistory(); }
});

function getPos(e) {
  const ac=getAnnCanvas(); const r=ac.getBoundingClientRect();
  return { x:(e.clientX-r.left)*(ac.width/r.width), y:(e.clientY-r.top)*(ac.height/r.height) };
}

function setupCanvasEvents() {
  const ac=getAnnCanvas(); if (!ac) return;
  ac.onclick = e => {
    if (_txtSwallow) { _txtSwallow = false; return; }
    if (editDragHappened) { editDragHappened = false; return; }
    if (editTool==='text') editAskText(getPos(e));
  };
  ac.onpointerdown = e => {
    if (editTool==='text') {
      _txtDrag = { start: getPos(e) };
      try { ac.setPointerCapture(e.pointerId); } catch {}
      return;
    }
    if (['signature','select','edittext'].includes(editTool)) return;
    e.preventDefault();
    try { ac.setPointerCapture(e.pointerId); } catch {}
    editIsDrawing=true; editCurrentPts=[getPos(e)];
  };
  ac.onpointermove = e => {
    if (_txtDrag) {
      const pos=getPos(e), st=_txtDrag.start;
      redrawStrokes();
      const ctx=ac.getContext('2d'); ctx.save();
      ctx.setLineDash([6,4]); ctx.lineWidth=1.5; ctx.strokeStyle='#1a56db';
      ctx.strokeRect(Math.min(st.x,pos.x), Math.min(st.y,pos.y), Math.abs(pos.x-st.x), Math.abs(pos.y-st.y));
      ctx.restore();
      return;
    }
    if (!editIsDrawing) return;
    const pos=getPos(e); editCurrentPts.push(pos);
    if (editTool==='highlight' || editTool==='redact') {
      /* live rectangle preview — redraw saved strokes then overlay temp rect */
      redrawStrokes();
      const start=editCurrentPts[0];
      const lx=Math.min(start.x,pos.x), ly=Math.min(start.y,pos.y);
      const rw=Math.abs(pos.x-start.x),  rh=Math.abs(pos.y-start.y);
      const ctx=ac.getContext('2d'); ctx.save();
      ctx.globalAlpha = editTool==='redact' ? 1 : 0.35; ctx.fillStyle=editColor;
      ctx.fillRect(lx,ly,rw,rh); ctx.restore();
    } else {
      if (editCurrentPts.length<2) return;
      const [p1,p2]=editCurrentPts.slice(-2);
      const ctx=ac.getContext('2d'); ctx.save();
      if (editTool==='draw'){ ctx.strokeStyle=editColor; ctx.lineWidth=2.5; }
      else { ctx.globalCompositeOperation='destination-out'; ctx.lineWidth=24; }
      ctx.lineCap='round'; ctx.lineJoin='round';
      ctx.beginPath(); ctx.moveTo(p1.x,p1.y); ctx.lineTo(p2.x,p2.y); ctx.stroke(); ctx.restore();
    }
  };
  ac.onpointerup = e => {
    if (_txtDrag) {
      const st=_txtDrag.start, pos=getPos(e); _txtDrag=null;
      try { ac.releasePointerCapture(e.pointerId); } catch {}
      redrawStrokes();
      if (Math.abs(pos.x-st.x) > 28) {
        _txtSwallow = true;
        editAskText({x:Math.min(st.x,pos.x), y:Math.min(st.y,pos.y)}, null, { w: Math.abs(pos.x-st.x)/ac.width });
      }
      return;
    }
    if (!editIsDrawing) return; editIsDrawing=false;
    try { ac.releasePointerCapture(e.pointerId); } catch {}
    if ((editTool==='highlight'||editTool==='redact') && editCurrentPts.length>=2) {
      const start=editCurrentPts[0], end=editCurrentPts[editCurrentPts.length-1];
      const lx=Math.min(start.x,end.x), ly=Math.min(start.y,end.y);
      const rw=Math.abs(end.x-start.x),  rh=Math.abs(end.y-start.y);
      if (rw>4&&rh>4) pushAnnotation({id:uid(),type:editTool==='redact'?'redact':'highlight',pageNum:editCurrentPage,color:editTool==='redact'?'#000000':editColor,
        rect:{ x:canvasPxToFrac(lx,ac.width), y:canvasPxToFrac(ly,ac.height), w:canvasPxToFrac(rw,ac.width), h:canvasPxToFrac(rh,ac.height) }});
      redrawStrokes(); renderOverlays(); renderLayersPanel();
    } else if (editTool!=='eraser'&&editTool!=='redact'&&editCurrentPts.length>=2) {
      pushAnnotation({id:uid(),type:editTool,pageNum:editCurrentPage,color:editColor,
        points:editCurrentPts.map(p=>({ x:canvasPxToFrac(p.x,ac.width), y:canvasPxToFrac(p.y,ac.height) }))});
      renderLayersPanel();
    }
    editCurrentPts=[];
  };
  ac.onpointerleave=()=>{ if (editIsDrawing){ editIsDrawing=false; editCurrentPts=[]; redrawStrokes(); } };
  ac.onpointercancel=()=>{ if (editIsDrawing){ editIsDrawing=false; editCurrentPts=[]; redrawStrokes(); } };
}

/* محرر النص المضمّن (editAskText) موجود في js/editor-plus.js */
function uid() { return Math.random().toString(36).slice(2,10); }
let editDiagLog = [];
function pushAnnotation(ann) {
  editAnnotations.push(ann);
  pushHistory();
  try {
    const ac = getAnnCanvas();
    const mc2 = document.querySelector('.main-content');
    editDiagLog.push({
      t: new Date().toISOString(),
      type: ann.type, page: ann.pageNum,
      x: ann.x ?? null, y: ann.y ?? null,
      w: ann.w ?? null, h: ann.h ?? null,
      rect: ann.rect ? { x: ann.rect.x, y: ann.rect.y, w: ann.rect.w, h: ann.rect.h } : null,
      text: ann.type === 'text' ? ann.text : undefined,
      fontSize: ann.fontSize ?? null,
      canvasResW: ac?.width, canvasResH: ac?.height,
      canvasCssW: ac?.getBoundingClientRect ? ac.getBoundingClientRect().width : null,
      canvasCssH: ac?.getBoundingClientRect ? ac.getBoundingClientRect().height : null,
      mainContentScrollTop: mc2?.scrollTop,
      viewportW: window.innerWidth, viewportH: window.innerHeight,
      devicePixelRatio: window.devicePixelRatio,
      isMobileEditor: document.documentElement.classList.contains('is-mobile-editor'),
      userAgent: navigator.userAgent
    });
    if (editDiagLog.length > 200) editDiagLog.shift();
  } catch {}
}
function downloadEditDiagLog() {
  if (!editDiagLog.length) { toast('لا يوجد سجل تشخيص بعد — أضف عنصراً واحداً على الأقل ثم حاول مجدداً', 'error'); return; }
  const blob = new Blob([JSON.stringify(editDiagLog, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'edit-diagnostic-log.json'; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function pushHistory() {
  editHistory=editHistory.slice(0,editHistoryIdx+1);
  editHistory.push(JSON.parse(JSON.stringify(editAnnotations)));
  editHistoryIdx=editHistory.length-1;
}
function editUndo() {
  if (editHistoryIdx<=0) return;
  editHistoryIdx--;
  editAnnotations=JSON.parse(JSON.stringify(editHistory[editHistoryIdx]));
  redrawStrokes(); renderOverlays(); renderLayersPanel();
}
function editRedo() {
  if (editHistoryIdx>=editHistory.length-1) return;
  editHistoryIdx++;
  editAnnotations=JSON.parse(JSON.stringify(editHistory[editHistoryIdx]));
  redrawStrokes(); renderOverlays(); renderLayersPanel();
}

/* ── Font family helpers ─────────────────────── */

/* Apply current font family to the selected text annotation */
function applyFontToSelected() {
  const sel = document.getElementById('edit-font-family');
  if (!sel) return;
  /* Custom font upload triggered */
  if (sel.value === '__custom__') {
    document.getElementById('edit-font-upload').click();
    /* Reset selector to previous value to avoid showing __custom__ */
    sel.value = editFontFamily;
    return;
  }
  editFontFamily = sel.value;
  if (editSelectedId) {
    const ann = editAnnotations.find(a=>a.id===editSelectedId && a.type==='text');
    if (ann) { ann.fontFamily = editFontFamily; pushHistory(); renderOverlays(); }
  }
}

/* Load a custom font file and register it via FontFace API */
function loadCustomFont(input) {
  const f = input.files && input.files[0]; if (!f) return;
  const fontName = f.name.replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9_-]/g,'_');
  const reader = new FileReader();
  reader.onload = async e => {
    try {
      const ff = new FontFace(fontName, e.target.result);
      await ff.load();
      document.fonts.add(ff);
      _customFonts[fontName] = e.target.result; /* store ArrayBuffer for PDF export */
      /* Add option to the selector */
      const sel = document.getElementById('edit-font-family');
      /* Remove duplicate if already added */
      const existing = [...sel.options].find(o=>o.value===`'${fontName}',sans-serif`);
      if (!existing) {
        const opt = document.createElement('option');
        opt.value = `'${fontName}',sans-serif`;
        opt.textContent = `✓ ${fontName} (مخصص)`;
        /* Insert before the __custom__ option */
        sel.insertBefore(opt, sel.querySelector('option[value="__custom__"]'));
      }
      sel.value = `'${fontName}',sans-serif`;
      editFontFamily = sel.value;
      toast(`تم تحميل الخط: ${fontName} ✓`, 'success');
      /* Apply to selected annotation if any */
      if (editSelectedId) {
        const ann = editAnnotations.find(a=>a.id===editSelectedId && a.type==='text');
        if (ann) { ann.fontFamily = editFontFamily; pushHistory(); renderOverlays(); }
      }
    } catch(err) {
      toast('فشل تحميل الخط: ' + (err.message||'تنسيق غير مدعوم'), 'error');
      console.error('loadCustomFont', err);
    }
    input.value = '';
  };
  reader.readAsArrayBuffer(f);
}

function setEditTool(t) {
  editTool=t; editSelectedId=null;
  document.querySelectorAll('.tool-btn[id^="btn-"]').forEach(b=>b.classList.remove('active'));
  const btn=document.getElementById('btn-'+t); if (btn) btn.classList.add('active');
  const chip=document.getElementById('edit-tool-label');
  if (chip && btn) chip.textContent=(btn.getAttribute('title')||'').replace(/\s*\(.\)\s*$/,'');
  renderOverlays();
  if (typeof onEditToolChanged==='function') onEditToolChanged(t);
}

/* اختصارات الأدوات (تُتجاهل أثناء الكتابة في أي حقل) */
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target; if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
  const sec = document.getElementById('tool-edit'); if (!sec || sec.classList.contains('hidden') || !editPdfDocLoaded()) return;
  const map = { v:'select', t:'text', x:'edittext', h:'highlight', r:'redact', d:'draw', e:'eraser' };
  const tool = map[(e.key||'').toLowerCase()];
  if (tool && document.getElementById('btn-'+tool)) { e.preventDefault(); setEditTool(tool); }
});
function editPdfDocLoaded() { return !document.getElementById('edit-main-canvas') ? false : (document.getElementById('edit-main-canvas').width > 0); }
function editDeleteSelected() {
  if (!editSelectedId) return toast('اختر عنصراً أولاً بالنقر عليه في وضع التحديد ↖', 'error');
  editAnnotations=editAnnotations.filter(a=>a.id!==editSelectedId);
  editSelectedId=null;
  redrawStrokes(); renderOverlays(); renderLayersPanel(); pushHistory();
  toast('تم حذف العنصر المحدد');
}
function editClearPage() {
  editAnnotations=editAnnotations.filter(a=>a.pageNum!==editCurrentPage);
  redrawStrokes(); renderOverlays(); renderLayersPanel(); pushHistory();
  toast('تم مسح الصفحة الحالية');
}

/* Signature modal */
function openSignModal()  { document.getElementById('sign-modal').classList.remove('hidden'); }
function closeSignModal() { document.getElementById('sign-modal').classList.add('hidden'); editSignDataUrl=null; }
function setSignTab(tab,btn) {
  document.querySelectorAll('.tab-bar .tab').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('sign-draw-area').classList.toggle('hidden',tab!=='draw');
  document.getElementById('sign-upload-area').classList.toggle('hidden',tab!=='upload');
}
function clearSignCanvas() {
  const c=document.getElementById('sign-canvas');
  c.getContext('2d').clearRect(0,0,c.width,c.height);
  editSignDataUrl=null;
}
function signUploadImg(input) {
  const f=input.files[0]; if (!f) return;
  const reader=new FileReader();
  reader.onload=e=>{ editSignDataUrl=e.target.result;
    const p=document.getElementById('sign-preview-img');
    p.src=editSignDataUrl; p.classList.remove('hidden'); };
  reader.readAsDataURL(f);
}
function confirmSignature() {
  const sc=document.getElementById('sign-canvas');
  const dataUrl = editSignDataUrl || sc.toDataURL('image/png');
  const ac=getAnnCanvas(); if (!ac) { closeSignModal(); return; }
  const w=ac.width*0.38, h=w*0.28; /* canvas px, only used to compute the initial fraction below */
  pushAnnotation({id:uid(),type:'signature',pageNum:editCurrentPage,
    x:canvasPxToFrac(ac.width/2-w/2, ac.width), y:canvasPxToFrac(ac.height/2-h/2, ac.height),
    w:canvasPxToFrac(w, ac.width), h:canvasPxToFrac(h, ac.height), dataUrl});
  renderOverlays(); renderLayersPanel(); closeSignModal();
  toast('اسحب التوقيع لضبط موضعه في الصفحة');
}

/* Signature drawing with smooth strokes */
(function(){
  let drawing=false, lastX=0, lastY=0;
  window.addEventListener('load',()=>{
    const sc=document.getElementById('sign-canvas'); if (!sc) return;
    const ctx=sc.getContext('2d');
    ctx.strokeStyle='#1a1a2e'; ctx.lineWidth=4.4; ctx.lineCap='round'; ctx.lineJoin='round';
    const getCoords=(e)=>{
      const r=sc.getBoundingClientRect();
      const t=e.touches?e.touches[0]:e;
      return [(t.clientX-r.left)*(sc.width/r.width),(t.clientY-r.top)*(sc.height/r.height)];
    };
    const start=e=>{ e.preventDefault(); drawing=true; [lastX,lastY]=getCoords(e); ctx.beginPath(); ctx.moveTo(lastX,lastY); };
    const draw=e=>{ e.preventDefault(); if (!drawing) return; const [x,y]=getCoords(e);
      ctx.lineTo(x,y); ctx.stroke(); lastX=x; lastY=y; };
    const stop=()=>{ drawing=false; editSignDataUrl=null; };
    sc.addEventListener('mousedown',start); sc.addEventListener('mousemove',draw);
    sc.addEventListener('mouseup',stop); sc.addEventListener('mouseleave',stop);
    sc.addEventListener('touchstart',start,{passive:false});
    sc.addEventListener('touchmove',draw,{passive:false});
    sc.addEventListener('touchend',stop);
  });
})();

/* Export editor annotations into PDF (text+signature as vectors; draw+highlight as PNG overlay) */
async function editExport() {
  if (!editFile) return;
  if (typeof closeTextEditor==='function') closeTextEditor(true);
  let fileName;
  try { fileName = await showSaveDialog(editFile._dweNew ? 'مستند-جديد' : 'ملف-محرر', '.pdf', { letterhead: !!window.DWE_LETTERHEAD_B64 }); } catch { return; }
  const addLetterhead = !!(document.getElementById('save-letterhead') || {}).checked;
  const { PDFDocument } = PDFLib;
  const bytes = await readFileBytes(editFile);
  const doc   = await PDFDocument.load(bytes);
  const pdfPages = doc.getPages();

  /* Group annotations by page */
  const byPage = {};
  for (const ann of editAnnotations) {
    (byPage[ann.pageNum] = byPage[ann.pageNum] || []).push(ann);
  }

  for (const [pnStr, anns] of Object.entries(byPage)) {
    const pn  = parseInt(pnStr);
    const pdfPage = pdfPages[pn - 1]; if (!pdfPage) continue;
    try {
    const _cbx = pdfPage.getCropBox();   /* المساحة المرئية = ما يعرضه pdf.js */
    const pW = _cbx.width, pH = _cbx.height;
    /* Real-world PDFs (especially ones generated by corporate/office systems)
       often have a MediaBox that does NOT start at (0,0) — e.g. [12 12 600 800].
       pdf-lib's drawText/drawImage use ABSOLUTE page coordinates, so every
       position we compute (which is relative to the *visible* page area, as
       seen in the editor) must be offset by the MediaBox's own origin, or
       everything lands off by a constant amount — this was the remaining
       cause of text/signatures/redactions landing in the wrong spot on
       real documents even though it was fine on simple, origin-at-zero PDFs. */
    let mbX = 0, mbY = 0;
    mbX = _cbx.x || 0; mbY = _cbx.y || 0;

    /* ① Rasterise draw/highlight/redact → transparent PNG → embed as overlay.
       Every annotation is stored as a FRACTION (0..1) of the page, so we
       rasterise straight against the PDF's own point size (pW×pH) at a
       fixed quality multiplier — independent of whatever zoom/window size
       was last shown on screen, and with no scale/dims lookup needed. */
    /* أغطية النص الأصلي أولاً (تحت كل شيء) */
    anns.filter(a => a.type === 'text' && a.cover).forEach(a => exportCover(pdfPage, a, _cbx));

    const strokes = anns.filter(a => a.type === 'draw' || a.type === 'highlight' || a.type === 'redact');
    if (strokes.length) {
      const scale = 3; /* raster px per PDF point, for crisp high-quality output */
      const tc  = document.createElement('canvas');
      tc.width  = Math.max(1, Math.round(pW * scale));
      tc.height = Math.max(1, Math.round(pH * scale));
      const ctx = tc.getContext('2d');
      strokes.forEach(ann => {
        ctx.save();
        if (ann.type === 'redact' && ann.rect) {
          /* Solid opaque fill — permanently covers/removes the underlying
             content in the exported file (irreversible once flattened). */
          ctx.globalAlpha = 1;
          ctx.fillStyle = ann.color;
          ctx.fillRect(ann.rect.x*tc.width, ann.rect.y*tc.height, ann.rect.w*tc.width, ann.rect.h*tc.height);
        } else if (ann.type === 'highlight') {
          ctx.globalAlpha = 0.35;
          if (ann.rect) {
            /* rectangle highlight */
            ctx.fillStyle = ann.color;
            ctx.fillRect(ann.rect.x*tc.width, ann.rect.y*tc.height, ann.rect.w*tc.width, ann.rect.h*tc.height);
          } else if (ann.points?.length >= 2) {
            /* legacy freehand */
            ctx.lineCap='round'; ctx.lineJoin='round'; ctx.lineWidth=20*scale;
            ctx.strokeStyle=ann.color; ctx.beginPath();
            ctx.moveTo(ann.points[0].x*tc.width,ann.points[0].y*tc.height);
            ann.points.slice(1).forEach(p=>ctx.lineTo(p.x*tc.width,p.y*tc.height));
            ctx.stroke();
          }
        } else if (ann.points?.length >= 2) {
          ctx.lineCap='round'; ctx.lineJoin='round'; ctx.lineWidth=2.5*scale;
          ctx.strokeStyle=ann.color; ctx.beginPath();
          ctx.moveTo(ann.points[0].x*tc.width,ann.points[0].y*tc.height);
          ann.points.slice(1).forEach(p=>ctx.lineTo(p.x*tc.width,p.y*tc.height));
          ctx.stroke();
        }
        ctx.restore();
      });
      const blob     = await new Promise(res => tc.toBlob(res, 'image/png'));
      const imgBytes = new Uint8Array(await blob.arrayBuffer());
      const img      = await doc.embedPng(imgBytes);
      pdfPage.drawImage(img, { x: mbX, y: mbY, width: pW, height: pH });
    }

    /* Each annotation is wrapped individually so that ONE bad/unexpected
       item (a corrupt signature image, an unusual font, etc.) can never
       silently abort the whole export — every other change still saves. */
    for (const ann of anns) {
      try {
        if (ann.type === 'text') {
          await exportTextAnn(doc, pdfPage, ann, _cbx);
        } else if (ann.type === 'signature') {
          const imgBytes = Uint8Array.from(atob(ann.dataUrl.split(',')[1]), c => c.charCodeAt(0));
          const img = ann.dataUrl.includes('image/png') ? await doc.embedPng(imgBytes) : await doc.embedJpg(imgBytes);
          pdfPage.drawImage(img, { x: mbX + ann.x*pW, y: mbY + pH-(ann.y+ann.h)*pH, width: ann.w*pW, height: ann.h*pH });
        }
      } catch (err) {
        console.warn('تخطي عنصر لم يتم تصديره:', ann.type, err);
      }
    }
    } catch (pageErr) {
      console.warn('فشل تصدير تعليقات الصفحة', pn, pageErr);
      toast('تعذّر تصدير بعض عناصر صفحة ' + pn + '، تابع الحفظ لباقي المحتوى', 'error');
    }
  }
  if (addLetterhead) {
    try {
      const lhBytes = Uint8Array.from(atob(window.DWE_LETTERHEAD_B64), c => c.charCodeAt(0));
      const lhImg = await doc.embedPng(lhBytes);
      const RATIO = 3508 / 2481;                  /* نسبة صفحة A4 للترويسة */
      for (const pg of doc.getPages()) {
        const cb = pg.getCropBox();
        let w = cb.width, h = w * RATIO;
        if (h > cb.height) { h = cb.height; w = h / RATIO; }  /* احتواء دون تشويه */
        pg.drawImage(lhImg, { x: cb.x + (cb.width - w) / 2, y: cb.y + (cb.height - h) / 2, width: w, height: h });
      }
    } catch (err) { console.warn('تعذّرت إضافة الترويسة', err); toast('تعذّرت إضافة الترويسة', 'error'); }
  }
  let outBytes = await doc.save();
  const redPages = [...new Set(editAnnotations.filter(a => a.type === 'redact' && a.rect).map(a => a.pageNum))];
  if (redPages.length) {
    try {
      outBytes = await applyTrueRedaction(outBytes, redPages);
    } catch (err) {
      console.error('redaction', err);
      return toast('تعذّر التنقيح النهائي أو التحقق منه — لم يُحفظ الملف حمايةً لك من تسرّب المحتوى', 'error');
    }
  }
  download(outBytes, fileName);
  toast(redPages.length ? `تم التنقيح والتحقق: لا يوجد نص قابل للاستخراج في ${redPages.length} صفحة منقّحة ✓` : 'تم تصدير الملف المحرر ✓', 'success');
}

/* ══════════════════════════════════════════════
   CROP — full-page canvas with mouse/touch drag
   ══════════════════════════════════════════════ */
let cropFileData = null, cropPdfBytes = null;
let cropPageW = 1, cropPageH = 1;     /* PDF page size in points */
let cropCanvasW = 1, cropCanvasH = 1; /* rendered canvas px dimensions */
let cropRect = null;                  /* { x1,y1,x2,y2 } in canvas px */
let cropDrawing = false;

async function cropLoad(input) {
  const f = input.files[0]; if (!f) return;
  if (!await validatePdf(f)) return;
  cropFileData = f;
  cropPdfBytes = await readFileBytes(f);
  cropRect = null; cropDrawing = false;
  document.getElementById('crop-ui').classList.remove('hidden');

  /* Render page 1 full-width into the main canvas */
  const wrap   = document.getElementById('crop-canvas-wrap');
  const mc     = document.getElementById('crop-main-canvas');
  const sc     = document.getElementById('crop-select-canvas');
  /* Pass copies — pdfjsLib and PDFDocument.load both consume/detach the buffer */
  const pdfDoc = await pdfGetDocument({ data: cropPdfBytes.slice() }, 'crop').promise;
  const page   = await pdfDoc.getPage(1);
  const natVp  = page.getViewport({ scale: 1 });
  const maxW   = Math.max(wrap.clientWidth || 600, 300);
  const scale  = maxW / natVp.width;
  const vp     = page.getViewport({ scale });

  mc.width  = sc.width  = vp.width;
  mc.height = sc.height = vp.height;
  cropCanvasW = vp.width; cropCanvasH = vp.height;

  const ctx = mc.getContext('2d');
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, mc.width, mc.height);
  await page.render({ canvas: mc, canvasContext: ctx, viewport: vp }).promise;

  /* Store PDF page dimensions (points) for coordinate conversion — copy again */
  try {
    const { PDFDocument } = PDFLib;
    const doc  = await PDFDocument.load(cropPdfBytes.slice());
    const pp   = doc.getPages()[0];
    const _cb  = pp.getCropBox();
    cropPageW  = _cb.width;
    cropPageH  = _cb.height;
  } catch { cropPageW = natVp.width; cropPageH = natVp.height; }

  drawCropRect();
  document.getElementById('crop-info').textContent = 'ارسم مستطيلاً لتحديد منطقة القص';
  toast('تم التحميل — ارسم مستطيل القص على الصفحة');
}

function _cropXY(e) {
  const sc  = document.getElementById('crop-select-canvas');
  const r   = sc.getBoundingClientRect();
  const src = e.touches ? e.touches[0] : e;
  return {
    x: Math.max(0, Math.min(cropCanvasW, (src.clientX - r.left) * (sc.width  / r.width))),
    y: Math.max(0, Math.min(cropCanvasH, (src.clientY - r.top)  * (sc.height / r.height)))
  };
}
function cropMouseDown(e) {
  const p = _cropXY(e);
  cropDrawing = true;
  cropRect = { x1: p.x, y1: p.y, x2: p.x, y2: p.y };
  e.preventDefault();
}
function cropMouseMove(e) {
  if (!cropDrawing) return;
  const p = _cropXY(e);
  cropRect.x2 = p.x; cropRect.y2 = p.y;
  drawCropRect(); e.preventDefault();
}
function cropMouseUp(e) {
  if (!cropDrawing) return;
  cropDrawing = false;
  const p = _cropXY(e);
  cropRect.x2 = p.x; cropRect.y2 = p.y;
  drawCropRect(); _cropInfoUpdate();
}
function drawCropRect() {
  const sc = document.getElementById('crop-select-canvas'); if (!sc) return;
  const ctx = sc.getContext('2d');
  ctx.clearRect(0, 0, sc.width, sc.height);
  if (!cropRect) return;
  const lx = Math.min(cropRect.x1, cropRect.x2), ly = Math.min(cropRect.y1, cropRect.y2);
  const rw = Math.abs(cropRect.x2 - cropRect.x1), rh = Math.abs(cropRect.y2 - cropRect.y1);
  /* dim the cropped-away area */
  ctx.fillStyle = 'rgba(0,0,0,0.48)';
  ctx.fillRect(0, 0, sc.width, sc.height);
  ctx.clearRect(lx, ly, rw, rh);
  /* green selection border */
  ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 2;
  ctx.strokeRect(lx, ly, rw, rh);
  /* corner handles */
  const hs = 8; ctx.fillStyle = '#22c55e';
  [[lx,ly],[lx+rw,ly],[lx,ly+rh],[lx+rw,ly+rh]].forEach(([hx,hy]) =>
    ctx.fillRect(hx - hs/2, hy - hs/2, hs, hs));
}
function _cropInfoUpdate() {
  if (!cropRect) return;
  const lx = Math.min(cropRect.x1, cropRect.x2), ly = Math.min(cropRect.y1, cropRect.y2);
  const rw = Math.abs(cropRect.x2 - cropRect.x1), rh = Math.abs(cropRect.y2 - cropRect.y1);
  const mmW = (rw / cropCanvasW * cropPageW / 2.835).toFixed(1);
  const mmH = (rh / cropCanvasH * cropPageH / 2.835).toFixed(1);
  const el = document.getElementById('crop-info');
  if (el) el.textContent = `منطقة القص: ${mmW} × ${mmH} مم — اضغط "تطبيق القص" للتنزيل`;
}
async function cropPdf() {
  if (!cropFileData) return toast('اختر ملف PDF أولاً', 'error');
  if (!cropRect)     return toast('ارسم مستطيل القص على الصفحة أولاً', 'error');
  const lx = Math.min(cropRect.x1, cropRect.x2), ly = Math.min(cropRect.y1, cropRect.y2);
  const rw = Math.abs(cropRect.x2 - cropRect.x1), rh = Math.abs(cropRect.y2 - cropRect.y1);
  if (rw < 10 || rh < 10) return toast('منطقة القص صغيرة جداً — ارسم مستطيلاً أكبر', 'error');
  let fileName;
  try { fileName = await showSaveDialog('ملف-مقصوص', '.pdf'); } catch { return; }
  try {
    const { PDFDocument } = PDFLib;
    const doc = await PDFDocument.load(cropPdfBytes);
    doc.getPages().forEach(page => {
      const cb0 = page.getCropBox(); const width = cb0.width, height = cb0.height;
      const pdfX = cb0.x + (lx / cropCanvasW) * width;
      const pdfY = cb0.y + (1 - (ly + rh) / cropCanvasH) * height;
      const pdfW = (rw / cropCanvasW) * width;
      const pdfH = (rh / cropCanvasH) * height;
      page.setCropBox(pdfX, pdfY, pdfW, pdfH);
    });
    download(await doc.save(), fileName);
    toast('تم قص الملف ✓', 'success');
  } catch(e) { toast('فشلت عملية القص: ' + e.message, 'error'); }
}
function cropReset() {
  cropFileData = null; cropPdfBytes = null; cropRect = null; cropDrawing = false;
  resetTool('crop');
}

/* ── Safety net: no raw/technical errors are shown to the user; details go to the console only ── */
let _lastGlobalToast = 0;
function _globalFail(reason) {
  console.error('Unhandled:', reason);
  const now = Date.now();
  if (now - _lastGlobalToast < 4000) return;
  _lastGlobalToast = now;
  try { toast('تعذّر إكمال العملية — تأكد أن الملف سليم ثم أعد المحاولة', 'error'); } catch {}
}
window.addEventListener('unhandledrejection', e => _globalFail(e.reason));
window.addEventListener('error', e => { if (e && e.message && !/ResizeObserver/i.test(e.message)) _globalFail(e.error || e.message); });
