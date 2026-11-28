export const introDuration = 3400
export const nightSkyPhoto = '/media/night-sky.webp'
export const homePhotos = ['pillars-hero.webp', 'cosmic-cliffs.webp']
export const sectionPhotos = {
  projects: 'cosmic-reef.webp',
  about: 'traverse.webp',
  research: 'pillars.webp',
  resume: 'tarantula.webp',
  contact: 'orbit.webp',
}
export const photoUrl = name => '/media/' + name

// Request the page photograph early so it is ready after the intro.
export const bootScript = `(() => {
  const root = document.documentElement;
  const homePhotos = ${JSON.stringify(homePhotos)};
  const sectionPhotos = ${JSON.stringify(sectionPhotos)};
  const navigation = performance.getEntriesByType('navigation')[0]?.type;
  const internal = document.referrer.startsWith(location.origin + '/') && navigation !== 'reload';
  let previous;
  try { previous = sessionStorage.getItem('lunar-home-photo'); } catch {}
  const choices = homePhotos.filter(photo => photo !== previous);
  const home = !homePhotos.includes(previous)
    ? homePhotos[0]
    : internal ? previous : choices[Math.floor(Math.random() * choices.length)];
  const route = location.pathname.split('/')[1];
  const photo = Object.hasOwn(sectionPhotos, route) ? sectionPhotos[route] : home;
  root.dataset.homePhoto = home;
  root.style.setProperty('--sky-photo', 'url("/media/' + photo + '")');
  const preload = document.createElement('link');
  preload.rel = 'preload'; preload.as = 'image'; preload.href = '/media/' + photo; document.head.appendChild(preload);
  try { sessionStorage.setItem('lunar-home-photo', home); } catch {}
  if (!internal && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.lunarIntroUntil = performance.now() + ${introDuration};
    root.dataset.entryLoading = 'true';
    const sky = document.createElement('link');
    sky.rel = 'preload'; sky.as = 'image'; sky.href = ${JSON.stringify(nightSkyPhoto)}; document.head.appendChild(sky);
    setTimeout(() => delete root.dataset.entryLoading, ${introDuration});
  }
})();`
