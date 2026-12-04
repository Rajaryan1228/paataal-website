# Paataal Disposables

An introductory website for Paataal Disposables Private Limited, a printing mill in Kasipur, Uttarakhand. The single-page React site includes Home, About Us, Products, and Contact Us.

## Prerequisites

- Node.js 20 or later and npm
- Python 3 for the local preview server

## Run locally

If you already have the project folder, open PowerShell in that folder and skip the clone step.

```powershell
git clone https://github.com/rutwikhere/paataal.git
Set-Location paataal
```

Install the dependencies, build the site, and start the preview server:

```powershell
npm install
npm run build
python -m http.server 8767 --bind 127.0.0.1 --directory dist
```

Open [http://127.0.0.1:8767](http://127.0.0.1:8767/) in your browser. Press **Ctrl+C** in PowerShell to stop the server.

After editing the source, run `npm run build` again and refresh the browser. If the preview server is already running, use a second terminal for the build command.

## Project files

| File | Purpose |
| --- | --- |
| `src/App.jsx` | Page layout, section navigation, and footer |
| `src/site.css` | Theme, typography, and responsive styling |
| `src/motion.js` | Smooth scrolling and image reveals |
| `src/business.js` | Company information and product descriptions |
| `src/images/` | Logo, mill photos, and product photos |
| `build.mjs` | Generates the static website in `dist/` |

## Deploy

Use `npm run build` as the build command and `dist` as the publish directory on your static host. Serve the contents of `dist` at the root of the site.

The contact email opens the visitor’s email app, and the embedded Google Map requires an internet connection.
