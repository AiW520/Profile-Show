export function getPerformanceHints() {
  if (typeof window === 'undefined') return { reducedMotion: false, saveData: false, slowConnection: false, isLowEndDevice: false };

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav: any = navigator as any;
  const saveData = !!(nav && nav.connection && nav.connection.saveData);
  const effectiveType = nav && nav.connection && nav.connection.effectiveType ? String(nav.connection.effectiveType) : '';
  const slowConnection = effectiveType.includes('2g') || effectiveType.includes('3g') || effectiveType === '';

  const deviceMemory = (navigator as any).deviceMemory || 4;
  const hw = navigator.hardwareConcurrency || 4;
  const isLowEndDevice = deviceMemory <= 1.5 || hw <= 2 || /Mobi|Android/i.test(navigator.userAgent || '');

  return { reducedMotion, saveData, slowConnection, isLowEndDevice };
}
