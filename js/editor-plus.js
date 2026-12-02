/* ═══════════════════════════════════════════════════════════════
   editor-plus.js — تحسينات المحرر (DWE PDF)
   1) مستند جديد فارغ + إضافة/حذف صفحات
   2) صناديق نص متعددة الأسطر بتنسيق كامل (حجم، خط، لون، غامق، مائل،
      تسطير، محاذاة، عرض مرن) — Arabic/RTL
   3) أداة «تحرير النص الموجود»: تلتقط نص ملف PDF، تُظهره للتحديد،
      وتتيح تغييره كاملاً (مع تغطية الأصل بلون الخلفية المُلتقط)
   4) تصدير النص: متجهي للّاتيني + نقطي (Canvas) للعربي/الخطوط الخاصة
   يعتمد على متغيرات/دوال app.js العامة.
   ═══════════════════════════════════════════════════════════════ */

/* ───────── حالة عامة ───────── */
let _textGran = 'block';                 /* block | line */
const _textCache = new WeakMap();        /* editPdfDoc → { pageNum: data } */
let _teClose = null;                     /* يغلق محرر النص المفتوح */
const editNewStyle = { bold:false, italic:false, underline:false, align:'auto' };
let _txtDrag = null, _txtSwallow = false;

const _AR_RE = /[֐-ࣿיִ-﷿ﹰ-﻿]/;
function _isRTLText(s) {
  const m = /[֐-ࣿיִ-﷿ﹰ-﻿]|[A-Za-z]/.exec(s || '');
  return !!m && !/[A-Za-z]/.test(m[0]);
}
function _hexToRgb01(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
  const h = m ? parseInt(m[1], 16) : 0;
  return [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255];
}
function _rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
}

/* ───────── تخطيط الأسطر (مشترك بين المتجهي والنقطي) ───────── */
function layoutLines(text, maxW, measure) {
  const out = [];
  for (const para of String(text || '').split('\n')) {
    if (maxW == null) { out.push(para); continue; }
    let line = '';
    for (const wd of para.split(' ')) {
      const test = line ? line + ' ' + wd : wd;
      if (!line || measure(test) <= maxW) {
        if (!line && measure(wd) > maxW) {            /* كلمة أطول من العرض: قطع بالحروف */
          let chunk = '';
          for (const ch of wd) {
            if (chunk && measure(chunk + ch) > maxW) { out.push(chunk); chunk = ch; } else chunk += ch;
          }
          line = chunk;
        } else line = test;
      } else { out.push(line); line = wd; }
    }
    out.push(line);
  }
  return out;
}

/* ───────── تصدير النص ───────── */
function _stdFontName(ann) {
  if (!/^[\x20-\x7E\n\t]*$/.test(ann.text || '')) return null;           /* غير لاتيني → نقطي */
  const first = (ann.fontFamily || "'Segoe UI'").split(',')[0].replace(/['"]/g, '').trim().toLowerCase();
  const SF = PDFLib.StandardFonts, b = !!ann.bold, i = !!ann.italic;
  if (/^(segoe ui|arial|helvetica)$/.test(first))
    return b ? (i ? SF.HelveticaBoldOblique : SF.HelveticaBold) : (i ? SF.HelveticaOblique : SF.Helvetica);
  if (/^times new roman$/.test(first))
    return b ? (i ? SF.TimesRomanBoldItalic : SF.TimesRomanBold) : (i ? SF.TimesRomanItalic : SF.TimesRoman);
  if (/^courier new$/.test(first))
    return b ? (i ? SF.CourierBoldOblique : SF.CourierBold) : (i ? SF.CourierOblique : SF.Courier);
  return null;
}

async function _rasterizeText(ann, pageWpt) {
  const S = 4;
  const fs = Math.max(1, ann.fontSize * S);
  const fam = ann.fontFamily || "'Segoe UI',Tahoma,Arial,sans-serif";
  const font = `${ann.italic ? 'italic ' : ''}${ann.bold ? 700 : 400} ${fs}px ${fam}`;
  try { await document.fonts.load(font, ann.text || 'x'); } catch {}
  const c0 = document.createElement('canvas').getContext('2d');
  c0.font = font;
  const rtl = _isRTLText(ann.text);
  const maxW = ann.w != null ? ann.w * pageWpt * S : null;
  const lines = layoutLines(ann.text, maxW, s => c0.measureText(s).width);
  const mm = c0.measureText('Hxgل|');
  const A = mm.fontBoundingBoxAscent != null ? mm.fontBoundingBoxAscent : fs * 0.905;
  const D = mm.fontBoundingBoxDescent != null ? mm.fontBoundingBoxDescent : fs * 0.212;
  const lh = (ann.lineHeight || 1.35) * fs;
  const widest = Math.max(1, ...lines.map(l => c0.measureText(l).width));
  const boxW = maxW != null ? maxW : widest;
  const PAD = 2;
  const W = Math.ceil(boxW) + PAD * 2, H = Math.ceil(lh * lines.length) + PAD * 2;
  const tc = document.createElement('canvas'); tc.width = W; tc.height = H;
  const ctx = tc.getContext('2d');
  ctx.font = font; ctx.fillStyle = ann.color || '#000'; ctx.textBaseline = 'alphabetic';
  ctx.direction = rtl ? 'rtl' : 'ltr'; ctx.textAlign = 'left';
  const al = ann.align && ann.align !== 'auto' ? ann.align : (rtl ? 'right' : 'left');
  lines.forEach((ln, i) => {
    if (!ln) return;
    const lw = ctx.measureText(ln).width;
    const x = al === 'right' ? PAD + boxW - lw : al === 'center' ? PAD + (boxW - lw) / 2 : PAD;
    const base = PAD + i * lh + (lh - (A + D)) / 2 + A;
    ctx.fillText(ln, x, base);
    if (ann.underline) ctx.fillRect(x, base + fs * 0.09, lw, Math.max(1, fs * 0.06));
  });
  const blob = await new Promise(res => tc.toBlob(res, 'image/png'));
  return { bytes: new Uint8Array(await blob.arrayBuffer()), wPt: W / S, hPt: H / S, boxWPt: boxW / S, padPt: PAD / S };
}

function _anchorShift(ann, boxW) {
  if (ann.w != null) return 0;
  return ann.ax === 'right' ? boxW : ann.ax === 'center' ? boxW / 2 : 0;
}

async function _drawTextRaster(doc, page, ann, cb) {
  const r = await _rasterizeText(ann, cb.width);
  const img = await doc.embedPng(r.bytes);
  const left = cb.x + ann.x * cb.width - _anchorShift(ann, r.boxWPt);
  const top = ann.y * cb.height;
  page.drawImage(img, { x: left - r.padPt, y: cb.y + cb.height - top - r.hPt + r.padPt, width: r.wPt, height: r.hPt });
}

async function _drawTextVector(doc, page, ann, cb, stdName) {
  doc.__std = doc.__std || {};
  const font = doc.__std[stdName] || (doc.__std[stdName] = await doc.embedFont(stdName));
  const fs = Math.max(1, ann.fontSize), lhp = (ann.lineHeight || 1.35);
  const maxW = ann.w != null ? ann.w * cb.width : null;
  const lines = layoutLines(ann.text, maxW, s => font.widthOfTextAtSize(s, fs));
  const widest = Math.max(1, ...lines.map(l => font.widthOfTextAtSize(l, fs)));
  const boxW = maxW != null ? maxW : widest;
  const left0 = cb.x + ann.x * cb.width - _anchorShift(ann, boxW);
  const top = ann.y * cb.height;
  const [r, g, b] = _hexToRgb01(ann.color);
  const color = PDFLib.rgb(r, g, b);
  const al = ann.align && ann.align !== 'auto' ? ann.align : 'left';
  lines.forEach((ln, i) => {
    if (!ln) return;
    const lw = font.widthOfTextAtSize(ln, fs);
    const x = al === 'right' ? left0 + boxW - lw : al === 'center' ? left0 + (boxW - lw) / 2 : left0;
    const y = cb.y + cb.height - (top + fs * (lhp * i + lhp / 2 + 0.33));
    page.drawText(ln, { x, y, size: fs, font, color });
    if (ann.underline) page.drawLine({ start: { x, y: y - fs * 0.12 }, end: { x: x + lw, y: y - fs * 0.12 }, thickness: Math.max(0.5, fs * 0.06), color });
  });
}

async function exportTextAnn(doc, page, ann, cb) {
  if (!(ann.text || '').trim()) return;
  const std = _stdFontName(ann);
  if (std) { try { await _drawTextVector(doc, page, ann, cb, std); return; } catch (e) { console.warn('vector text failed → raster', e); } }
  await _drawTextRaster(doc, page, ann, cb);
}

function exportCover(page, ann, cb) {
  const c = ann.cover; if (!c) return;
  const [r, g, b] = _hexToRgb01(c.color);
  page.drawRectangle({
    x: cb.x + c.x * cb.width, y: cb.y + cb.height - (c.y + c.h) * cb.height,
    width: c.w * cb.width, height: c.h * cb.height, color: PDFLib.rgb(r, g, b), borderWidth: 0
  });
}

/* ───────── طبقات مساعدة داخل منطقة اللوحة ───────── */
function _ensureLayer(id, beforeOverlays) {
  const ov = getOverlays(); if (!ov) return null;
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement('div'); el.id = id;
    ov.parentNode.insertBefore(el, beforeOverlays ? ov : ov.nextSibling);
  }
  const ac = getAnnCanvas(), r = ac.getBoundingClientRect();
  el.style.cssText = `position:absolute;top:0;left:0;width:${r.width}px;height:${r.height}px;` +
    (beforeOverlays ? 'pointer-events:none;' : 'pointer-events:none;z-index:60;');
  return el;
}
function _layerBox() { const r = getAnnCanvas().getBoundingClientRect(); return { w: r.width, h: r.height }; }

/* ───────── محرر النص المضمّن (textarea + شريط تنسيق) ───────── */
function closeTextEditor(commit) { if (_teClose) _teClose(commit !== false); }

function _alignSvg(kind) {
  const L = { left: [[3,6,17,6],[3,11,12,11],[3,16,17,16]], center: [[3,6,17,6],[6,11,14,11],[3,16,17,16]], right: [[3,6,17,6],[8,11,17,11],[3,16,17,16]] }[kind];
  return `<svg width="14" height="14" viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${L.map(l => `<path d="M${l[0]} ${l[1]}H${l[2]}"/>`).join('')}</svg>`;
}

function editAskText(pos, existingAnn, opts) {
  closeTextEditor(true);
  opts = opts || {};
  const seed = opts.seed || null;
  const ac = getAnnCanvas(), r = ac.getBoundingClientRect();
  const sx = r.width / ac.width, sy = r.height / ac.height;
  const nat = _pageNaturalDims[editCurrentPage];
  const pageScale = nat && nat.w > 0 ? ac.width / nat.w : 1;
  const layer = _ensureLayer('edit-widget-layer', false);
  const base = existingAnn || seed || {};
  const st = {
    fontSize: base.fontSize != null ? base.fontSize : editFontSize,
    color: base.color || editColor,
    fontFamily: base.fontFamily || editFontFamily,
    bold: base.bold != null ? !!base.bold : editNewStyle.bold,
    italic: base.italic != null ? !!base.italic : editNewStyle.italic,
    underline: base.underline != null ? !!base.underline : editNewStyle.underline,
    align: base.align || editNewStyle.align,
    lineHeight: base.lineHeight || 1.35
  };
  const orig = JSON.stringify(st), origText = base.text || '';
  let gx = existingAnn ? existingAnn.x : seed ? seed.x : pos.x / ac.width;
  let gy = existingAnn ? existingAnn.y : seed ? seed.y : pos.y / ac.height;
  let gw = existingAnn ? (existingAnn.w != null ? existingAnn.w : null) : seed ? (seed.w != null ? seed.w : null) : (opts.w != null ? opts.w : null);
  const ax = base.ax || 'left';
  const cover = (existingAnn && existingAnn.cover) || (seed && seed.cover) || null;

  /* غطاء الأصل أثناء التحرير */
  let coverEl = null;
  if (seed && seed.cover) {
    coverEl = document.createElement('div');
    const c = seed.cover;
    coverEl.style.cssText = `position:absolute;left:${c.x * 100}%;top:${c.y * 100}%;width:${c.w * 100}%;height:${c.h * 100}%;background:${c.color};pointer-events:none;`;
    layer.appendChild(coverEl);
  }

  const wrap = document.createElement('div');
  wrap.className = 'te-widget';
  wrap.style.cssText = `position:absolute;left:${gx * 100}%;top:${gy * 100}%;pointer-events:auto;z-index:50;` +
    (gw == null ? (ax === 'right' ? 'transform:translateX(-100%);' : ax === 'center' ? 'transform:translateX(-50%);' : '') : '');
  const ta = document.createElement('textarea');
  ta.value = origText; ta.dir = 'auto'; ta.spellcheck = false;
  ta.placeholder = 'اكتب هنا… (Enter سطر جديد · Ctrl+Enter تأكيد · Esc إلغاء)';
  wrap.appendChild(ta);

  const bar = document.createElement('div');
  bar.className = 'te-bar';
  bar.innerHTML =
    `<button type="button" data-a="dec" title="تصغير">A−</button>` +
    `<input type="number" data-a="size" min="4" max="400" step="1" title="حجم الخط (نقطة)">` +
    `<button type="button" data-a="inc" title="تكبير">A+</button><i></i>` +
    `<button type="button" data-a="bold" title="غامق"><b>B</b></button>` +
    `<button type="button" data-a="italic" title="مائل"><em>I</em></button>` +
    `<button type="button" data-a="underline" title="تسطير"><u>U</u></button><i></i>` +
    `<button type="button" data-a="al-left" title="يسار">${_alignSvg('left')}</button>` +
    `<button type="button" data-a="al-center" title="وسط">${_alignSvg('center')}</button>` +
    `<button type="button" data-a="al-right" title="يمين">${_alignSvg('right')}</button><i></i>` +
    `<input type="color" data-a="color" title="اللون">` +
    `<select data-a="font" title="الخط"></select>` +
    `<button type="button" data-a="ok" class="te-ok" title="تأكيد (Ctrl+Enter)">✓</button>` +
    `<button type="button" data-a="cancel" class="te-cancel" title="إلغاء (Esc)">✕</button>`;
  wrap.appendChild(bar);
  layer.appendChild(wrap);

  /* خيارات الخطوط من شريط الأدوات */
  const fsel = bar.querySelector('select');
  document.querySelectorAll('#edit-font-family option').forEach(o => {
    if (o.value === '__custom__') return;
    const n = document.createElement('option'); n.value = o.value; n.textContent = o.textContent; fsel.appendChild(n);
  });
  if (![...fsel.options].some(o => o.value === st.fontFamily)) {
    const n = document.createElement('option'); n.value = st.fontFamily; n.textContent = st.fontFamily.split(',')[0].replace(/['"]/g, ''); fsel.appendChild(n);
  }

  const mctx = document.createElement('canvas').getContext('2d');
  function applyStyle() {
    const px = st.fontSize * pageScale * sx;
    const bg = cover ? cover.color : 'rgba(255,255,255,.96)';
    const wCss = gw != null ? gw * ac.width * sx : null;
    ta.style.cssText =
      `display:block;box-sizing:content-box;margin:0;padding:0;border:0;resize:none;overflow:hidden;` +
      `outline:2px dashed ${st.color};outline-offset:1px;border-radius:2px;background:${bg};` +
      `font-size:${px}px;font-family:${st.fontFamily};line-height:${st.lineHeight};color:${st.color};` +
      `font-weight:${st.bold ? 700 : 400};font-style:${st.italic ? 'italic' : 'normal'};` +
      `text-decoration:${st.underline ? 'underline' : 'none'};` +
      `text-align:${st.align && st.align !== 'auto' ? st.align : 'start'};` +
      `white-space:${gw != null ? 'pre-wrap' : 'pre'};overflow-wrap:break-word;`;
    mctx.font = `${st.italic ? 'italic ' : ''}${st.bold ? 700 : 400} ${px}px ${st.fontFamily}`;
    if (wCss != null) ta.style.width = wCss + 'px';
    else {
      const wmax = Math.max(px * 4, ...ta.value.split('\n').map(l => mctx.measureText(l || ' ').width)) + px * 0.8;
      ta.style.width = Math.ceil(wmax) + 'px';
    }
    ta.style.height = 'auto';
    ta.style.height = Math.max(ta.scrollHeight, px * st.lineHeight) + 'px';
    /* حالة الأزرار */
    bar.querySelector('[data-a=size]').value = Math.round(st.fontSize * 10) / 10;
    bar.querySelector('[data-a=color]').value = /^#[0-9a-f]{6}$/i.test(st.color) ? st.color : '#000000';
    bar.querySelector('[data-a=font]').value = st.fontFamily;
    ['bold', 'italic', 'underline'].forEach(k => bar.querySelector(`[data-a=${k}]`).classList.toggle('on', !!st[k]));
    ['left', 'center', 'right'].forEach(k => bar.querySelector(`[data-a=al-${k}]`).classList.toggle('on', st.align === k));
    /* موضع الشريط: فوق الصندوق، أو تحته إن لم يتسع */
    const lw = layer.getBoundingClientRect().width;
    bar.style.maxWidth = Math.max(200, lw - 8) + 'px';
    const topPx = gy * r.height;
    if (topPx > 90) { bar.style.top = 'auto'; bar.style.bottom = 'calc(100% + 6px)'; }
    else { bar.style.bottom = 'auto'; bar.style.top = (ta.offsetHeight + 8) + 'px'; }
    /* إبقاء الشريط داخل حدود الصفحة أفقياً */
    bar.style.left = '0px';
    const wl = wrap.getBoundingClientRect().left - layer.getBoundingClientRect().left, bw = bar.offsetWidth;
    bar.style.left = Math.max(-wl + 4, Math.min(0, lw - wl - bw - 4)) + 'px';
  }
  applyStyle();
  setTimeout(() => { ta.focus(); if (existingAnn || seed) ta.select(); }, 0);
  ta.addEventListener('input', applyStyle);

  bar.addEventListener('mousedown', e => { if (!/^(INPUT|SELECT)$/.test(e.target.tagName)) e.preventDefault(); });
  bar.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const a = b.dataset.a;
    if (a === 'dec') st.fontSize = Math.max(4, st.fontSize - (st.fontSize > 24 ? 2 : 1));
    else if (a === 'inc') st.fontSize = Math.min(400, st.fontSize + (st.fontSize >= 24 ? 2 : 1));
    else if (['bold', 'italic', 'underline'].includes(a)) st[a] = !st[a];
    else if (a.startsWith('al-')) { const v = a.slice(3); st.align = st.align === v ? 'auto' : v; }
    else if (a === 'ok') { finish(true); return; }
    else if (a === 'cancel') { finish(false); return; }
    applyStyle(); ta.focus();
  });
  bar.addEventListener('input', e => {
    const a = e.target.dataset.a;
    if (a === 'size') { const v = parseFloat(e.target.value); if (v >= 4 && v <= 400) { st.fontSize = v; applyStyle(); } }
    else if (a === 'color') { st.color = e.target.value; applyStyle(); }
    else if (a === 'font') { st.fontFamily = e.target.value; applyStyle(); }
  });
  bar.addEventListener('change', e => { if (e.target.dataset.a === 'font') { ta.focus(); } });

  let done = false;
  function onDocDown(e) { if (!wrap.contains(e.target)) finish(true); }
  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); finish(false); }
    else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); finish(true); }
    e.stopPropagation();
  }
  ta.addEventListener('keydown', onKey);
  setTimeout(() => document.addEventListener('pointerdown', onDocDown, true), 0);

  function finish(commit) {
    if (done) return; done = true; _teClose = null;
    document.removeEventListener('pointerdown', onDocDown, true);
    const txt = ta.value.replace(/\s+$/, '');
    wrap.remove(); if (coverEl) coverEl.remove();
    if (commit) {
      const styleChanged = JSON.stringify(st) !== orig;
      if (existingAnn) {
        if (!txt && !existingAnn.cover) {
          editAnnotations = editAnnotations.filter(a => a.id !== existingAnn.id);
          if (editSelectedId === existingAnn.id) editSelectedId = null;
          pushHistory();
        } else if (txt !== origText || styleChanged) {
          Object.assign(existingAnn, st, { text: txt });
          pushHistory(); editSelectedId = existingAnn.id;
        }
      } else if (seed) {
        if (txt !== origText || styleChanged) {
          const ann = Object.assign({ id: uid(), type: 'text', pageNum: editCurrentPage }, seed, st, { text: txt });
          pushAnnotation(ann); editSelectedId = ann.id;
        }
      } else if (txt) {
        const ann = Object.assign({ id: uid(), type: 'text', pageNum: editCurrentPage, x: gx, y: gy, ax: 'left', text: txt }, st);
        if (gw != null) ann.w = gw;
        pushAnnotation(ann); editSelectedId = ann.id;
        editFontSize = st.fontSize; editColor = st.color; editFontFamily = st.fontFamily;
        Object.assign(editNewStyle, { bold: st.bold, italic: st.italic, underline: st.underline, align: st.align });
      }
    }
    const sel = editAnnotations.find(a => a.id === editSelectedId);
    if (sel) syncStyleControls(sel);
    redrawStrokes(); renderOverlays(); renderLayersPanel();
  }
  _teClose = finish;
}

/* ───────── مزامنة أدوات التنسيق في الشريط مع العنصر المحدد ───────── */
function syncStyleControls(ann) {
  if (!ann || ann.type !== 'text') return;
  const c = document.getElementById('edit-color'); if (c && /^#[0-9a-f]{6}$/i.test(ann.color)) c.value = ann.color;
  const s = document.getElementById('edit-font-size'); if (s) s.value = Math.round(ann.fontSize);
  const f = document.getElementById('edit-font-family');
  if (f && ann.fontFamily && [...f.options].some(o => o.value === ann.fontFamily)) f.value = ann.fontFamily;
  editColor = ann.color; editFontSize = ann.fontSize; if (ann.fontFamily) editFontFamily = ann.fontFamily;
  _refreshStyleButtons(ann);
}
function _refreshStyleButtons(ann) {
  const src = ann || editNewStyle;
  ['bold', 'italic', 'underline'].forEach(k => { const b = document.getElementById('btn-' + k); if (b) b.classList.toggle('active', !!src[k]); });
  ['left', 'center', 'right'].forEach(k => { const b = document.getElementById('btn-al-' + k); if (b) b.classList.toggle('active', src.align === k); });
}
function applyStyleToSelected(props) {
  const a = editAnnotations.find(x => x.id === editSelectedId && x.type === 'text');
  if (!a) return false;
  Object.assign(a, props); pushHistory(); renderOverlays(); renderLayersPanel(); return true;
}
function toggleTextStyle(k) {
  const a = editAnnotations.find(x => x.id === editSelectedId && x.type === 'text');
  if (a) { a[k] = !a[k]; pushHistory(); renderOverlays(); _refreshStyleButtons(a); }
  else { editNewStyle[k] = !editNewStyle[k]; _refreshStyleButtons(null); }
}
function setTextAlign(v) {
  const a = editAnnotations.find(x => x.id === editSelectedId && x.type === 'text');
  if (a) { a.align = a.align === v ? 'auto' : v; pushHistory(); renderOverlays(); _refreshStyleButtons(a); }
  else { editNewStyle.align = editNewStyle.align === v ? 'auto' : v; _refreshStyleButtons(null); }
}

/* ───────── التقاط نص ملف PDF ───────── */
function _fontGuess(fontName, style, arabic) {
  let name = '';
  try { const o = editPdfDoc && window.__lastTextPage && window.__lastTextPage.commonObjs; if (o && o.has(fontName)) name = (o.get(fontName).name || ''); } catch {}
  const fam = ((style && style.fontFamily) || '') + ' ' + name;
  const bold = /bold|black|heavy|semibold|demi/i.test(name);
  const italic = /italic|oblique/i.test(name);
  let family;
  if (arabic) family = "'Cairo','Segoe UI',Tahoma,sans-serif";
  else if (/courier|mono/i.test(fam)) family = "'Courier New',Courier,monospace";
  else if (/times|georgia|garamond|palatino|minion|cambria/i.test(fam) || (/serif/i.test(fam) && !/sans/i.test(fam))) family = "'Times New Roman',Times,serif";
  else family = "'Segoe UI',Tahoma,Arial,sans-serif";
  return { family, bold, italic };
}

async function getPageTextData(pageNum) {
  let perDoc = _textCache.get(editPdfDoc);
  if (!perDoc) { perDoc = {}; _textCache.set(editPdfDoc, perDoc); }
  if (perDoc[pageNum]) return perDoc[pageNum];
  const page = await editPdfDoc.getPage(pageNum);
  window.__lastTextPage = page;
  const vp1 = page.getViewport({ scale: 1 });
  const data = { W: vp1.width, H: vp1.height, lines: [], blocks: [], rotated: (page.rotate % 360) !== 0 };
  if (data.rotated) { perDoc[pageNum] = data; return data; }
  const tc = await page.getTextContent();
  const raw = [];
  for (const it of tc.items) {
    if (typeof it.str !== 'string' || !it.str.trim()) continue;
    const t = it.transform;
    const fs = Math.hypot(t[2], t[3]) || Math.abs(it.height) || 10;
    if (Math.abs(t[1]) > 0.2 * Math.abs(t[0]) + 0.01) continue;            /* نص مائل/عمودي: غير مدعوم */
    const [vx, vy] = vp1.convertToViewportPoint(t[4], t[5]);
    const w = Math.abs(it.width) || fs * 0.5 * it.str.length;
    raw.push({ str: it.str, left: vx, right: vx + w, base: vy, fs, font: it.fontName, style: tc.styles && tc.styles[it.fontName] });
  }
  raw.sort((a, b) => a.base - b.base || a.left - b.left);
  /* ① تجميع الأسطر بحسب الخط الأساسي */
  const rows = [];
  for (const it of raw) {
    const row = rows.find(r => Math.abs(r.base - it.base) < 0.4 * Math.min(r.fs, it.fs));
    if (row) { row.items.push(it); row.base = (row.base * (row.items.length - 1) + it.base) / row.items.length; row.fs = Math.max(row.fs, it.fs); }
    else rows.push({ base: it.base, fs: it.fs, items: [it] });
  }
  /* ② تقسيم الصف إلى مقاطع (أعمدة/خلايا) عند الفراغات الكبيرة */
  for (const row of rows) {
    row.items.sort((a, b) => a.left - b.left);
    const segs = []; let cur = null;
    for (const it of row.items) {
      if (cur && it.left - cur.right <= 1.6 * row.fs) { cur.items.push(it); cur.right = Math.max(cur.right, it.right); }
      else { cur = { items: [it], left: it.left, right: it.right }; segs.push(cur); }
    }
    for (const sg of segs) {
      const letters = sg.items.map(i => i.str).join('');
      const arCount = (letters.match(new RegExp(_AR_RE.source, 'g')) || []).length;
      const rtl = arCount > letters.replace(/[\s\d\W]/g, '').length / 2;
      const ordered = rtl ? sg.items.slice().sort((a, b) => b.left - a.left) : sg.items;
      let text = '';
      ordered.forEach((it, idx) => {
        if (idx) {
          const prev = ordered[idx - 1];
          const gap = rtl ? prev.left - it.right : it.left - prev.right;
          if (gap > 0.12 * row.fs && !/\s$/.test(text) && !/^\s/.test(it.str)) text += ' ';
        }
        text += it.str;
      });
      const first = sg.items[0];
      const g = _fontGuess(first.font, first.style, rtl || _AR_RE.test(letters));
      const fs = row.fs, ar = g.family.startsWith("'Cairo'");
      data.lines.push({
        text: text.replace(/\s+/g, ' ').trim(), left: sg.left, right: sg.right, base: row.base, fs, rtl,
        top: row.base - fs * (ar ? 1.0 : 0.92), bottom: row.base + fs * (ar ? 0.35 : 0.25),
        family: g.family, bold: g.bold, italic: g.italic
      });
    }
  }
  data.lines = data.lines.filter(l => l.text).sort((a, b) => a.base - b.base || a.left - b.left);
  /* ③ دمج الأسطر المتتالية في فقرات */
  const blocks = [];
  for (const L of data.lines) {
    let target = null;
    for (let i = blocks.length - 1; i >= 0 && i >= blocks.length - 12; i--) {
      const B = blocks[i], P = B.lines[B.lines.length - 1];
      const dy = L.base - P.base, fsMax = Math.max(L.fs, P.fs);
      if (dy < 0.85 * fsMax || dy > 2.1 * fsMax) continue;
      if (Math.abs(L.fs - P.fs) > 0.15 * fsMax) continue;
      if (L.rtl !== P.rtl) continue;
      const dl = Math.abs(L.left - P.left), dr = Math.abs(L.right - P.right);
      const dc = Math.abs((L.left + L.right) / 2 - (P.left + P.right) / 2);
      if (dl < 1.5 * fsMax || dr < 1.5 * fsMax || dc < 1.5 * fsMax) { target = B; break; }
    }
    if (target) target.lines.push(L); else blocks.push({ lines: [L] });
  }
  data.blocks = blocks.map(b => _finishBlock(b.lines));
  perDoc[pageNum] = data;
  return data;
}

function _finishBlock(lines) {
  const l0 = lines[0];
  const b = {
    lines, left: Math.min(...lines.map(l => l.left)), right: Math.max(...lines.map(l => l.right)),
    top: Math.min(...lines.map(l => l.top)), bottom: Math.max(...lines.map(l => l.bottom)),
    fs: l0.fs, rtl: l0.rtl, text: lines.map(l => l.text).join('\n'),
    family: l0.family, bold: l0.bold, italic: l0.italic, lineHeight: 1.35
  };
  if (lines.length > 1) b.lineHeight = Math.max(1.0, Math.min(2.2, Math.round(((lines[1].base - l0.base) / l0.fs) * 100) / 100));
  return b;
}

/* أخذ عيّنة من خلفية الصفحة ولون الحبر من اللوحة المعروضة */
function _sampleColors(b, data) {
  const mc = getMainCanvas(), k = mc.width / data.W;
  const x0 = Math.max(0, Math.floor(b.left * k)), y0 = Math.max(0, Math.floor(b.top * k));
  const x1 = Math.min(mc.width, Math.ceil(b.right * k)), y1 = Math.min(mc.height, Math.ceil(b.bottom * k));
  const m = 4, ex0 = Math.max(0, x0 - m), ey0 = Math.max(0, y0 - m), ex1 = Math.min(mc.width, x1 + m), ey1 = Math.min(mc.height, y1 + m);
  let img;
  try { img = mc.getContext('2d').getImageData(ex0, ey0, ex1 - ex0, ey1 - ey0); } catch { return { bg: '#ffffff', ink: '#000000' }; }
  const w = img.width, d = img.data, hist = new Map();
  const inInner = (x, y) => x >= x0 - ex0 && x < x1 - ex0 && y >= y0 - ey0 && y < y1 - ey0;
  for (let y = 0; y < img.height; y++) for (let x = 0; x < w; x++) {
    if (inInner(x, y)) continue;
    const i = (y * w + x) * 4, key = (d[i] >> 4) << 8 | (d[i + 1] >> 4) << 4 | (d[i + 2] >> 4);
    const e = hist.get(key) || { n: 0, r: 0, g: 0, b: 0 }; e.n++; e.r += d[i]; e.g += d[i + 1]; e.b += d[i + 2]; hist.set(key, e);
  }
  let best = null; hist.forEach(e => { if (!best || e.n > best.n) best = e; });
  const bg = best ? [best.r / best.n, best.g / best.n, best.b / best.n] : [255, 255, 255];
  const dist = [];
  for (let y = y0 - ey0; y < y1 - ey0; y++) for (let x = x0 - ex0; x < x1 - ex0; x++) {
    const i = (y * w + x) * 4;
    dist.push([Math.abs(d[i] - bg[0]) + Math.abs(d[i + 1] - bg[1]) + Math.abs(d[i + 2] - bg[2]), i]);
  }
  dist.sort((a, b) => b[0] - a[0]);
  let ink;
  if (!dist.length || dist[0][0] < 90) ink = (bg[0] + bg[1] + bg[2]) / 3 > 140 ? [0, 0, 0] : [255, 255, 255];
  else {
    const n = Math.max(4, Math.floor(dist.length * 0.06)); let r = 0, g = 0, bl = 0;
    for (let j = 0; j < n; j++) { const i = dist[j][1]; r += d[i]; g += d[i + 1]; bl += d[i + 2]; }
    ink = [r / n, g / n, bl / n];
  }
  return { bg: _rgbToHex(...bg), ink: _rgbToHex(...ink) };
}

function _seedFromBlock(b, data) {
  const { W, H } = data;
  const col = _sampleColors(b, data);
  const fs = Math.round(b.fs * 10) / 10, lh = b.lineHeight;
  const seed = {
    text: b.text, fontSize: fs, color: col.ink, fontFamily: b.family, bold: b.bold, italic: b.italic, lineHeight: lh, align: 'auto',
    y: (b.lines[0].base - fs * (lh / 2 + 0.33)) / H,
    cover: { x: (b.left - 1.5) / W, y: (b.top - 0.06 * fs) / H, w: (b.right - b.left + 3) / W, h: (b.bottom - b.top + 0.12 * fs) / H, color: col.bg }
  };
  /* الأسطر الأصلية تُحفظ كما هي (بدون التفاف تلقائي)؛ يمكن ضبط عرض الصندوق لاحقاً بالمقبض */
  if (b.rtl) { seed.x = b.right / W; seed.ax = 'right'; }
  else { seed.x = b.left / W; seed.ax = 'left'; }
  return seed;
}
/* ───────── طبقة التحديد لأداة «تحرير النص الموجود» ───────── */
async function refreshTextLayer() {
  const layer = _ensureLayer('edit-textlayer', true);
  if (!layer) return;
  layer.innerHTML = '';
  if (editTool !== 'edittext' || !editPdfDoc) { layer.style.display = 'none'; return; }
  layer.style.display = 'block'; layer.style.pointerEvents = 'auto';
  layer.style.cursor = 'text'; layer.style.touchAction = 'none';
  const pg = editCurrentPage;
  const data = await getPageTextData(pg);
  if (editTool !== 'edittext' || pg !== editCurrentPage) return;
  if (data.rotated) { toast('هذه الصفحة مُدارة — تحرير النص الموجود غير مدعوم عليها', 'error'); return; }
  if (!data.lines.length) { toast('لا يوجد نص قابل للتحرير في هذه الصفحة (قد تكون صورة ممسوحة ضوئياً)', 'error'); }
  const items = _textGran === 'line' ? data.lines.map(l => _finishBlock([l])) : data.blocks;
  items.forEach(b => {
    const d = document.createElement('div'); d.className = 'te-hit';
    const pad = 2;
    d.style.cssText = `left:${(b.left - pad) / data.W * 100}%;top:${(b.top - 1) / data.H * 100}%;width:${(b.right - b.left + pad * 2) / data.W * 100}%;height:${(b.bottom - b.top + 2) / data.H * 100}%;`;
    d.title = 'انقر لتحرير هذا النص';
    d.addEventListener('pointerdown', e => e.stopPropagation());
    d.addEventListener('click', e => { e.stopPropagation(); openTextBlock(b, data); });
    layer.appendChild(d);
  });
  /* تحديد منطقة بالسحب */
  let mq = null, start = null;
  layer.onpointerdown = e => {
    if (e.target !== layer) return;
    const rr = layer.getBoundingClientRect();
    start = { x: e.clientX - rr.left, y: e.clientY - rr.top };
    mq = document.createElement('div'); mq.className = 'te-marquee';
    layer.appendChild(mq);
    try { layer.setPointerCapture(e.pointerId); } catch {}
  };
  layer.onpointermove = e => {
    if (!mq) return;
    const rr = layer.getBoundingClientRect(), x = e.clientX - rr.left, y = e.clientY - rr.top;
    mq.style.cssText = `left:${Math.min(start.x, x)}px;top:${Math.min(start.y, y)}px;width:${Math.abs(x - start.x)}px;height:${Math.abs(y - start.y)}px;`;
  };
  layer.onpointerup = e => {
    if (!mq) return;
    const rr = layer.getBoundingClientRect(), x = e.clientX - rr.left, y = e.clientY - rr.top;
    mq.remove(); mq = null;
    const mx0 = Math.min(start.x, x) / rr.width * data.W, mx1 = Math.max(start.x, x) / rr.width * data.W;
    const my0 = Math.min(start.y, y) / rr.height * data.H, my1 = Math.max(start.y, y) / rr.height * data.H;
    if (mx1 - mx0 < 4 && my1 - my0 < 4) return;
    const hit = data.lines.filter(l => {
      const ix = Math.min(l.right, mx1) - Math.max(l.left, mx0), iy = Math.min(l.bottom, my1) - Math.max(l.top, my0);
      return ix > 0 && iy > 0 && (ix * iy) / ((l.right - l.left) * (l.bottom - l.top)) >= 0.4;
    });
    if (!hit.length) { toast('لم يُعثر على نص داخل المنطقة المحددة', 'error'); return; }
    openTextBlock(_finishBlock(hit), data);
  };
}

function openTextBlock(b, data) {
  /* إن كان هذا النص قد عُدّل سابقاً (يقع تحت عنصر تحرير) فافتح العنصر نفسه */
  const cx = (b.left + b.right) / 2 / data.W, cy = (b.top + b.bottom) / 2 / data.H;
  const prev = editAnnotations.find(a => a.type === 'text' && a.cover && a.pageNum === editCurrentPage &&
    cx >= a.cover.x && cx <= a.cover.x + a.cover.w && cy >= a.cover.y && cy <= a.cover.y + a.cover.h);
  if (prev) { editSelectedId = prev.id; editAskText(null, prev); return; }
  editAskText(null, null, { seed: _seedFromBlock(b, data) });
}

function setTextGranularity(g) {
  _textGran = g;
  document.querySelectorAll('#tb-textmode button').forEach(b => b.classList.toggle('active', b.dataset.g === g));
  refreshTextLayer();
}

/* ───────── ربط بأحداث app.js ───────── */
function onEditorPageRendered() { closeTextEditor(true); refreshTextLayer(); }
function onEditToolChanged(t) {
  closeTextEditor(true);
  const m = document.getElementById('tb-textmode'); if (m) m.classList.toggle('hidden', t !== 'edittext');
  const rb = document.getElementById('tb-redact'); if (rb) rb.classList.toggle('hidden', t !== 'redact');
  const ac = getAnnCanvas(); if (ac) ac.style.cursor = t === 'text' ? 'text' : '';
  refreshTextLayer();
  _refreshStyleButtons(editAnnotations.find(a => a.id === editSelectedId && a.type === 'text') || null);
}

/* ───────── مستند جديد + إدارة الصفحات ───────── */
const _PAGE_SIZES = { A4: [595.28, 841.89], A5: [419.53, 595.28], A3: [841.89, 1190.55], Letter: [612, 792] };

function openNewDoc() {
  const m = document.getElementById('newdoc-modal'); if (m) m.classList.remove('hidden');
}
function closeNewDoc() {
  const m = document.getElementById('newdoc-modal'); if (m) m.classList.add('hidden');
}
async function createNewDoc() {
  const size = document.getElementById('newdoc-size').value;
  const land = document.getElementById('newdoc-orient').value === 'landscape';
  const pages = Math.max(1, Math.min(50, parseInt(document.getElementById('newdoc-pages').value) || 1));
  let [w, h] = _PAGE_SIZES[size] || _PAGE_SIZES.A4;
  if (land) [w, h] = [h, w];
  const doc = await PDFLib.PDFDocument.create();
  for (let i = 0; i < pages; i++) doc.addPage([w, h]);
  const bytes = await doc.save();
  const f = new File([bytes], 'مستند-جديد.pdf', { type: 'application/pdf' });
  f._dweNew = true;
  closeNewDoc();
  location.hash = '#/edit';
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  await editLoadFile(f);
  setEditTool('text');
  toast('مستند جديد — انقر على الصفحة واكتب، أو اسحب لرسم صندوق نص بعرض محدد', 'success');
}

async function _reloadEditDoc(bytes, goPage) {
  const old = editFile;
  editFile = new File([bytes], old.name, { type: 'application/pdf' }); editFile._dweNew = old._dweNew;
  editPdfDoc = await pdfGetDocument({ data: bytes }).promise;
  await buildThumbs();
  editCurrentPage = Math.min(Math.max(1, goPage), editPdfDoc.numPages);
  document.querySelectorAll('#edit-thumbs .thumb-card').forEach(x => x.classList.toggle('active', x.dataset.page == editCurrentPage));
  await renderPage(editCurrentPage);
}
async function addBlankPage() {
  if (!editFile) return;
  closeTextEditor(true);
  const doc = await PDFLib.PDFDocument.load(await readFileBytes(editFile));
  const pages = doc.getPages(), last = pages[pages.length - 1], cb = last.getCropBox();
  doc.addPage([cb.width, cb.height]);
  await _reloadEditDoc(await doc.save(), pages.length + 1);
  toast(`أُضيفت صفحة ${pages.length + 1}`, 'success');
}
/* نافذة تأكيد داخلية (confirm() الأصلية تُحجب داخل صفحات Claude فلا يعمل الحذف) */
function _askConfirm(msg, okLabel) {
  return new Promise(res => {
    const m = document.createElement('div'); m.className = 'modal';
    m.innerHTML = `<div class="modal-box" style="max-width:380px"><div class="modal-header"><h3></h3></div>
      <p style="margin:6px 0 16px;line-height:1.8"></p>
      <div class="modal-actions"><button class="btn btn-primary btn-danger-action" data-r="1"></button><button class="btn btn-ghost" data-r="0">إلغاء</button></div></div>`;
    m.querySelector('h3').textContent = okLabel || 'تأكيد';
    m.querySelector('p').textContent = msg;
    m.querySelector('[data-r="1"]').textContent = okLabel || 'تأكيد';
    m.addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (b) { m.remove(); res(b.dataset.r === '1'); } else if (e.target === m) { m.remove(); res(false); } });
    document.body.appendChild(m);
  });
}

async function removeCurrentPage() {
  if (!editFile || !editPdfDoc) return;
  if (editPdfDoc.numPages <= 1) return toast('لا يمكن حذف الصفحة الوحيدة', 'error');
  const pn = editCurrentPage;
  if (!(await _askConfirm(`حذف الصفحة ${pn} وكل ما أضفته عليها؟`, 'حذف الصفحة'))) return;
  closeTextEditor(false);
  const doc = await PDFLib.PDFDocument.load(await readFileBytes(editFile));
  doc.removePage(pn - 1);
  editAnnotations = editAnnotations.filter(a => a.pageNum !== pn);
  editAnnotations.forEach(a => { if (a.pageNum > pn) a.pageNum--; });
  editSelectedId = null; editHistory = [JSON.parse(JSON.stringify(editAnnotations))]; editHistoryIdx = 0;
  await _reloadEditDoc(await doc.save(), Math.min(pn, editPdfDoc.numPages - 1));
  renderLayersPanel();
  toast('تم حذف الصفحة', 'success');
}

/* ───────── اختصارات لوحة المفاتيح للعناصر المحددة ───────── */
document.addEventListener('keydown', e => {
  const t = e.target;
  if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
  const sec = document.getElementById('tool-edit'); if (!sec || sec.classList.contains('hidden') || !editPdfDocLoaded()) return;
  const a = editAnnotations.find(x => x.id === editSelectedId);
  if (!a) return;
  if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); editDeleteSelected(); }
  else if ((e.key === 'Enter' || e.key === 'F2') && a.type === 'text') { e.preventDefault(); editAskText(null, a); }
});

/* ═════════════════════════════════════════════════════════════════════
   التنقيح الحقيقي (Redaction) — حذف نهائي للمحتوى من بنية الملف
   ─ الطمس القديم كان يرسم مستطيلاً فوق النص فيبقى النص الأصلي قابلاً للنسخ والبحث.
   ─ الآن: كل صفحة فيها منطقة تنقيح تُحوَّل إلى صورة (مع المربعات السوداء محروقة فيها)،
     وتُبنى وثيقة جديدة لا تحوي أي كائن من الصفحة الأصلية (خطوط، محتوى، تعليقات، بيانات وصفية)،
     ثم يُتحقَّق من الناتج فعلياً: لا نص قابل للاستخراج في الصفحات المنقّحة.
   ═════════════════════════════════════════════════════════════════════ */
function _normSearch(s) {
  return String(s).normalize('NFKC').replace(/[ً-ٟـ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
}
/* يحدد كل مقطع نصي يحوي العبارة (في كل الصفحات) كمربع تنقيح؛ يغطي المقطع كاملاً كي لا يبقى جزء ظاهر. */
async function redactFindAll(query) {
  const q = _normSearch(query);
  if (!q || !editPdfDoc) return 0;
  let added = 0;
  for (let p = 1; p <= editPdfDoc.numPages; p++) {
    const page = await editPdfDoc.getPage(p);
    const vp = page.getViewport({ scale: 1 });
    const tc = await page.getTextContent();
    for (const it of tc.items) {
      if (typeof it.str !== 'string' || !it.str.trim() || !_normSearch(it.str).includes(q)) continue;
      const t = it.transform;
      const hh = Math.abs(it.height) || Math.hypot(t[2], t[3]) || 10;
      const ww = Math.abs(it.width) || hh * 0.5 * it.str.length;
      const dl = Math.hypot(t[0], t[1]) || 1, ul = Math.hypot(t[2], t[3]) || 1;
      const dx = t[0] / dl * ww, dy = t[1] / dl * ww, ux = t[2] / ul * hh, uy = t[3] / ul * hh;
      const bx = -(t[2] / ul) * hh * 0.25, by = -(t[3] / ul) * hh * 0.25;      /* مساحة الذيول تحت الخط الأساسي */
      const pts = [[t[4] + bx, t[5] + by], [t[4] + dx + bx, t[5] + dy + by], [t[4] + ux, t[5] + uy], [t[4] + dx + ux, t[5] + dy + uy]]
        .map(([x, y]) => vp.convertToViewportPoint(x, y));
      const pad = 1.5;
      const x0 = Math.max(0, Math.min(...pts.map(a => a[0])) - pad), x1 = Math.min(vp.width, Math.max(...pts.map(a => a[0])) + pad);
      const y0 = Math.max(0, Math.min(...pts.map(a => a[1])) - pad), y1 = Math.min(vp.height, Math.max(...pts.map(a => a[1])) + pad);
      if (x1 - x0 < 1 || y1 - y0 < 1) continue;
      pushAnnotation({ id: uid(), type: 'redact', pageNum: p, color: '#000000',
        rect: { x: x0 / vp.width, y: y0 / vp.height, w: (x1 - x0) / vp.width, h: (y1 - y0) / vp.height } });
      added++;
    }
  }
  redrawStrokes(); renderOverlays(); renderLayersPanel();
  return added;
}
async function redactFindClick() {
  const inp = document.getElementById('redact-q'); const q = inp ? inp.value : '';
  if (!q.trim()) return toast('اكتب النص المراد تنقيحه', 'error');
  const n = await redactFindAll(q);
  toast(n ? `تم تحديد ${n} موضع للتنقيح — راجعها قبل الحفظ` : 'لم يُعثر على هذا النص (البحث يعمل على النص الحقيقي فقط، لا على الصور الممسوحة)', n ? 'success' : 'error');
}

/* يحوّل الصفحات المنقّحة إلى صور ويعيد بناء الملف دون أي أثر لمحتواها الأصلي، ثم يتحقق. */
async function applyTrueRedaction(bytes, pageNums) {
  const { PDFDocument } = PDFLib;
  const set = new Set(pageNums);
  const src = await PDFDocument.load(bytes.slice());
  const n = src.getPageCount();
  const pdfTask = pdfGetDocument({ data: bytes.slice() });
  const pdf = await pdfTask.promise;
  const out = await PDFDocument.create();
  const keep = []; for (let i = 0; i < n; i++) if (!set.has(i + 1)) keep.push(i);
  const copied = keep.length ? await out.copyPages(src, keep) : [];
  let ci = 0;
  for (let i = 0; i < n; i++) {
    if (!set.has(i + 1)) { out.addPage(copied[ci++]); continue; }
    const page = await pdf.getPage(i + 1);
    const vp1 = page.getViewport({ scale: 1 });
    const scale = Math.min(250 / 72, Math.sqrt(24e6 / (vp1.width * vp1.height)), 6000 / Math.max(vp1.width, vp1.height));
    const vp = page.getViewport({ scale });
    const c = document.createElement('canvas'); c.width = Math.ceil(vp.width); c.height = Math.ceil(vp.height);
    const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    await page.render({ canvas: c, canvasContext: ctx, viewport: vp }).promise;
    const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.92));
    const img = await out.embedJpg(new Uint8Array(await blob.arrayBuffer()));
    c.width = c.height = 0;
    const np = out.addPage([vp1.width, vp1.height]);
    np.drawImage(img, { x: 0, y: 0, width: vp1.width, height: vp1.height });
    page.cleanup();
  }
  out.setCreator('DWE PDF'); out.setProducer('DWE PDF');
  const outBytes = await out.save();
  /* ── تحقق فعلي من الناتج ── */
  const chkTask = pdfGetDocument({ data: outBytes.slice() });
  const chk = await chkTask.promise;
  if (chk.numPages !== n) throw new Error('REDACT_VERIFY_PAGES');
  for (const pn of set) {
    const tc = await (await chk.getPage(pn)).getTextContent();
    if (tc.items.some(it => typeof it.str === 'string' && it.str.trim())) throw new Error('REDACT_VERIFY_TEXT');
  }
  await chkTask.destroy(); await pdfTask.destroy();
  return outBytes;
}

document.addEventListener('DOMContentLoaded', () => {
  const b = document.getElementById('redact-go'); if (b) b.addEventListener('click', redactFindClick);
  const q = document.getElementById('redact-q'); if (q) q.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); redactFindClick(); } });
});
