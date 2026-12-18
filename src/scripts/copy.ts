// Nút [data-copy]: sao chép giá trị của thuộc tính, để trống thì sao chép địa chỉ trang
const [done, failed] = document.documentElement.lang === 'en' ? ['Copied', 'Could not copy'] : ['Đã sao chép', 'Chưa sao chép được'];
document.querySelectorAll<HTMLElement>('[data-copy]').forEach((btn) => {
  const label = btn.querySelector<HTMLElement>('[data-copy-label]')!;
  const text = label.textContent;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy || location.href);
      label.textContent = done;
    } catch {
      label.textContent = failed;
    }
    setTimeout(() => (label.textContent = text), 1600);
  });
});
