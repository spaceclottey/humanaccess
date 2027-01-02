// YouTube video IDs (the part after "watch?v=" or "youtu.be/").
// Any ID still starting with "TODO" shows a "video coming soon" card.
const VIDEO_IDS = {
  trailer: "L19Xs28Tpyw",
  1: "_cMsQwAW4QE",
  2: "h_Yn00rHohU",
  3: "8tz-ZgdbNLA",
  4: "gWCx2-9jLg0",
  5: "Z0qPlnka3wI",
  6: "olpLM1vubIE",
};

document.querySelectorAll('.ha-embed').forEach(box => {
  const id = VIDEO_IDS[box.dataset.ep] || '';
  if (!id || id.startsWith('TODO')) {
    const soon = document.createElement('div');
    soon.className = 'ha-soon';
    soon.textContent = 'coming soon';
    box.appendChild(soon);
    return;
  }
  // Our own still and play button; YouTube only loads once it's clicked.
  const btn = document.createElement('button');
  btn.className = 'yt-facade';
  btn.setAttribute('aria-label', `Play ${box.dataset.title}`);
  const img = document.createElement('img');
  img.className = 'yt-thumb';
  img.alt = '';
  if (box.dataset.ep !== 'trailer') img.loading = 'lazy';
  // YouTube sends a tiny grey picture when there's no large still
  img.addEventListener('load', () => {
    if (img.naturalWidth <= 120) img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  }, { once: true });
  img.src = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  const icon = document.createElement('span');
  icon.className = 'yt-play';
  btn.append(img, icon);
  if (box.dataset.ep === 'trailer') {
    const label = document.createElement('span');
    label.className = 'yt-label';
    label.textContent = 'trailer';
    btn.append(label);
  }
  btn.addEventListener('click', () => {
    // Starting one video pauses whatever else is playing
    document.querySelectorAll('.ha-embed iframe').forEach(f =>
      f.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":[]}', '*'));
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&enablejsapi=1`;
    iframe.title = box.dataset.title;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    btn.replaceWith(iframe);
    iframe.focus();
  });
  box.appendChild(btn);
});
