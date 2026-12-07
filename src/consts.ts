// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'MUM Kämpfelbach';
export const SITE_DESCRIPTION = 'Website von Mensch & Umwelt Kämpfelbach';

export const hasRealImage = (path?: string) => Boolean(path) && !path!.endsWith('default_image.png');
