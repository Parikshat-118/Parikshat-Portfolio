export const introDuration = 4700
export const scenes = [
  { name: 'Cosmic Cliffs', image: 'cosmic-cliffs.webp', kind: 'Carina Nebula' },
  { name: 'Cosmic Reef', image: 'cosmic-reef.webp', kind: 'Large Magellanic Cloud' },
  { name: 'Pillars of Creation', image: 'pillars.webp', kind: 'Eagle Nebula' },
  { name: 'Lunar surface', image: 'arrival.webp', kind: 'Surface EVA' },
  { name: 'Earthrise', image: 'orbit.webp', kind: 'Lunar orbit' },
  { name: 'Rover traverse', image: 'traverse.webp', kind: 'Surface traverse' },
]

// Pick and request the photograph before the first paint, including on deep links.
export const bootScript = `(() => {
  const root = document.documentElement;
  const images = ${JSON.stringify(scenes.map(scene => '/media/' + scene.image))};
  let previous = -1;
  try { const saved = sessionStorage.getItem('lunar-scene'); if (saved !== null) previous = Number(saved); } catch {}
  const valid = Number.isInteger(previous) && previous >= 0 && previous < images.length;
  const internal = valid && document.referrer.startsWith(location.origin + '/') && performance.getEntriesByType('navigation')[0]?.type !== 'reload';
  const choices = [0, 1, 2].filter(index => index !== previous);
  const index = internal ? previous : choices[Math.floor(Math.random() * choices.length)];
  root.dataset.scene = index;
  root.style.setProperty('--sky-photo', 'url("' + images[index] + '")');
  const preload = document.createElement('link');
  preload.rel = 'preload'; preload.as = 'image'; preload.href = images[index]; document.head.appendChild(preload);
  try { sessionStorage.setItem('lunar-scene', String(index)); } catch {}
  if (!internal) {
    window.lunarIntroUntil = performance.now() + ${introDuration};
    root.dataset.entryLoading = 'true';
    setTimeout(() => delete root.dataset.entryLoading, ${introDuration});
  }
})();`

export function selectScene(index) {
  document.documentElement.dataset.scene = String(index)
  document.documentElement.style.setProperty('--sky-photo', 'url("/media/' + scenes[index].image + '")')
  try { sessionStorage.setItem('lunar-scene', String(index)) } catch {}
}
