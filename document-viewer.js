
(() => {
  const links = [...document.querySelectorAll('a.doc[href]')];
  const summary = document.querySelector('.script-reader > summary');
  if ((!links.length && !summary) || typeof HTMLDialogElement === 'undefined') return;

  const dialog = document.createElement('dialog');
  dialog.className = 'document-overlay';
  dialog.setAttribute('aria-labelledby', 'document-title');
  dialog.innerHTML = '<div class="document-panel"><header class="document-header"><h2 id="document-title"></h2><button type="button" class="document-close" aria-label="关闭文档">×</button></header><div class="document-content" tabindex="0"></div></div>';
  document.body.append(dialog);

  const title = dialog.querySelector('#document-title');
  const content = dialog.querySelector('.document-content');
  let trigger;
  let oldOverflow;
  let documentRequest;
  let requestNumber = 0;

  function open(element, heading) {
    trigger = element;
    oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    title.textContent = heading;
    content.textContent = '正在加载文档…';
    dialog.showModal();
    dialog.querySelector('.document-close').focus();
    content.scrollTop = 0;
  }

  function getDocuments() {
    if (!documentRequest) {
      documentRequest = fetch(new URL('document-content.json', viewerSource))
        .then(response => {
          if (!response.ok) throw new Error('文档加载失败');
          return response.json();
        })
        .catch(error => {
          documentRequest = null;
          throw error;
        });
    }
    return documentRequest;
  }

  const viewerSource = document.currentScript.src;
  for (const link of links) {
    link.addEventListener('click', async event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const request = ++requestNumber;
      open(link, link.textContent.trim());
      try {
        const documents = await getDocuments();
        const key = location.pathname.split('/').pop() + '|' + link.getAttribute('href');
        if (!documents[key]) throw new Error('文档未找到');
        if (dialog.open && request === requestNumber) {
          title.textContent = documents[key].title;
          content.innerHTML = documents[key].body;
        }
      } catch {
        if (dialog.open && request === requestNumber) content.textContent = '文档加载失败，请关闭后重试。';
      }
    });
  }

  if (summary) {
    summary.addEventListener('click', event => {
      event.preventDefault();
      ++requestNumber;
      open(summary, '豫贡绿茶茶叶礼盒广告剧本与脚本');
      const source = document.querySelector('.script-reader .script-content');
      if (source) content.innerHTML = source.innerHTML;
    });
  }

  dialog.querySelector('.document-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    ++requestNumber;
    document.body.style.overflow = oldOverflow;
    content.replaceChildren();
    trigger?.focus({ preventScroll: true });
  });
})();
