# Nisha Fathima & Sinan Muhammad — Wedding Invitation

A premium, Islamic-themed wedding invitation website with a live countdown and an RSVP form backed by a small Node.js/Express server.

## What's inside

```
wedding-invite/
├── server.js          Express server + RSVP API
├── package.json
├── data/
│   └── rsvps.json      RSVP responses are stored here (auto-created)
└── public/
    ├── index.html       The invitation page
    ├── css/style.css     All styling
    └── js/script.js      Countdown + RSVP form logic
```

## Running it locally

1. Install [Node.js](https://nodejs.org) (v16 or later).
2. Open a terminal in this folder and install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Open your browser at **http://localhost:3000**

## Editing the details

- **Names, date, venue, times** — edit the text directly in `public/index.html` (hero section and the "Details" cards).
- **Countdown target** — edit the `WEDDING_DATE` constant near the top of `public/js/script.js`.
- **Colors / fonts** — all design tokens are declared as CSS variables at the top of `public/css/style.css` under `:root`.

## RSVP data

Every submission through the form is saved as a JSON entry in `data/rsvps.json`, and you can see a quick summary (total responses, attending count, guest count) by visiting:

```
http://localhost:3000/api/rsvp
```

This endpoint has no authentication, so if you deploy this publicly, put it behind a password or remove the GET route.

## Deploying

This is a standard Express app, so it runs on any Node host (Render, Railway, an EC2/VPS, etc.). Just run `npm install && npm start`, and make sure the `data` folder is writable.
