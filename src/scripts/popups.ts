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
const mail = document.getElementById('pop-email');
if (mail) {
  const root = document.documentElement;
  const phone = matchMedia('(max-width: 600px) and (pointer: coarse)');
  const vv = window.visualViewport;
  const field = 'input, textarea';
  let timer = 0, startX = 0, startY = 0;

  // iPhone tự đẩy màn hình lên khi bàn phím mở và không luôn báo lại, nên đọc vị trí ở từng khung hình
  const follow = () => {
    if (!root.classList.contains('typing')) { mail.style.translate = ''; return; }
    const y = vv && vv.scale < 1.01 ? Math.max(0, Math.round(vv.offsetTop)) : 0;
    mail.style.translate = y ? `0 ${y}px` : '';
    requestAnimationFrame(follow);
  };
  const setTyping = (on: boolean) => {
    if (root.classList.contains('typing') === on) return;
    root.classList.toggle('typing', on);
    if (on) { mail.scrollTop = 0; follow(); }
  };
  const sync = () => {
    clearTimeout(timer);
    const inField = () => phone.matches && mail.contains(document.activeElement) && !!document.activeElement?.matches(field);
    if (inField()) setTyping(true);
    else timer = window.setTimeout(() => setTyping(inField()), 250); // đợi cú chạm vào nút xong rồi mới đổi bố cục
  };
  mail.addEventListener('focusin', sync);
  mail.addEventListener('focusout', sync);
  mail.addEventListener('close', () => { clearTimeout(timer); setTyping(false); });

  // Đổi bố cục trước rồi mới mở bàn phím, để iPhone thấy ô nhập đã nằm phía trên và không đẩy màn hình
  mail.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; startY = e.touches[0].clientY; }, { passive: true });
  mail.addEventListener('touchend', (e) => {
    if (!phone.matches || root.classList.contains('typing')) return;
    const t = e.changedTouches[0];
    if (Math.hypot(t.clientX - startX, t.clientY - startY) > 10) return; // đang vuốt
    const el = e.target as HTMLElement;
    const input = (el.closest('label')?.control ?? el.closest(field)) as HTMLElement | null;
    if (!input?.matches(field)) return;
    e.preventDefault();
    setTyping(true);
    input.focus({ preventScroll: true });
  });
}
