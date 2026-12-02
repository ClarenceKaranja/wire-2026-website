// Wildlife photos used across the site (Unsplash licence: free to use; credit given on /terms).
// Files live in public/images/photos/<name>-<width>.webp at 800, 1400, 2200 and 3000 px wide (WebP quality 86),
// made from the originals in C's "WIRE Website/Hero images" folder.

export type PhotoName = keyof typeof PHOTOS

export const PHOTO_WIDTHS = [800, 1400, 2200, 3000] as const

export const PHOTOS = {
  elephants: {alt: 'Two elephants walking through golden grassland', author: 'AJ Robsin', url: 'https://unsplash.com/photos/two-elephants-walking-on-grass-covered-ground-BuQ1RZckYW4', ratio: 1.5},
  cheetah: {alt: 'A cheetah resting in dry grass at golden hour', author: 'Fabien Bellanger', url: 'https://unsplash.com/photos/a-cheetah-rests-in-dry-grass-during-golden-hour-w3G-tPbpK5U', ratio: 1.5},
  lions: {alt: 'A lion and a cub resting on green grass', author: 'Zdeněk Macháček', url: 'https://unsplash.com/photos/brown-lion-on-green-grass-field-UxHol6SwLyM', ratio: 1.5},
  turtle: {alt: 'A green turtle swimming over a coral reef', author: 'Claus Giering', url: 'https://unsplash.com/photos/a-green-turtle-swimming-over-a-coral-reef-XDaVYRJ05sg', ratio: 1.333},
  giraffe: {alt: 'A giraffe against a clear sky with acacia trees', author: 'Mike Setchell', url: 'https://unsplash.com/photos/vV6IcuriN-k', ratio: 1.5},
  elephant: {alt: 'An elephant walking towards the camera under a cloudy sky', author: 'Nam Anh', url: 'https://unsplash.com/photos/elephant-walking-during-daytime-QJbyG6O0ick', ratio: 1.778},
  buffalo: {alt: 'A Cape buffalo in tall grass with an oxpecker on its head', author: 'Zachary Pearson', url: 'https://unsplash.com/photos/water-buffalo-on-wheat-field-thC1uwWdMfM', ratio: 1.4},
  'leopard-branch': {alt: 'A leopard lying on a tree branch in green forest', author: 'CHUTTERSNAP', url: 'https://unsplash.com/photos/leopard-on-brown-tree-branch-MpxAiNDevjU', ratio: 1.5},
  'leopard-leaves': {alt: 'A leopard resting among green leaves', author: 'Chris', url: 'https://unsplash.com/photos/leopard-lying-on-green-grass-during-daytime-zQks_RqpXzU', ratio: 1.25},
} as const

export const photoSrc = (name: PhotoName, width: (typeof PHOTO_WIDTHS)[number] = 1400) => `/images/photos/${name}-${width}.webp`
export const photoSrcSet = (name: PhotoName) => PHOTO_WIDTHS.map((w) => `${photoSrc(name, w)} ${w}w`).join(', ')
