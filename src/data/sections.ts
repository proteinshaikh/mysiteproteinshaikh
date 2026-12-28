import { YELLOW, CARMINE, GREEN, LAVENDER } from './palette';

/* Each page is a book on the home shelf, and wears that book's colour. */
export type Section = { to: string; label: string; colour: typeof YELLOW; height: number; width: number };

export const SECTIONS: Section[] = [
    { to: '/about',        label: 'About',        colour: CARMINE,  height: 78,  width: 1.05 },
    { to: '/cv',           label: 'CV',           colour: GREEN,    height: 100, width: 1.3 },
    { to: '/cover-letter', label: 'Cover Letter', colour: LAVENDER, height: 86,  width: 0.9 },
    { to: '/learnings',    label: 'Writings',     colour: CARMINE,  height: 94,  width: 1.15 },
    { to: '/books',        label: 'Bookshelf',    colour: GREEN,    height: 82,  width: 1.4 },
    { to: '/contact',      label: 'Contact',      colour: LAVENDER, height: 90,  width: 1 },
];

export function colourFor(pathname: string) {
    const path = pathname.startsWith('/articles') ? '/learnings' : pathname;
    return SECTIONS.find(s => path.startsWith(s.to))?.colour ?? YELLOW;
}
