// YouTube video IDs (the part after "watch?v=" or "youtu.be/").
// Any ID still starting with "TODO" shows a "video coming soon" card.
const VIDEO_IDS = {
  trailer: "-M9BoAjQBAo",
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
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
  iframe.title = box.dataset.title;
  if (box.dataset.ep !== 'trailer') iframe.loading = 'lazy';
  iframe.allow = 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  box.appendChild(iframe);
});
