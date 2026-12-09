# Ladja Chess Club Website

The official website for the Ladja Chess Club. It shows upcoming events, club standings, and how to join. The site is built with plain HTML, CSS, and JavaScript, and is hosted for free on GitHub Pages.

## Live site

https://evian007.github.io/ladja-chess-club/#join

## Project structure

| File         | Purpose                                                    |
| ------------ | ---------------------------------------------------------- |
| `index.html` | Page structure and content                                 |
| `style.css`  | Colours, fonts, and layout                                 |
| `data.js`    | Club events and player standings (edit this one regularly) |
| `script.js`  | Builds the events list and standings table from `data.js`  |

## Updating the site

### Adding an event

Open `data.js` and add an entry to the `events` list:

```javascript
{ date: "2027-01-14", title: "Club night: blitz games" }
