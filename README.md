# Harmony Menu — React + Vite (Auto-photos + Matching Colors)

A brand-new colorful website that:
- Automatically picks food photos **by dish name** (name → slug → image in `/src/assets/menu/`)
- Uses a **harmonious color palette** (teal + sand + plum + rose)
- Has Menu, Gallery, and QR pages

## Run
```bash
npm install
npm run dev
```
Open the local URL (e.g., http://localhost:5173).

## Add Your Real Photos
Put images in:
```
src/assets/menu/
```
Name them like the dish (lowercase, spaces → hyphens). Examples:
```
Chicken Shawarma   ->  chicken-shawarma.jpg
Hummus with Meat   ->  hummus-with-meat.webp
Still Water 0.5L   ->  still-water-0-5l.png
```
Supported: `.jpg .jpeg .png .webp .svg`

You **do not** need to add `img` in `menu.json` — the app finds photos by name automatically. If you want to override, pass `"img": "/src/assets/menu/custom.jpg"` on the item.

## Customize Colors
Open `src/index.css` and adjust the `--teal`, `--sand`, `--plum`, `--rose` variables.

## Deploy
Push to GitHub → deploy on Vercel (Framework: Vite, Build: `npm run build`, Output: `dist`).

Enjoy!
