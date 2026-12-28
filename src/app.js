// HUM — preview page behaviour.
// No build step and no dependencies: this file runs as-is in the browser.

const ASSETS = [
  { path: '/public/media/HUM.mp4', label: 'HUM.mp4', note: 'the film' },
  { path: '/public/media/town.jpg', label: 'town.jpg', note: 'still — the town' },
  { path: '/public/media/boy.jpg', label: 'boy.jpg', note: 'still — the boy' },
  { path: '/public/media/poster.jpg', label: 'poster.jpg', note: 'player poster frame' },
];

const player = document.getElementById('player');
const clock = document.getElementById('clock');
const list = document.getElementById('assets');

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function formatSize(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

function renderClock() {
  const total = Number.isFinite(player.duration) ? player.duration : 86;
  clock.textContent = `${formatTime(player.currentTime)} / ${formatTime(total)}`;
}

function renderAssets(sizes) {
  list.textContent = '';
  for (const asset of ASSETS) {
    const item = document.createElement('li');

    const link = document.createElement('a');
    link.href = asset.path;
    link.textContent = asset.label;
    link.setAttribute('download', '');

    const note = document.createElement('span');
    note.className = 'size';
    const size = formatSize(sizes.get(asset.path));
    note.textContent = size ? `${asset.note} · ${size}` : asset.note;

    item.append(link, note);
    list.append(item);
  }
}

async function loadAssets() {
  const sizes = new Map();
  await Promise.all(
    ASSETS.map(async (asset) => {
      try {
        const response = await fetch(asset.path, { method: 'HEAD' });
        if (!response.ok) return;
        sizes.set(asset.path, Number(response.headers.get('content-length')));
      } catch {
        // A missing size is cosmetic; the link still works.
      }
    })
  );
  renderAssets(sizes);
}

player.addEventListener('loadedmetadata', renderClock);
player.addEventListener('timeupdate', renderClock);
player.addEventListener('durationchange', renderClock);

renderClock();
loadAssets();
