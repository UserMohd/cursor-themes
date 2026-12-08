/*
 * Cursor themes — add your own themes in this file.
 *
 * Every theme has:
 *   id             : short unique name, English letters only, no spaces
 *   name           : the label shown in the plugin's theme list
 *   normal         : image for the normal cursor
 *   pointer        : image used over buttons and links (optional)
 *   normalHotspot  : [x, y] pixel of the image that actually clicks (optional)
 *   pointerHotspot : same, for the pointer image (optional)
 *
 * An image can be:
 *   1) a direct link to a PNG  (e.g. https://i.imgur.com/xxxx.png)
 *   2) a data URI              (data:image/png;base64,....)  <- safest, works offline
 *
 * Notes:
 *   - Use 32x32 or 48x48 images (the browser limit is 128x128).
 *   - Discord blocks most outside websites (CSP), so links only work from
 *     imgur / cdn.discordapp.com / raw.githubusercontent.com.
 *     If a link doesn't work, convert the image to base64 and use a data URI.
 *   - After adding a theme, rebuild Vencord (pnpm build) and restart Discord.
 */

export interface CursorTheme {
    id: string;
    name: string;
    normal: string;
    pointer?: string;
    normalHotspot?: [number, number];
    pointerHotspot?: [number, number];
    /** Set to true for animated GIF / APNG / WebP images. Not needed for .ani files (detected automatically). */
    animated?: boolean;
}

const svg = (s: string) => `data:image/svg+xml;utf8,${encodeURIComponent(s)}`;

// ---------- Cat themes (original drawings, color is a parameter) ----------
const makeCat = (body: string, eyes: string) => svg(
    `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">` +
    `<path d="M3 3 L12 8 L20 8 L29 3 L28 18 Q28 28 16 28 Q4 28 4 18 Z" fill="${body}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>` +
    `<ellipse cx="11" cy="16" rx="3" ry="4" fill="${eyes}"/><ellipse cx="21" cy="16" rx="3" ry="4" fill="${eyes}"/>` +
    `<rect x="10" y="14" width="2" height="4" rx="1" fill="#000"/><rect x="20" y="14" width="2" height="4" rx="1" fill="#000"/>` +
    `<path d="M14 21 L18 21 L16 23 Z" fill="#ff8fa3"/></svg>`
);

const makePaw = (body: string) => svg(
    `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">` +
    `<g fill="${body}" stroke="#fff" stroke-width="1.5">` +
    `<ellipse cx="16" cy="21" rx="8" ry="7"/><circle cx="7" cy="12" r="3.5"/><circle cx="13" cy="7" r="3.5"/>` +
    `<circle cx="19" cy="7" r="3.5"/><circle cx="25" cy="12" r="3.5"/></g></svg>`
);

const blackCat = makeCat("#111", "#f5c518");
const blackPaw = makePaw("#111");
const pinkCat = makeCat("#ff8fb8", "#7a2cff");
const pinkPaw = makePaw("#ff8fb8");


export const themes: CursorTheme[] = [
    {
        id: "blackcat",
        name: "Black Cat",
        normal: blackCat,
        pointer: blackPaw,
        normalHotspot: [4, 4],
        pointerHotspot: [16, 8],
    },
    {
        id: "pinkcat",
        name: "Pink Cat",
        normal: pinkCat,
        pointer: pinkPaw,
        normalHotspot: [4, 4],
        pointerHotspot: [16, 8],
    },

    // ---------- Example: animated .ani cursor ----------
    // Convert the .ani file to base64 and use this exact prefix. The hotspot is read from the file itself.
    // {
    //     id: "myani",
    //     name: "My Animated Cursor",
    //     normal: "data:application/x-navi-animation;base64,....",
    //     pointer: "data:application/x-navi-animation;base64,....",   // optional
    // },
    //
    // ---------- Example: animated GIF / APNG ----------
    // {
    //     id: "mygif",
    //     name: "My GIF Cursor",
    //     normal: "data:image/gif;base64,....",
    //     animated: true,
    //     normalHotspot: [0, 0],
    // },

    // ---------- Example: uncomment and edit to add your own theme ----------
    // {
    //     id: "mytheme",
    //     name: "My Theme",
    //     normal: "https://i.imgur.com/XXXXXXX.png",
    //     pointer: "https://i.imgur.com/YYYYYYY.png",
    //     normalHotspot: [0, 0],
    //     pointerHotspot: [8, 0],
    // },
];
