// Mở và đóng popup, đổi ngôn ngữ CV
const $$ = <T extends HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const lock = () => document.documentElement.classList.toggle('locked', !!document.querySelector('dialog[open]'));

$$<HTMLElement>('[data-open]').forEach((el) => el.addEventListener('click', (e) => {
  const d = document.getElementById(`pop-${el.dataset.open}`) as HTMLDialogElement | null;
  const m = e as MouseEvent;
  if (!d || m.ctrlKey || m.metaKey || m.shiftKey) return; // giữ thao tác mở tab mới
  e.preventDefault();
  if (!d.open) d.showModal();
  d.focus(); // iPhone tự chọn phần tử đầu tiên và hiện viền cam, nên chọn cả popup
  lock();
}));
$$<HTMLDialogElement>('dialog.pop').forEach((d) => {
  d.addEventListener('close', lock);
  d.addEventListener('click', (e) => { if (e.target === d || (e.target as HTMLElement).closest('[data-close]')) d.close(); });
});

function setLang(lang: string) {
  $$<HTMLButtonElement>('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  $$('[data-cv]').forEach((a) => (a.hidden = a.dataset.cv !== lang));
  $$<HTMLAnchorElement>('[data-cv-link]').forEach((a) => { a.href = a.dataset[lang]!; a.firstElementChild!.textContent = lang === 'en' ? 'Download CV (PDF)' : 'Tải CV (PDF)'; });
  const sc = document.querySelector('.cv .scroll'); if (sc) sc.scrollTop = 0;
}
$$<HTMLButtonElement>('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang!)));
