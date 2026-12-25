export function setProgress(f: number) {
  const el = document.getElementById('loadfill');
  if (el) el.style.width = `${Math.round(f * 100)}%`;
}

export function hideLoader() {
  const el = document.getElementById('loader');
  if (!el) return;
  el.style.opacity = '0';
  window.setTimeout(() => el.remove(), 400);
}

export const isPortraitViewport = () => window.innerHeight > window.innerWidth * 1.05;
