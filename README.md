# Wooden Game Book

A marketing and WhatsApp-ordering website for the **Wooden Game Book** — a wooden book that opens like a real book with three inside board pages (Ludo, Chess, Nine Men's Morris) and four playable games (including Draughts on the chessboard using the 24 Morris pieces).

## Getting Started

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Editing Content & Settings

All brand, pricing, contact, and product details live in one config file and four content files:

- **`src/config/site.js`** — Brand name, tagline, price, WhatsApp number, phone, email, city, delivery flags (`deliveryAcrossPakistan`, `cashOnDelivery`), dimensions, wood type, and social links. Any field containing `TODO` or `____` is automatically hidden from visitors or replaced with a friendly fallback (such as `"Contact us for price"`).
- **`src/content/home.js`** — Hero copy, "Four games, three boards" cards, "One set, two games" copy, "How it works" steps, "What's in the box" checklist, features, and gallery image list.
- **`src/content/games.js`** — Setup, rules, and goals for Chess, Draughts (Checkers), Nine Men's Morris, and Ludo.
- **`src/content/faq.js`** — Frequently asked questions and care instructions.
- **`src/content/manual.js`** — User manual description, PDF path, and 8-section list.

## Adding Real Photos & Manual PDF

### Product Photos (`public/images/`)
Until real photos are added, the site renders custom SVG illustrations automatically. To use your own photos, place them in `public/images/` with these exact filenames:

- `public/images/hero.jpg` — Main product photo (open wooden book / chessboard)
- `public/images/drawer.jpg` — 4-compartment drawer holding the pieces
- `public/images/stand.jpg` — Wooden book standing upright with the two stand sticks
- `public/images/pieces.jpg` — Chess pieces, 24 Morris/Draughts pieces, Ludo tokens, and die

### User Manual PDF (`public/manual/`)
Place your A5 reading-copy PDF at:

- `public/manual/Wooden_Game_Book_Manual_Reading_Copy_A5.pdf`
