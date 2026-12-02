/* file:// has no Workers and no module imports: pdf.js 6 then needs its worker code in-page
   (globalThis.pdfjsWorker). Loaded only when the app is opened straight from disk. */
if (location.protocol === 'file:') document.write('<script src="libs/pdf.worker.min.js"><\/script>');
