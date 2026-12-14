# WebBFF

Static website for **Buffalo Forge & Foundry**, a maker-space in Georgetown, Kentucky teaching forging, casting and small-batch manufacturing.

## Contents

The site lives in `buffalo-forge-foundry/`. `buffalo-forge-foundry.zip` is a packaged copy of the same folder.

| Path | Purpose |
|------|---------|
| `index.html` | Home page |
| `about.html` | About page |
| `services.html` | Services page |
| `contact.html` | Contact page |
| `css/style.css` | Site styles |
| `js/main.js` | Site scripts |
| `images/` | Site images. See `images/README.md` for the filenames the pages look for first |

## Running it locally

There is no build step. Open `buffalo-forge-foundry/index.html` in a browser, or serve the folder:

```
cd buffalo-forge-foundry
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Images

The pages look for the files listed in `buffalo-forge-foundry/images/README.md` first and fall back to the existing site's copies when a file is missing. Drop a file with the exact filename into `images/` to replace a fallback.
