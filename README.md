# 📟 Pokédex App

A browser-based Pokédex built with vanilla HTML, CSS, and JavaScript. Search any Pokémon by name or ID and see its sprite displayed on a retro-styled Pokédex interface powered by the free [PokéAPI](https://pokeapi.co/).

---

## 📸 Preview

> A red Pokédex UI with a search bar, display screen, d-pad controls, and a cyan grid panel — styled to match the classic handheld design.

---

## 🗂️ Project Structure

```
pokedex/
├── index.html       # Main HTML structure
├── pokomo.css       # Layout & structural styles
├── styles.css       # Colors, decoration & visual polish
├── app.js           # Pokémon fetch logic & DOM interaction
└── README.md        # You are here
```

---

## ⚙️ How It Works

1. The user types a Pokémon name or ID into the search bar
2. `app.js` sends a `fetch()` request to the PokéAPI
3. The returned JSON data is parsed for the sprite URL
4. The sprite is injected into the `<img>` inside the screen display
5. Stats, types, and abilities are logged to the console

---

## 🌐 API Reference

This project uses **[PokéAPI v2](https://pokeapi.co/docs/v2)** — completely free, no API key required.

### Base URL

```
https://pokeapi.co/api/v2/
```

### Endpoints Used

| Endpoint | Description |
|---|---|
| `/pokemon/{name or id}` | Sprite, stats, types, abilities, moves |
| `/pokemon-species/{name or id}` | Pokédex flavour text & genus |
| `/evolution-chain/{id}` | Full evolution chain data |
| `/ability/{name or id}` | Ability descriptions |

### Example Request

```js
fetch('https://pokeapi.co/api/v2/pokemon/pikachu')
  .then(res => res.json())
  .then(data => console.log(data));
```

### Sprite Path

The best quality image for each Pokémon lives at:

```js
data.sprites.other['official-artwork'].front_default
```

---

## 🚀 Getting Started

No build tools or installs needed. Just open the project in a browser.

### Option 1 — Open directly

```bash
# Clone or download the project
git clone https://github.com/your-username/pokedex-app.git

# Open index.html in your browser
open index.html
```

### Option 2 — Live server (recommended for development)

If you use VS Code, install the **Live Server** extension then right-click `index.html` → _Open with Live Server_.

Or with Node.js:

```bash
npx serve .
```

---

## 🎮 Usage

| Action | Result |
|---|---|
| Type a name (e.g. `charizard`) and click 🔍 | Loads that Pokémon's sprite |
| Type an ID (e.g. `25`) and press **Enter** | Loads Pokémon by Pokédex number |
| Open browser DevTools console | See full stats, types & abilities |

---

## 🏗️ Built With

| Technology | Purpose |
|---|---|
| HTML5 | Structure & layout |
| CSS3 (2 stylesheets) | Styling — layout separated from decoration |
| Vanilla JavaScript | API calls & DOM manipulation |
| [PokéAPI](https://pokeapi.co/) | Pokémon data source |
| [Font Awesome](https://fontawesome.com/) | Search icon |
| [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) | Retro pixel font |

---

## 🎨 CSS Architecture

The styles are intentionally split into two files:

- **`pokomo.css`** — all structural concerns: `display`, `flex`, `grid`, `width`, `height`, `padding`, `border-radius`. No colours.
- **`styles.css`** — all visual decoration: background colours, shadows, hover states, the LCD screen tint. No layout.

This separation makes it easy to re-theme the Pokédex without touching layout, or restructure the layout without touching colours.

---

## 🔌 Extending the Project

Here are some ideas for taking it further:

- **Show stats on the screen** — render HP, Attack, Defense as bars inside `#screenTwo`
- **Type badges** — display coloured type pills (Fire, Water, etc.) using the type colour convention
- **Pokédex description** — fetch `pokemon-species` to show the flavour text below the sprite
- **Evolution chain** — add an evolution viewer using `/evolution-chain/{id}`
- **Random Pokémon button** — generate a random ID between 1–1025 and fetch it
- **Favourites** — save favourite Pokémon to `localStorage`

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Credits

- Pokémon data provided by [PokéAPI](https://pokeapi.co/) — free and open source
- Pokémon and all related names are trademarks of Nintendo / Game Freak
- UI design inspired by the original Game Boy Pokédex handheld
