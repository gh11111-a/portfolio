(() => {
  const tablist = document.querySelector('.screen-tabs');
  const buttons = [...tablist.querySelectorAll('button')];
  const panel = document.querySelector('#screen-panel');
  const image = document.querySelector('#screen-image');
  const caption = document.querySelector('#screen-caption');
  const title = document.querySelector('#screen-title');
  const text = document.querySelector('#screen-text');

  const screens = {
    report: {
      title: '复核前，先看报告',
      text: '按项目查看检测状态和依据。发现疑似异常时，可以跳到对应时间点复核。报告支持 PDF、长图和纯文本。',
      alt: '浅色主题下使用合成测试视频生成的深度检测报告',
      image: 'app-report-light.png',
      caption: '深度检测报告 · 合成测试视频',
    },
    tools: {
      title: '直接处理当前视频',
      text: '截取画面、调整比例和分辨率，也能旋转、翻转、抽帧或处理音频。完成后可在应用里预览新视频。',
      alt: 'VideoCheck 工具箱，显示压缩、格式转换、分辨率、帧率和截取等工具',
      caption: '工具箱 · 12 种本地处理工具',
    },
    home: {
      title: '打开就能选片',
      text: '从首页打开系统相册或文件选择器。需要处理多条素材时，可以进入批量检测或回看最近的记录。',
      alt: 'VideoCheck 首页，提供选择视频、批量检测、视频信息和最近记录',
      caption: '首页 · 导入、批量检测与最近记录',
    },
  };
  tablist.setAttribute('role', 'tablist');
  panel.setAttribute('role', 'tabpanel');
  panel.tabIndex = 0;
  buttons.forEach(button => {
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', panel.id);
  });

  function show(button, focus = false) {
    const screen = screens[button.dataset.screen];
    buttons.forEach(tab => {
      tab.setAttribute('aria-selected', String(tab === button));
      tab.tabIndex = tab === button ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', button.id);
    title.textContent = screen.title;
    text.textContent = screen.text;
    image.alt = screen.alt;
    image.src = screen.image ?? ('app-' + button.dataset.screen + '.png');
    caption.textContent = screen.caption;
    if (focus) button.focus();
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => show(button));
    button.addEventListener('keydown', (event) => {
      const next = {
        ArrowRight: (index + 1) % buttons.length,
        ArrowLeft: (index + buttons.length - 1) % buttons.length,
        Home: 0,
        End: buttons.length - 1,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      show(buttons[next], true);
    });
  });
  show(buttons[0]);
})();

(() => {
  const hero = document.querySelector('.hero');
  const header = document.querySelector('.site-header');
  const buttons = [...hero.querySelectorAll('[data-hero-scene]')];
  const heading = document.querySelector('#title');
  const lead = document.querySelector('#hero-lead');
  const description = document.querySelector('#hero-description');
  const views = {
    report: [
      '视频体检助手',
      '看清视频参数，找到值得复核的画面。',
      '从分辨率和帧率，到疑似模糊、黑屏和静音。检查、裁剪、旋转、调音和报告导出，都在你的安卓手机上完成。',
    ],
    tools: [
      '剪辑与调整',
      '在手机上调整画面和声音。',
      '裁剪选区、旋转方向、修改分辨率或调整音量。处理完成后可以预览和保存新视频。',
    ],
    home: [
      '本地视频体检',
      '打开应用，直接选片。',
      '从系统相册或文件选择器导入视频，支持批量检测和本地记录。处理在手机上完成。',
    ],
  };
  let clearMist;
  buttons.forEach(button => button.addEventListener('click', () => {
    const scene = button.dataset.heroScene;
    if (hero.dataset.scene === scene) return;
    hero.dataset.scene = scene;
    [heading.textContent, lead.textContent, description.textContent] = views[scene];
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    hero.removeAttribute('data-wiping');
    void hero.offsetWidth;
    hero.setAttribute('data-wiping', '');
    clearTimeout(clearMist);
    clearMist = setTimeout(() => hero.removeAttribute('data-wiping'), 760);
  }));
  const applyScroll = () => header.classList.toggle('scrolled', scrollY > innerHeight * .3);
  addEventListener('scroll', applyScroll, { passive: true });
  addEventListener('resize', applyScroll);
  applyScroll();
})();
