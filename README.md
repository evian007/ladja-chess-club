# Ladja Chess Club Website

The official website for the Ladja Chess Club. It shows upcoming events, club standings, and how to join. The site is built with plain HTML, CSS, and JavaScript (no build step or dependencies) and is fully responsive for mobile devices. It is hosted for free on GitHub Pages.

## Live site

https://evian007.github.io/ladja-chess-club/

## Features

- 📱 **Mobile-responsive design** – Optimized layout for phones, tablets, and desktops
- 🎯 **Simple and fast** – No build tools, no dependencies
- 🏆 **Standings table** – Auto-sorted by player rating
- 📅 **Event listing** – Upcoming club events

## Project structure

| File         | Purpose                                                               |
| ------------ | --------------------------------------------------------------------- |
| `index.html` | Page structure and content (events, standings, and join sections)     |
| `style.css`  | Colours, fonts, and responsive layout (mobile-first approach)        |
| `data.js`    | Club events and player standings (edit this one regularly)            |
| `scripts.js` | Builds the events list and standings table from the data in `data.js` |
| `LICENSE`    | Project license                                                       |

## Updating the site

### Adding an event

Open `data.js` and add an entry to the `events` list:

```javascript
{ date: "2027-01-14", title: "Club night: blitz games" }
```

Events are shown in the order they are listed, as `date: title`.

### Updating standings

Edit the `players` list in `data.js`:

```javascript
{ name: "Zeljko", rating: 1500, wins: 8, draws: 2, losses: 3 }
```

`rating` must be a number. The standings table is sorted automatically by rating (highest first) and ranks are assigned for you.

### Changing meeting details or contact

The meeting time, location, and contact email are in the "Join the club" section of `index.html`.

## Running locally

Open `index.html` in a browser, or serve the folder with any static server, for example:

```bash
python3 -m http.server
```

Then visit http://localhost:8000.

## Responsive design

The site includes a mobile breakpoint (`@media (max-width: 600px)`) that:
- Adjusts padding and margins for smaller screens
- Reduces font sizes for better fit
- Optimizes table display for mobile viewing

## Deployment

The site is published with GitHub Pages from the repository root. Pushing changes to the main branch updates the live site automatically.

## License

See [LICENSE](LICENSE).
