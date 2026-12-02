/* DWE PDF crypto — PDF Standard Security Handler on top of pdf-lib + the browser's WebCrypto.
 *  - encryptAES256(bytes, userPw, ownerPw)  : V5 / R6 (ISO 32000-2), AES-256-CBC, random file key & salts
 *  - decryptPDF(bytes, password)            : V1/V2 (RC4), V4 (RC4/AES-128), V5 R5/R6 (AES-256)
 *  - info(bytes)                            : {encrypted, V, R, method}
 * No network, no external code. Needs a secure context (https, localhost or file://) for crypto.subtle.
 * RC4 & MD5 (only needed to READ legacy files) come from pdf-decrypt-lite's md5 export. */
(function () {
  'use strict';
  const S = () => { if (!globalThis.crypto || !crypto.subtle) throw new Error('WEBCRYPTO_UNAVAILABLE'); return crypto.subtle; };
  const te = new TextEncoder();
  const concat = (...a) => { let n = 0; a.forEach(x => n += x.length); const o = new Uint8Array(n); let p = 0; a.forEach(x => { o.set(x, p); p += x.length; }); return o; };
  const rand = n => crypto.getRandomValues(new Uint8Array(n));
  const hex = b => Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
  const sha = async (bits, d) => new Uint8Array(await S().digest('SHA-' + bits, d));
  const md5 = d => PdfDecryptLite.md5(d);
  const eq = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const latin1 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 8192) s += String.fromCharCode.apply(null, u8.subarray(i, i + 8192)); return s; };

  /* ── RC4 (legacy read path only) ── */
  function rc4(key, data) {
    const s = new Uint8Array(256); for (let i = 0; i < 256; i++) s[i] = i;
    for (let i = 0, j = 0; i < 256; i++) { j = (j + s[i] + key[i % key.length]) & 255; [s[i], s[j]] = [s[j], s[i]]; }
    const o = new Uint8Array(data.length);
    for (let k = 0, i = 0, j = 0; k < data.length; k++) { i = (i + 1) & 255; j = (j + s[i]) & 255; [s[i], s[j]] = [s[j], s[i]]; o[k] = data[k] ^ s[(s[i] + s[j]) & 255]; }
    return o;
  }

  /* ── AES-CBC helpers on WebCrypto ── */
  async function aesEncNoPad(key, iv, data) {            /* data length multiple of 16 */
    const k = await S().importKey('raw', key, 'AES-CBC', false, ['encrypt']);
    return new Uint8Array(await S().encrypt({ name: 'AES-CBC', iv }, k, data)).subarray(0, data.length);
  }
  async function aesDecNoPad(key, iv, data) {
    const k = await S().importKey('raw', key, 'AES-CBC', false, ['encrypt', 'decrypt']);
    const last = data.subarray(data.length - 16);
    const padBlock = new Uint8Array(await S().encrypt({ name: 'AES-CBC', iv: last }, k, new Uint8Array(0))).subarray(0, 16);
    return new Uint8Array(await S().decrypt({ name: 'AES-CBC', iv }, k, concat(data, padBlock)));
  }
  async function aesEncPad(key, data) {                  /* PDF stream/string: IV + PKCS#7 ciphertext */
    const iv = rand(16);
    const k = await S().importKey('raw', key, 'AES-CBC', false, ['encrypt']);
    return concat(iv, new Uint8Array(await S().encrypt({ name: 'AES-CBC', iv }, k, data)));
  }
  async function aesDecPad(key, data) {
    if (data.length < 32) return new Uint8Array(0);      /* IV only / empty */
    const k = await S().importKey('raw', key, 'AES-CBC', false, ['decrypt']);
    const body = data.subarray(16, 16 + Math.floor((data.length - 16) / 16) * 16);
    return new Uint8Array(await S().decrypt({ name: 'AES-CBC', iv: data.subarray(0, 16) }, k, body));
  }

  /* ── ISO 32000-2 Algorithm 2.B (R6 hash) ── */
  async function hash2B(pw, salt, udata) {
    let K = await sha(256, concat(pw, salt, udata));
    let i = 0, E;
    for (;;) {
      const K1 = concat(pw, K, udata), rep = new Uint8Array(K1.length * 64);
      for (let j = 0; j < 64; j++) rep.set(K1, j * K1.length);
      E = await aesEncNoPad(K.subarray(0, 16), K.subarray(16, 32), rep);
      let mod = 0; for (let j = 0; j < 16; j++) mod += E[j];
      K = await sha([256, 384, 512][mod % 3], E);
      i++;
      if (i >= 64 && E[E.length - 1] <= i - 32) break;
    }
    return K.subarray(0, 32);
  }
  const hashR5 = (pw, salt, udata) => sha(256, concat(pw, salt, udata));
  const pwBytes = p => te.encode(String(p == null ? '' : p).normalize('NFC')).subarray(0, 127);
  /* Reading: also accept the raw and NFKC (≈ SASLprep, what the spec asks for) spellings of the same password. */
  function pwVariants(p) {
    const str = String(p == null ? '' : p), seen = new Set(), out = [];
    for (const v of [str.normalize('NFC'), str, str.normalize('NFKC')]) { const b = te.encode(v).subarray(0, 127), k = hex(b); if (!seen.has(k)) { seen.add(k); out.push(b); } }
    return out;
  }

  /* ── pdf-lib object helpers ── */
  const L = () => globalThis.PDFLib;
  function dictOf(o) { return o instanceof (L().PDFDict) ? o : (o && o.dict instanceof (L().PDFDict) ? o.dict : null); }
  function nameVal(d, k) { const v = d && d.get(L().PDFName.of(k)); return v ? (v.asString ? v.asString().replace(/^\//, '') : String(v)).replace(/^\//, '') : null; }
  /* Walk an object, applying fn(bytes) -> bytes to every string (in place) */
  async function mapStrings(obj, fn, depth = 0) {
    const { PDFDict, PDFArray, PDFString, PDFHexString, PDFRawStream } = L();
    if (depth > 64) return;
    if (obj instanceof PDFRawStream || (obj && obj.dict && !(obj instanceof PDFDict))) return mapStrings(obj.dict, fn, depth + 1);
    if (obj instanceof PDFDict) {
      for (const [k, v] of obj.entries()) {
        if (v instanceof PDFString || v instanceof PDFHexString) obj.set(k, PDFHexString.of(hex(await fn(v.asBytes()))));
        else if (v instanceof PDFDict || v instanceof PDFArray) await mapStrings(v, fn, depth + 1);
      }
    } else if (obj instanceof PDFArray) {
      for (let i = 0; i < obj.size(); i++) {
        const v = obj.get(i);
        if (v instanceof PDFString || v instanceof PDFHexString) obj.set(i, PDFHexString.of(hex(await fn(v.asBytes()))));
        else if (v instanceof PDFDict || v instanceof PDFArray) await mapStrings(v, fn, depth + 1);
      }
    }
  }
  /* pdf-lib keeps the (already expanded) ObjStm / XRef stream objects; they must not be written back. */
  function dropStructural(ctx) {
    const { PDFName } = L();
    for (const [ref, obj] of ctx.enumerateIndirectObjects()) {
      const d = obj && obj.dict;
      if (!d) continue;
      const t = d.get(PDFName.of('Type'));
      if (t === PDFName.of('ObjStm') || t === PDFName.of('XRef')) ctx.delete(ref);
    }
    fixSize(ctx);
  }
  function fixSize(ctx) {            /* keep trailer /Size = highest remaining object number + 1 */
    let mx = 0; for (const [ref] of ctx.enumerateIndirectObjects()) if (ref.objectNumber > mx) mx = ref.objectNumber;
    ctx.largestObjectNumber = mx;
  }

  /* ═════════════ ENCRYPT: AES-256 (V5, R6) ═════════════ */
  async function encryptAES256(bytes, userPw, ownerPw) {
    const { PDFDocument, PDFHexString, PDFRawStream, PDFName } = L();
    const up = pwBytes(userPw);
    const op = ownerPw ? pwBytes(ownerPw) : rand(24);          /* random owner password when none given */
    const doc = await PDFDocument.load(bytes, { updateMetadata: false });
    const ctx = doc.context;
    dropStructural(ctx);

    const fileKey = rand(32);
    const uVS = rand(8), uKS = rand(8), oVS = rand(8), oKS = rand(8);
    const U = concat(await hash2B(up, uVS, new Uint8Array(0)), uVS, uKS);
    const UE = await aesEncNoPad(await hash2B(up, uKS, new Uint8Array(0)), new Uint8Array(16), fileKey);
    const O = concat(await hash2B(op, oVS, U), oVS, oKS);
    const OE = await aesEncNoPad(await hash2B(op, oKS, U), new Uint8Array(16), fileKey);
    const P = -4;                                              /* all permissions (bits 3-32 set) */
    const perms = new Uint8Array(16);
    new DataView(perms.buffer).setInt32(0, P, true);
    perms.set([0xff, 0xff, 0xff, 0xff, 0x54 /* T */, 0x61, 0x64, 0x62], 4); perms.set(rand(4), 12);
    const Perms = await aesEncNoPad(fileKey, new Uint8Array(16), perms);   /* ECB == CBC w/ zero IV on 1 block */

    const objs = [...ctx.enumerateIndirectObjects()];
    for (const [ref, obj] of objs) {
      await mapStrings(obj, d => aesEncPad(fileKey, d));
      if (obj instanceof PDFRawStream || (obj && obj.contents && obj.dict)) {
        const raw = obj.getContents();
        ctx.assign(ref, PDFRawStream.of(obj.dict, await aesEncPad(fileKey, raw)));
      }
    }
    const H = b => PDFHexString.of(hex(b));
    const enc = ctx.obj({
      Filter: 'Standard', V: 5, R: 6, Length: 256, P,
      O: H(O), U: H(U), OE: H(OE), UE: H(UE), Perms: H(Perms),
      CF: { StdCF: { AuthEvent: 'DocOpen', CFM: 'AESV3', Length: 32 } },
      StmF: 'StdCF', StrF: 'StdCF',
    });
    ctx.trailerInfo.Encrypt = ctx.register(enc);
    ctx.trailerInfo.ID = ctx.obj([H(rand(16)), H(rand(16))]);
    return await doc.save({ useObjectStreams: false, updateFieldAppearances: false });
  }

  /* ═════════════ DECRYPT ═════════════ */
  /* Locate the Encrypt dictionary + /ID in the raw file (before pdf-lib parses anything). */
  function readEncryption(bytes) {
    const { PDFObjectParser, PDFContext } = L();
    const txt = latin1(bytes);
    const re = /\/Encrypt\s+(\d+)\s+(\d+)\s+R/g; let m, last = null;
    while ((m = re.exec(txt))) last = m;
    let dictPos, encObjNum = -1;
    if (last) {
      encObjNum = +last[1];
      const r = new RegExp('(?:^|[\\r\\n\\s])' + encObjNum + '\\s+' + last[2] + '\\s+obj\\b', 'g'); let o, lastObj = null;
      while ((o = r.exec(txt))) lastObj = o;
      if (!lastObj) return null;
      dictPos = lastObj.index + lastObj[0].length;
    } else {
      const d = /\/Encrypt\s*<</.exec(txt); if (!d) return null;
      dictPos = d.index + d[0].length - 2;
    }
    const parse = pos => PDFObjectParser.forBytes(bytes.subarray(pos), PDFContext.create()).parseObject();
    const enc = parse(dictPos);
    let idArr = null;
    const idm = /\/ID\s*\[/g; let im, idPos = -1; while ((im = idm.exec(txt))) idPos = im.index + im[0].length - 1;
    if (idPos >= 0) { try { idArr = parse(idPos); } catch (_) { } }
    return { enc, idArr, encObjNum, txt };
  }
  const num = (d, k, def) => { const v = d.get(L().PDFName.of(k)); return v && v.asNumber ? v.asNumber() : def; };
  const bytesOf = (d, k) => { const v = d.get(L().PDFName.of(k)); return v && v.asBytes ? v.asBytes() : null; };
  const PAD = new Uint8Array([0x28, 0xBF, 0x4E, 0x5E, 0x4E, 0x75, 0x8A, 0x41, 0x64, 0x00, 0x4E, 0x56, 0xFF, 0xFA, 0x01, 0x08, 0x2E, 0x2E, 0x00, 0xB6, 0xD0, 0x68, 0x3E, 0x80, 0x2F, 0x0C, 0xA9, 0xFE, 0x64, 0x53, 0x69, 0x7A]);
  const padPw = p => { const o = new Uint8Array(32); const b = p.subarray(0, 32); o.set(b); o.set(PAD.subarray(0, 32 - b.length), b.length); return o; };

  /* Standard handler, R2-R4: file key from a (user) password — Algorithm 2 */
  function keyR234(pw, O, P, id0, R, n, encMeta) {
    const pb = new Uint8Array(4); new DataView(pb.buffer).setInt32(0, P, true);
    let h = md5(concat(padPw(pw), O.subarray(0, 32), pb, id0, (R >= 4 && !encMeta) ? new Uint8Array([255, 255, 255, 255]) : new Uint8Array(0)));
    if (R >= 3) for (let i = 0; i < 50; i++) h = md5(h.subarray(0, n));
    return h.subarray(0, n);
  }
  function checkUserR234(key, U, id0, R) {
    if (R === 2) return eq(rc4(key, PAD), U.subarray(0, 32));
    let h = rc4(key, md5(concat(PAD, id0)));
    for (let i = 1; i <= 19; i++) h = rc4(key.map(b => b ^ i), h);
    return eq(h, U.subarray(0, 16));
  }
  function userPwFromOwner(opw, O, R, n) {
    let k = md5(padPw(opw)); if (R >= 3) for (let i = 0; i < 50; i++) k = md5(k);
    k = k.subarray(0, n);
    let d = O.subarray(0, 32);
    if (R === 2) return rc4(k, d);
    for (let i = 19; i >= 0; i--) d = rc4(k.map(b => b ^ i), d);
    return d;
  }

  async function deriveFileKey(info, password) {
    const { enc, idArr } = info; const { PDFName } = L();
    const V = num(enc, 'V', 0), R = num(enc, 'R', 2);
    const O = bytesOf(enc, 'O'), U = bytesOf(enc, 'U');
    const pwList = pwVariants(password); if (password) pwList.push(pwBytes(''));
    if (V >= 5) {
      const UE = bytesOf(enc, 'UE'), OE = bytesOf(enc, 'OE');
      const h = R === 5 ? hashR5 : hash2B, z = new Uint8Array(16);
      for (const pw of pwList) {
        if (eq(await h(pw, U.subarray(32, 40), new Uint8Array(0)), U.subarray(0, 32)))
          return { key: await aesDecNoPad(await h(pw, U.subarray(40, 48), new Uint8Array(0)), z, UE.subarray(0, 32)), role: 'user' };
        if (eq(await h(pw, O.subarray(32, 40), U.subarray(0, 48)), O.subarray(0, 32)))
          return { key: await aesDecNoPad(await h(pw, O.subarray(40, 48), U.subarray(0, 48)), z, OE.subarray(0, 32)), role: 'owner' };
      }
      return null;
    }
    const P = num(enc, 'P', 0), n = V === 1 ? 5 : Math.max(5, Math.min(16, num(enc, 'Length', 40) / 8));
    const nn = V >= 4 ? 16 : n;
    const em = enc.get(PDFName.of('EncryptMetadata')); const encMeta = !(em && em.toString() === 'false');
    const id0 = idArr && idArr.size && idArr.size() ? idArr.get(0).asBytes() : new Uint8Array(0);
    for (const pw of pwList) {
      const k = keyR234(pw, O, P, id0, R, nn, encMeta);
      if (checkUserR234(k, U, id0, R)) return { key: k, role: 'user', encMeta };
      const upw = userPwFromOwner(pw, O, R, nn);
      const k2 = keyR234(upw, O, P, id0, R, nn, encMeta);
      if (checkUserR234(k2, U, id0, R)) return { key: k2, role: 'owner', encMeta };
    }
    return null;
  }

  function methods(enc) {
    const { PDFName, PDFDict } = L();
    const V = num(enc, 'V', 0);
    if (V < 4) return { stm: 'V2', str: 'V2' };
    const cf = enc.get(PDFName.of('CF'));
    const pick = k => {
      const n = nameVal(enc, k) || 'Identity'; if (n === 'Identity') return 'None';
      const d = cf instanceof PDFDict ? cf.get(PDFName.of(n)) : null;
      return (d && nameVal(d, 'CFM')) || 'None';
    };
    return { stm: pick('StmF'), str: pick('StrF') };
  }
  async function objDecryptor(method, fileKey, V, num_, gen) {
    if (method === 'None') return d => d;
    if (method === 'AESV3') return d => aesDecPad(fileKey, d);
    const sfx = method === 'AESV2' ? new Uint8Array([0x73, 0x41, 0x6C, 0x54]) : new Uint8Array(0);
    const ext = new Uint8Array([num_ & 255, (num_ >> 8) & 255, (num_ >> 16) & 255, gen & 255, (gen >> 8) & 255]);
    const k = md5(concat(fileKey, ext, sfx)).subarray(0, Math.min(fileKey.length + 5, 16));
    return method === 'AESV2' ? (d => aesDecPad(k, d)) : (d => rc4(k, d));
  }

  /* Inflate at most `max` bytes (only the ObjStm header is needed) — a crafted stream cannot balloon memory. */
  async function inflateHead(u8, max) {
    const reader = new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate')).getReader();
    const parts = []; let got = 0;
    try {
      while (got < max) {
        const { value, done } = await reader.read();
        if (done) break;
        parts.push(value); got += value.length;
      }
    } finally { try { await reader.cancel(); } catch (_) { } }
    return concat(...parts).subarray(0, max);
  }
  /* Object streams are encrypted as a whole; pdf-lib would try to inflate the cipher text while loading.
     Decrypt them in the raw bytes first (patching /Length) and remember which objects they contain. */
  async function predecryptObjStreams(bytes, info, key, mStm, V) {
    const { PDFObjectParser, PDFContext, PDFName } = L();
    const txt = info.txt; const inside = new Set();
    const re = /\/Type\s*\/ObjStm/g; let m; const edits = [];
    while ((m = re.exec(txt))) {
      const before = txt.slice(Math.max(0, m.index - 4000), m.index);
      const or = /(\d+)\s+(\d+)\s+obj\b/g; let o, lo = null; while ((o = or.exec(before))) lo = o;
      if (!lo) continue;
      const objNum = +lo[1], gen = +lo[2];
      const dictStart = m.index - before.length + lo.index + lo[0].length;
      const sIdx = txt.indexOf('stream', m.index); if (sIdx < 0) continue;
      let ds = sIdx + 6; if (txt[ds] === '\r') ds++; if (txt[ds] === '\n') ds++;
      const dict = PDFObjectParser.forBytes(bytes.subarray(dictStart, sIdx), PDFContext.create()).parseObject();
      let end = txt.indexOf('endstream', ds); if (end < 0) continue;
      const lenObj = dict.get(PDFName.of('Length'));
      if (lenObj && lenObj.asNumber) { const e2 = ds + lenObj.asNumber(); if (/^\s*endstream/.test(txt.slice(e2, e2 + 12))) end = e2; }
      else { while (end > ds && (txt[end - 1] === '\n' || txt[end - 1] === '\r')) end--; }
      const cipher = bytes.subarray(ds, end);
      const dec = await (await objDecryptor(mStm, key, V, objNum, gen))(cipher);
      /* which objects does it hold? header = N pairs "objnum offset" */
      try {
        const N = dict.get(PDFName.of('N')).asNumber();
        const flate = /Flate/.test(txt.slice(dictStart, sIdx));
        const body = flate ? await inflateHead(dec, Math.min(8 * 1024 * 1024, 24 * N + 256)) : dec;
        const nums = latin1(body.subarray(0, Math.min(body.length, 20 * N + 64))).trim().split(/\s+/).slice(0, N * 2).map(Number);
        for (let i = 0; i < nums.length; i += 2) inside.add(nums[i]);
      } catch (_) { }
      /* patch /Length in the dict text when it is a direct number */
      let dictBytes = bytes.subarray(dictStart, sIdx);
      const dtxt = latin1(dictBytes).replace(/\/Length\s+\d+(?!\s+\d+\s+R)/, '/Length ' + dec.length);
      edits.push({ from: dictStart, to: end, data: concat(Uint8Array.from(dtxt, c => c.charCodeAt(0)), te.encode('stream\n'), dec) });
    }
    if (!edits.length) return { bytes, inside };
    edits.sort((a, b) => a.from - b.from);
    const parts = []; let p = 0;
    for (const e of edits) { parts.push(bytes.subarray(p, e.from)); parts.push(e.data); p = e.to; }
    parts.push(bytes.subarray(p));
    return { bytes: concat(...parts), inside };
  }

  async function decryptPDF(bytes, password) {
    const { PDFDocument, PDFRawStream, PDFName, PDFRef } = L();
    const info = readEncryption(bytes);
    if (!info) throw new Error('NOT_ENCRYPTED');
    const { enc } = info;
    const filter = nameVal(enc, 'Filter'); if (filter && filter !== 'Standard') throw new Error('UNSUPPORTED_HANDLER');
    const V = num(enc, 'V', 0), R = num(enc, 'R', 2);
    if (V > 5 || R > 6) throw new Error('UNSUPPORTED_VERSION');
    const fk = await deriveFileKey(info, password);
    if (!fk) throw new Error('WRONG_PASSWORD');
    const meth = methods(enc);
    const pre = await predecryptObjStreams(bytes, info, fk.key, meth.stm, V);
    const doc = await PDFDocument.load(pre.bytes, { ignoreEncryption: true, updateMetadata: false, throwOnInvalidObject: false });
    const ctx = doc.context;
    dropStructural(ctx);
    const encRef = info.encObjNum;
    for (const [ref, obj] of [...ctx.enumerateIndirectObjects()]) {
      if (ref.objectNumber === encRef) { ctx.delete(ref); continue; }
      const inObjStm = pre.inside.has(ref.objectNumber);
      if (!inObjStm) {
        const sd = await objDecryptor(meth.str, fk.key, V, ref.objectNumber, ref.generationNumber);
        await mapStrings(obj, sd);
      }
      if (obj instanceof PDFRawStream || (obj && obj.contents && obj.dict)) {
        const d = obj.dict, type = d.get(PDFName.of('Type'));
        const identity = (() => { const f = d.get(PDFName.of('Filter')); return f && /Crypt/.test(f.toString()) && /Identity/.test((d.get(PDFName.of('DecodeParms')) || '').toString()); })();
        const skipMeta = type === PDFName.of('Metadata') && fk.encMeta === false;
        if (!identity && !skipMeta) {
          const sd = await objDecryptor(meth.stm, fk.key, V, ref.objectNumber, ref.generationNumber);
          ctx.assign(ref, PDFRawStream.of(d, await sd(obj.getContents())));
        }
      }
    }
    delete ctx.trailerInfo.Encrypt;
    fixSize(ctx);
    return await doc.save({ useObjectStreams: false, updateFieldAppearances: false });
  }

  function info(bytes) {
    try {
      const i = readEncryption(bytes); if (!i) return { encrypted: false };
      const m = methods(i.enc);
      return { encrypted: true, V: num(i.enc, 'V', 0), R: num(i.enc, 'R', 0), method: m.stm };
    } catch (e) { return { encrypted: true, error: String(e && e.message || e) }; }
  }

  globalThis.DwePdfCrypt = { encryptAES256, decryptPDF, info, _hash2B: hash2B, _inflateHead: inflateHead };
})();
