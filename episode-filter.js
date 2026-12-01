
(() => {
  const section = document.querySelector('.wrap .videos');
  if (!section) return;
  const videos = [...section.querySelectorAll('article video[id]')];
  if (videos.length < 2) return;
  const episode = new URLSearchParams(location.search).get('episode');
  const hashEpisode = location.hash.slice(1);
  const target = videos.find(video => video.id === episode || (!episode && video.id === hashEpisode));
  if (!target) return;
  for (const video of videos) {
    const article = video.closest('article');
    article.hidden = video !== target;
    if (video !== target) video.pause();
  }
})();
