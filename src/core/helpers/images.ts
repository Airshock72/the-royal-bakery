/** /images/<file>-<width>.webp, under the site's base path. */
export const getImageUrl = (file: string, width: number): string => `${import.meta.env.BASE_URL}images/${file}-${width}.webp`
