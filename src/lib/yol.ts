// Site alt klasörde (GitHub Pages: /<depo-adı>/) yayınlanınca bağlantılar bozulmasın diye
// tüm iç adresler bu yardımcıyla yazılır. BASE_URL trailingSlash: 'always' ile hep "/" ile biter.
export const yol = (p = ''): string => import.meta.env.BASE_URL + p.replace(/^\//, '');
