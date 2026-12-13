# Real Estate Listings Site

A property listings site for a fictional Nigerian agency ("Sahara Homes"), built as a portfolio piece by **Ahmad Nasir Sadiq** of [MercuReal Tech Solutions](https://mercurealtechsolutions.gt.tc).

## What's inside

- **Search** by area, city, or property type, with for-sale / for-rent tabs
- **Filters** for city (Kano, Abuja, Lagos), property type, minimum bedrooms, and maximum price, plus price sorting
- **Listing cards** with naira pricing, beds/baths/size, and save-to-favorites (persisted in `localStorage`)
- **Detail view** with description, features, and the listing agent
- **Mortgage calculator** on for-sale homes — deposit and term sliders with a live monthly estimate
- **WhatsApp enquiry** — one tap opens WhatsApp to the agent with the property details pre-written
- Empty-state handling with one-click filter reset, responsive layout, dark-mode aware

Listings use gradient artwork instead of stock photos, so the demo is fully self-contained; in production each card would carry real photography from the agency's CMS.

## Tech

React 19 · TypeScript · Vite · Tailwind CSS 4

## Run it

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Contact

Want a listings site for your agency? Email **sadiqahmadnasir7@gmail.com** or message on [WhatsApp](https://wa.me/2347083947529).
