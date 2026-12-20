// Con chuột của trang: mũi tên, bàn tay khi rê vào chỗ bấm được, thanh chữ khi ở ô nhập, và nhún xuống khi nhấn.
// Nhãn bên dưới cho biết bấm vào sẽ dẫn đến đâu: lấy từ data-cursor-label, không có thì tự suy ra.
// Chỉ chạy khi máy có chuột; điện thoại và máy tính bảng giữ nguyên. Hình và chuyển động ở src/styles/cursor.css
import { CURSOR_MAX, fitLabel } from '../lib/cursor';

const text = document.documentElement.lang === 'en' ? {
  open: (n: string) => `Open ${n} ↗`, mail: 'Open your email app', call: 'Call me', jump: 'Jump to this section', type: 'Click to type',
} : {
  open: (n: string) => `Mở ${n} ↗`, mail: 'Mở ứng dụng email', call: 'Gọi cho mình', jump: 'Đến phần này', type: 'Bấm để nhập',
};
const SITES: Record<string, string> = {
  'figma.com': 'Figma', 'github.com': 'GitHub', 'apps.apple.com': 'App Store', 'play.google.com': 'CH Play', 'linkedin.com': 'LinkedIn',
  'behance.net': 'Behance', 'facebook.com': 'Facebook', 'upwork.com': 'Upwork', 't.me': 'Telegram', 'discord.com': 'Discord', 'drive.google.com': 'Google Drive',
};
const FIELD = 'textarea:not(:disabled), input:not(:disabled, [type=submit], [type=button], [type=checkbox], [type=radio], [type=file])';
const ACTION = 'a[href], button:not(:disabled), [role=button], summary, select, label, input:not(:disabled), [data-cursor-label]';
const DELAY = 120; // chờ một chút để nhãn không chớp khi chuột chỉ lướt qua
const MIN_PRESS = 110; // bấm thật nhanh vẫn kịp thấy nhún

const clean = (s?: string | null) => fitLabel((x) => x, (s ?? '').replace(/\s+/g, ' ').trim());

function labelOf(el: HTMLElement): string {
  const { cursorLabel, cursorLabelOpen } = el.dataset;
  if (cursorLabelOpen && el.getAttribute('aria-expanded') === 'true') return cursorLabelOpen;
  if (cursorLabel) return cursorLabel;
  if (el instanceof HTMLLabelElement) return text.type;
  if (el instanceof HTMLAnchorElement) {
    if (el.protocol === 'mailto:') return text.mail;
    if (el.protocol === 'tel:') return text.call;
    if (el.protocol.startsWith('http') && el.host !== location.host) {
      const host = el.hostname.replace(/^www\./, '');
      return fitLabel(text.open, SITES[host] ?? host);
    }
    if (el.getAttribute('href')!.startsWith('#')) return text.jump;
  }
  return clean(el.getAttribute('aria-label') || el.title || el.innerText);
}

function start() {
  const root = document.documentElement;
  const cur = document.createElement('div');
  cur.className = 'cur';
  cur.popover = 'manual'; // nằm ở lớp trên cùng của trình duyệt, nên nổi trên cả popup CV và email
  cur.setAttribute('aria-hidden', 'true');
  cur.innerHTML = '<div class="cur-at"><div class="cur-press"><i class="cur-arrow"></i><i class="cur-hand"></i><i class="cur-text"></i></div></div><div class="cur-tip"><span></span></div>';
  document.body.append(cur);
  const at = cur.querySelector<HTMLElement>('.cur-at')!;
  const tip = cur.querySelector<HTMLElement>('.cur-tip')!;
  const pill = tip.firstElementChild as HTMLElement;

  let x = 0, y = 0, over: Element | null = null;
  let shown = false, frame = 0;
  let action: HTMLElement | null = null, label = '', tipW = 0, tipH = 0;
  let tipTimer = 0, pressTimer = 0, pressedAt = 0;

  const draw = () => {
    frame = 0;
    if (!shown) return;
    read();
    at.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    if (!label) return;
    // Nhãn nằm dưới con chuột, không ra khỏi màn hình; gần mép dưới thì lật lên trên
    const left = Math.max(8, Math.min(x + 8 - tipW / 2, root.clientWidth - tipW - 8));
    const flip = y + 32 + tipH > root.clientHeight - 8;
    tip.classList.toggle('flip', flip);
    tip.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(flip ? y - tipH - 12 : y + 32)}px, 0)`;
  };
  const queue = () => { frame ||= requestAnimationFrame(draw); };

  /** Xem chuột đang ở trên gì rồi đổi hình và nhãn. Chạy lại ở mỗi khung hình có di chuột, vì nhãn có thể vừa đổi. */
  function read() {
    const el = over?.closest<HTMLElement>(`${FIELD}, ${ACTION}`) ?? null;
    const field = !!el?.matches(FIELD);
    cur.dataset.state = field ? 'text' : el ? 'hand' : 'arrow';
    const next = el && !field ? labelOf(el) : '';
    if (el === action && next === label) return;
    action = el;
    if (!next) {
      label = '';
      clearTimeout(tipTimer); tipTimer = 0;
      cur.classList.remove('tip');
      return;
    }
    if (next !== label) {
      label = pill.textContent = next;
      tipW = pill.offsetWidth; tipH = pill.offsetHeight;
    }
    // Đang hiện sẵn thì đổi chữ luôn, chưa hiện thì chờ
    if (!cur.classList.contains('tip') && !tipTimer) tipTimer = window.setTimeout(() => { tipTimer = 0; cur.classList.add('tip'); }, DELAY);
  }

  const hide = () => {
    if (!shown) return;
    shown = false; over = action = null; label = '';
    clearTimeout(tipTimer); tipTimer = 0;
    cur.classList.remove('tip', 'down');
    root.classList.remove('cur-on');
    if (cur.matches(':popover-open')) cur.hidePopover();
  };
  const show = () => {
    if (shown) return;
    shown = true;
    if (!cur.matches(':popover-open')) cur.showPopover();
    root.classList.add('cur-on');
  };
  const track = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return hide(); // máy vừa có chuột vừa có màn cảm ứng
    // Trong khung nhúng (Figma) trang này không nhận được vị trí chuột, nên trả lại chuột của máy
    if ((e.target as Element).tagName === 'IFRAME') return hide();
    x = e.clientX; y = e.clientY; over = e.target as Element;
    show(); queue();
  };
  addEventListener('pointermove', track, { passive: true });
  addEventListener('pointerover', track, { passive: true });
  root.addEventListener('pointerleave', hide);
  addEventListener('dragstart', hide);
  addEventListener('blur', () => cur.classList.remove('down'));

  addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return hide();
    if (e.button !== 0) return;
    clearTimeout(pressTimer);
    pressedAt = performance.now();
    cur.classList.add('down');
  }, { capture: true, passive: true });
  const release = () => {
    clearTimeout(pressTimer);
    pressTimer = window.setTimeout(() => cur.classList.remove('down'), Math.max(0, MIN_PRESS - (performance.now() - pressedAt)));
  };
  addEventListener('pointerup', release, { capture: true, passive: true });
  addEventListener('pointercancel', release, { capture: true, passive: true });

  // Chuột đứng yên nhưng thứ bên dưới vừa đổi (bấm xong, popup mở hoặc đóng): xem lại
  const look = () => requestAnimationFrame(() => {
    if (!shown) return;
    over = document.elementFromPoint(x, y);
    queue();
  });
  addEventListener('click', look);
  // Popup mở sau sẽ đè lên con chuột, nên đưa con chuột lên lại trên cùng
  const raise = new MutationObserver(() => {
    if (shown) { cur.hidePopover(); cur.showPopover(); }
    look();
  });
  document.querySelectorAll('dialog').forEach((d) => raise.observe(d, { attributeFilter: ['open'] }));
}

const mouse = matchMedia('(hover: hover) and (pointer: fine)');
if ('showPopover' in HTMLElement.prototype) {
  if (mouse.matches) start();
  else mouse.addEventListener('change', start, { once: true });
}
