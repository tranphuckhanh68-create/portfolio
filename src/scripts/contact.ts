// Kiểm tra và gửi form qua Netlify Forms. Chỉ báo "Đã gửi" khi Netlify nhận thành công.
import { EMAIL } from '../data/site';
type Field = HTMLInputElement | HTMLTextAreaElement;
const text = document.documentElement.lang === 'en' ? {
  ten: 'Please tell me your name', email: 'That email looks off, e.g. you@email.com', 'tieu-de': 'Please add a short subject', 'noi-dung': 'Please write a few lines about what you need',
  sending: 'Sending…', retry: 'Try again',
} : {
  ten: 'Bạn cho mình biết tên nhé', email: 'Email chưa đúng, ví dụ: ban@email.com', 'tieu-de': 'Bạn thêm tiêu đề ngắn nhé', 'noi-dung': 'Bạn viết vài dòng về việc cần làm nhé',
  sending: 'Đang gửi…', retry: 'Thử lại',
};

document.querySelectorAll<HTMLFormElement>('[data-contact]').forEach((form) => {
  const fields = [...form.querySelectorAll<Field>('.field input, .field textarea')];
  const fail = form.querySelector<HTMLElement>('.fail')!;
  const btn = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const sendLabel = btn.textContent;
  form.noValidate = true;

  const valid = (f: Field) => f.value.trim() !== '' && (f.name !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.value.trim()));
  const check = (f: Field) => {
    const ok = valid(f);
    f.setAttribute('aria-invalid', String(!ok));
    f.parentElement!.querySelector('.err')!.textContent = ok ? '' : text[f.name as keyof typeof text];
    return ok;
  };
  fields.forEach((f) => f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') check(f); }));

  // Popup trên mobile chia hai bước. Trên máy tính nút "Tiếp tục" ẩn và form hiện đủ các ô.
  const next = form.querySelector<HTMLButtonElement>('.step-next');
  const goTo = (step: 1 | 2) => { if (next) form.dataset.step = String(step); };
  const toStep2 = () => {
    const bad = fields.slice(0, 2).filter((f) => !check(f));
    if (bad.length) return bad[0].focus();
    goTo(2); fields[2].focus();
  };
  const dialog = form.closest('dialog');
  next?.addEventListener('click', toStep2);
  dialog?.querySelector('.back-step')?.addEventListener('click', () => { goTo(1); fields[0].focus(); });
  dialog?.addEventListener('close', () => goTo(1));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (next?.offsetParent) return toStep2(); // nhấn Enter ở bước 1
    const bad = fields.filter((f) => !check(f));
    if (bad.length) { if (fields.indexOf(bad[0]) < 2) goTo(1); return bad[0].focus(); }
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? '').trim();
    fail.hidden = true; btn.textContent = text.sending; btn.disabled = true; fields.forEach((f) => (f.disabled = true));
    let ok = false;
    try {
      // Trên máy không có Netlify nhận thư, nên không gửi và báo hỏng thay vì báo thành công giả
      if (!['localhost', '127.0.0.1'].includes(location.hostname)) {
        const body = new URLSearchParams([...data.entries()].map(([k, v]) => [k, String(v)]));
        ok = (await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() })).ok;
      }
    } catch {}
    btn.disabled = false; fields.forEach((f) => (f.disabled = false));
    if (!ok) {
      btn.textContent = text.retry; fail.hidden = false; btn.focus({ preventScroll: true });
      setTimeout(() => btn.scrollIntoView({ block: 'nearest' }), 300); // sau khi popup trở về cỡ thường
      form.querySelector<HTMLAnchorElement>('[data-mailto]')!.href = `mailto:${EMAIL}?subject=${encodeURIComponent(get('tieu-de'))}&body=${encodeURIComponent(`${get('noi-dung')}\n\n${get('ten')}\n${get('email')}`)}`;
      return;
    }
    btn.textContent = sendLabel; form.reset();
    const pop = document.getElementById('pop-email') as HTMLDialogElement;
    pop.querySelector('[data-to]')!.textContent = get('email');
    pop.querySelector<HTMLElement>('[data-view=form]')!.hidden = true;
    const done = pop.querySelector<HTMLElement>('[data-view=done]')!; done.hidden = false;
    if (!pop.open) pop.showModal();
    document.documentElement.classList.add('locked');
    done.querySelector<HTMLElement>('h2')!.focus();
    pop.addEventListener('close', () => { done.hidden = true; pop.querySelector<HTMLElement>('[data-view=form]')!.hidden = false; }, { once: true });
  });
});
