// Mở và đóng popup, đổi ngôn ngữ CV
const $$ = <T extends HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const lock = () => document.documentElement.classList.toggle('locked', !!document.querySelector('dialog[open]'));

$$<HTMLElement>('[data-open]').forEach((el) => el.addEventListener('click', (e) => {
  const d = document.getElementById(`pop-${el.dataset.open}`) as HTMLDialogElement | null;
  const m = e as MouseEvent;
  if (!d || m.ctrlKey || m.metaKey || m.shiftKey) return; // giữ thao tác mở tab mới
  e.preventDefault();
  if (d.id === 'pop-cv') showDoc(el.dataset.doc ?? 'resume'); // huy hiệu chứng chỉ mở thẳng tài liệu của nó
  if (!d.open) d.showModal();
  d.focus(); // iPhone tự chọn phần tử đầu tiên và hiện viền cam, nên chọn cả popup
  lock();
  if (el.dataset.part) showPart(Number(el.dataset.part));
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
  $$<HTMLAnchorElement>('[data-cv-link]').forEach((a) => (a.href = a.dataset[lang]!));
  // Nhãn nút tải và dòng "ID thông tin xác thực" đổi theo ngôn ngữ CV đang chọn
  $$('.cv [data-label-vn]').forEach((b) => (b.firstElementChild!.textContent = b.dataset[lang === 'en' ? 'labelEn' : 'labelVn']!));
  $$('.cv .cred [data-vn]').forEach((s) => (s.textContent = s.dataset[lang]!));
  const sc = document.querySelector('.cv .scroll'); if (sc) sc.scrollTop = 0;
}
$$<HTMLButtonElement>('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang!)));

// Chọn tài liệu trong popup CV: thanh bên trên máy tính, mũi tên trước/sau trên mobile
const cv = document.getElementById('pop-cv');
const order = $$<HTMLButtonElement>('.docs [data-go]').map((b) => b.dataset.go!);
function showDoc(key: string) {
  if (!cv || !order.includes(key)) return;
  cv.dataset.doc = key;
  $$<HTMLButtonElement>('.docs [data-go]', cv).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.go === key)));
  $$('[data-pane]', cv).forEach((p) => (p.hidden = p.dataset.pane !== key));
  $$('[data-btn]', cv).forEach((b) => (b.hidden = b.dataset.btn !== key));
  const i = order.indexOf(key);
  $$<HTMLButtonElement>('[data-step]', cv).forEach((b) => (b.disabled = i + Number(b.dataset.step) < 0 || i + Number(b.dataset.step) >= order.length));
  const sc = cv.querySelector('.scroll'); if (sc) sc.scrollTop = 0;
}
// Trang có nhiều ảnh (Certificate): cuộn tới ảnh thứ n, bỏ qua ảnh chỉ dành cho màn khác
function showPart(n: number) {
  const pane = cv?.querySelector<HTMLElement>('[data-pane]:not([hidden])');
  const img = pane && $$<HTMLImageElement>('img', pane).filter((i) => i.offsetParent)[n - 1];
  const sc = cv?.querySelector<HTMLElement>('.scroll');
  if (img && sc) sc.scrollTop = img.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 16;
}
if (cv) {
  cv.addEventListener('click', (e) => {
    const m = e as MouseEvent;
    const go = (e.target as HTMLElement).closest<HTMLElement>('[data-go]');
    if (go && !(go.tagName === 'A' && (m.ctrlKey || m.metaKey || m.shiftKey))) { e.preventDefault(); showDoc(go.dataset.go!); return; }
    const step = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-step]');
    if (step) showDoc(order[order.indexOf(cv.dataset.doc!) + Number(step.dataset.step)]);
  });
}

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
