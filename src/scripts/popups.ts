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
  // Chỉ đóng khi bắt đầu chạm ở ngoài popup. Popup CV phủ cả màn hình nên phần trống của nó là "ngoài".
  let outside = false;
  d.addEventListener('pointerdown', (e) => {
    const r = d.getBoundingClientRect();
    outside = e.target === d && (d.id === 'pop-cv' || e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
  });
  d.addEventListener('click', (e) => { if ((e.target === d && outside) || (e.target as HTMLElement).closest('[data-close]')) d.close(); });
});

function setLang(lang: string) {
  $$<HTMLButtonElement>('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  $$('[data-cv]').forEach((a) => (a.hidden = a.dataset.cv !== lang));
  $$<HTMLAnchorElement>('[data-cv-link]').forEach((a) => { a.href = a.dataset[lang]!; a.firstElementChild!.textContent = lang === 'en' ? 'Download CV (PDF)' : 'Tải CV (PDF)'; });
  const sc = document.querySelector('.cv .scroll'); if (sc) sc.scrollTop = 0;
}
$$<HTMLButtonElement>('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang!)));

// Đang gõ trên điện thoại: popup email phủ cả màn hình, các ô nằm phía trên nên bàn phím không che.
// Không đo chiều cao bàn phím vì iPhone báo số không ổn định.
const mail = document.getElementById('pop-email');
if (mail) {
  const phone = matchMedia('(max-width: 600px) and (pointer: coarse)');
  let timer = 0;
  const setTyping = (on: boolean) => document.documentElement.classList.toggle('typing', on);
  const sync = () => {
    clearTimeout(timer);
    const inField = () => phone.matches && mail.contains(document.activeElement) && !!document.activeElement?.matches('input, textarea');
    if (inField()) setTyping(true);
    else timer = window.setTimeout(() => setTyping(inField()), 250); // đợi cú chạm vào nút xong rồi mới đổi bố cục
  };
  mail.addEventListener('focusin', sync);
  mail.addEventListener('focusout', sync);
  mail.addEventListener('close', () => { clearTimeout(timer); setTyping(false); });
}
