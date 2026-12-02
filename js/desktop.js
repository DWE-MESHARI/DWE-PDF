/* DWE PDF — تكامل تطبيق سطح مكتب Claude (Install as app).
   كل شيء هنا اختياري: خارج Claude لا يحدث شيء. */
(async function () {
  if (!(window.claude && window.claude.use)) return;
  let desktop = null;
  try { desktop = await window.claude.use('desktop'); } catch { return; }
  if (!desktop) return;

  /* أيقونة التطبيق: الشعار على لوحة مربعة 256px */
  function drawIcon() {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas'); c.width = c.height = 256;
        const x = c.getContext('2d');
        x.fillStyle = '#ffffff'; x.beginPath(); x.roundRect(0, 0, 256, 256, 52); x.fill();
        const k = 196 / Math.max(img.width, img.height);
        const w = img.width * k, h = img.height * k;
        x.drawImage(img, (256 - w) / 2, (256 - h) / 2, w, h);
        resolve(c.toDataURL('image/png'));
      };
      img.onerror = reject;
      img.src = 'assets/images/logo.png';
    });
  }
  try { if (desktop.app && desktop.app.dock) desktop.app.dock.setIcon(await drawIcon()).catch(() => {}); } catch {}

  /* زر التثبيت يظهر فقط حيث يتوفر، ويختفي بعد التثبيت */
  try {
    if (desktop.install && (await desktop.install.state()) === 'available') {
      const host = document.querySelector('.sidebar-brandfoot'); if (!host) return;
      const en = document.documentElement.lang === 'en';
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn btn-primary btn-sm sbf-install';
      b.textContent = en ? 'Install as app' : 'تثبيت كتطبيق';
      b.onclick = async () => {
        try { const r = await desktop.install.request(); if (r === 'installed') b.remove(); } catch (e) { console.warn(e); }
      };
      host.appendChild(b);
    }
  } catch (e) { console.warn('desktop.install', e); }
})();
