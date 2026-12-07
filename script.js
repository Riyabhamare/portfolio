
// Persistent light/dark theme shared by every page.
(() => {
  const root = document.documentElement;
  const button = document.querySelector('[data-theme-toggle]');
  const saved = (() => { try { return localStorage.getItem('riya-portfolio-theme'); } catch (e) { return null; } })();
  root.dataset.theme = saved === 'dark' ? 'dark' : 'light';
  const updateButton = () => {
    if (!button) return;
    const dark = root.dataset.theme === 'dark';
    button.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    button.setAttribute('aria-pressed', String(dark));
    button.innerHTML = dark
      ? '<span class="theme-icon" aria-hidden="true">☀</span><span class="theme-label">Light mode</span>'
      : '<span class="theme-icon" aria-hidden="true">☾</span><span class="theme-label">Dark mode</span>';
  };
  updateButton();
  button?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('riya-portfolio-theme', root.dataset.theme); } catch (e) {}
    updateButton();
  });
})();


document.getElementById('year')?.append(new Date().getFullYear());
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');let f=btn.dataset.filter;document.querySelectorAll('.project').forEach(c=>c.hidden=!(f==='all'||c.dataset.type===f));}));

// Show a simple upload message only if the PDF is missing over HTTP/HTTPS.
(() => {
  const shell = document.querySelector('[data-resume-pdf]');
  if (!shell || !location.protocol.startsWith('http')) return;
  const pdfUrl = shell.getAttribute('data-resume-pdf');
  if (!pdfUrl) return;
  fetch(pdfUrl, { method: 'HEAD' })
    .then((res) => {
      if (res.ok) return;
      const viewer = shell.querySelector('[data-resume-viewer]');
      if (viewer) {
        viewer.innerHTML =
          '<div class="resume-missing"><strong>Resume PDF not found</strong>Please upload your PDF file to <code>assets/Resume Riya Bhamare.pdf</code>.</div>';
      }
    })
    .catch(() => {});
})();
