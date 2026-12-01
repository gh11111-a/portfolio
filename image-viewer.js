
(() => {
  const links = [...document.querySelectorAll('main figure a')].filter(link => {
    const img = link.querySelector('img');
    return img && /\.(?:png|jpe?g|webp|gif|avif)(?:[?#]|$)/i.test(link.getAttribute('href'));
  });
  const standalone = [...document.querySelectorAll('main .section > img')];
  if (!links.length && !standalone.length) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'image-viewer';
  dialog.setAttribute('aria-label', '图片预览');
  dialog.innerHTML = '<div class="image-viewer-stage"><img alt=""><button type="button" class="image-viewer-prev" aria-label="上一张">‹</button><button type="button" class="image-viewer-next" aria-label="下一张">›</button><button type="button" class="image-viewer-close" aria-label="关闭图片">×</button><div class="image-viewer-count" aria-live="polite"></div></div>';
  document.body.append(dialog);
  const image = dialog.querySelector('img');
  const previous = dialog.querySelector('.image-viewer-prev');
  const next = dialog.querySelector('.image-viewer-next');
  const count = dialog.querySelector('.image-viewer-count');
  let gallery = [];
  let index = 0;
  let trigger;
  let oldOverflow;

  function show(position) {
    index = (position + gallery.length) % gallery.length;
    const item = gallery[index];
    const thumbnail = item.tagName === 'A' ? item.querySelector('img') : item;
    image.src = item.tagName === 'A' ? item.href : item.src;
    image.alt = thumbnail.alt || '作品图片';
    count.textContent = gallery.length > 1 ? (index + 1) + ' / ' + gallery.length : '';
    previous.hidden = next.hidden = gallery.length < 2;
  }

  function open(item) {
    const section = item.closest('section') || document.querySelector('main');
    gallery = [...links, ...standalone].filter(element => section.contains(element));
    index = gallery.indexOf(item);
    if (index < 0) return;
    trigger = item;
    oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    show(index);
    dialog.showModal();
    dialog.querySelector('.image-viewer-close').focus();
  }

  for (const link of links) {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      open(link);
    });
  }

  for (const item of standalone) {
    item.tabIndex = 0;
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', '查看大图：' + item.alt);
    item.addEventListener('click', () => open(item));
    item.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open(item);
      }
    });
  }

  previous.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  dialog.querySelector('.image-viewer-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.classList.contains('image-viewer-stage')) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(index - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(index + 1); }
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = oldOverflow;
    image.removeAttribute('src');
    trigger?.focus({ preventScroll: true });
  });
})();
