export function buildUrl(input, tags) {
  const url = new URL(input);
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Нужен HTTP(S)-адрес');
  if (url.username || url.password) throw new Error('URL не должен содержать логин или пароль');
  const affiliate = [...url.searchParams.keys()].some(k =>
    /^(clid|erid|affiliate_clid|promocode|ref|referral|aff_id|i)$/i.test(k)
  );
  if (affiliate) throw new Error('Найдены потенциальные партнёрские параметры. Используйте официальный генератор партнёрской программы.');
  for (const key of ['source','medium','campaign','content','term']) {
    const value = String(tags[key] ?? '').trim();
    if (value) url.searchParams.set('utm_' + key, value);
  }
  return url.toString();
}
