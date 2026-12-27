/* Thanh bước: chia hộp thoại dài thành vài màn ngắn. Mỗi <section data-buoc="Tên"> trong .than là một bước.
   Nút tạo bản in chỉ hiện ở bước cuối, các bước trước có nút Tiếp. Bấm thẳng vào số nào cũng được. */
{
  const nut = (t, f) => { const b = document.createElement('button'); b.type = 'button'; b.append(...t); b.onclick = f; return b };
  for (const d of document.querySelectorAll('dialog')) {
    const S = [...d.querySelectorAll('.than > section[data-buoc]')]; if (!S.length) continue; let nay = 0; const than = d.querySelector('.than'), thanh = document.createElement('nav'); thanh.className = 'thanh'; thanh.setAttribute('aria-label', 'Các bước');
    const so = S.map((s, i) => { const b = document.createElement('b'); b.textContent = i + 1; return nut([b, s.dataset.buoc], () => den(i)) }), tiep = nut([''], () => den(nay + 1)); tiep.className = 'nut chinh tiep'; thanh.append(...so); than.before(thanh); d.querySelector('.chan').append(tiep);
    function den(i) {
      nay = i; S.forEach((s, j) => { s.hidden = j !== i }); so.forEach((b, j) => j === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); d.toggleAttribute('data-cuoi', i === S.length - 1); if (S[i + 1]) tiep.textContent = `Tiếp: ${S[i + 1].dataset.buoc}`; than.scrollTop = 0; nhan?.();
      if (d.open) for (const g of S[i].querySelectorAll('.cuon')) { const b = g.querySelector('[aria-pressed=true]'); if (b) g.scrollLeft = b.offsetLeft - g.offsetLeft - (g.clientWidth - b.offsetWidth) / 2 }
    }
    /* chưa tới bước cuối thì dòng nhắn nằm trên bản xem trước, để biết app đang làm gì */
    const p = d.querySelector('.chan > p'), san = d.querySelector('.sanX, #lSan, #tSan'), nhan = () => { const t = p.textContent, b = /^(Đang|Không|Chưa)/.test(t) && !d.hasAttribute('data-cuoi') ? t : ''; if (b) san.dataset.bao = b; else delete san.dataset.bao };
    if (p && san) new MutationObserver(nhan).observe(p, { childList: true, characterData: true, subtree: true });
    d.addEventListener('close', () => den(0)); den(0);
  }
}
