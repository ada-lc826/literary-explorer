# London Literary Explorer — 伦敦文学探店

A London literary events and bookstore exploration analysis and recommendation tool, in Chinese (zh-CN).

Open `index.html` in a browser to use it. No build step is needed.

## What it includes

- 10 London bookshops, with verified addresses, area, vibe, and what each is best for, plus Google Maps links
- 11 literary events from December 2026 to January 2027, with source links
- Filters by area, type (bookstore visit, author talk, reading, book club, signing, poetry, exhibition), budget, and time, plus search
- A "recommend for me" picker that suggests 3 options based on your preferences

## Data

Data is current as of 2026-12-06. Check the original event links before travelling, to confirm times, prices, and availability.

Note: the photos in the Muse version are omitted here to keep the repository small; all bookshop and event data, filters, and recommendations are included.

## Data sources

This is a static, curated dataset — it is not a live API feed, and no dates, prices, or venues were invented.

- **Bookshops:** addresses were checked one by one by web search against the bookshops' own websites and public listings, including Daunt Books, Foyles, Hatchards, Waterstones Piccadilly, London Review Bookshop, Persephone Books, Stanfords, BookBar, Housmans, and Word on the Water in London, and equivalent well-known bookshops in Shanghai, Paris, Beijing, Guangzhou, and Shenzhen. Map links are generated from the verified address.
- **London events (December 2026 – January 2027):** details, dates, times, prices, and venues come from the official event or venue pages, including the London Library, the British Library, London Review Bookshop, BookBar, The Poetry Café, and Southbank Centre. Each event in the tool carries its source link.
- **Events in Shanghai, Paris, Beijing, Guangzhou, and Shenzhen:** these are listed as regular, recurring literary programmes and columns, with no specific date invented. Check the official announcement for the current session before going.
- **Photos:** bookshop photos in the Muse version were downloaded from public web sources and checked against the bookshop they are labelled with. They are omitted from this repository to keep it small; see `assets/` once uploaded.

If a listing has changed, the source link in the tool is the authoritative place to check.

## License

MIT License — see LICENSE.
