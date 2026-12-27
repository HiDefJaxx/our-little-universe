# Our Little Universe

Avery & Leah's four-month anniversary website. Built with plain HTML, CSS and JavaScript. No build step or API key is required.

## Run locally

Open this folder in VS Code. Use the Live Server extension (if installed), or run:

```sh
python -m http.server 8000
```

Visit http://localhost:8000/. Using an HTTP server enables the optional music button.

## GitHub Pages

1. Create a repository named `our-little-universe` on GitHub. For GitHub Free, use a public repository only if both people consent to making their photos and the letter public.
2. Upload the contents of this folder (not the ZIP and not a containing folder). Keep the entire `assets` folder. The repository root must contain `index.html`, `style.css`, and `script.js`.
3. Commit directly to the `main` branch (or merge a pull request into main).
4. Open repository **Settings > Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/(root)`, and save.
5. Open the URL shown on Settings > Pages after deployment. It should resemble https://YOUR-USERNAME.github.io/our-little-universe/.
6. Test it on a phone before sharing.

Note: GitHub Pages sites are publicly accessible by default, even when a private repository is supported by the plan. A noindex tag is not access control. No personal GitHub repository has been created or published by this package.

## Customize

- `index.html`: opening message and final letter.
- `style.css`: animated sky-blue atmosphere, layout, photo gallery and responsive rules.
- `script.js`: the eight memories, star positions, image filenames, star progress and relationship counter.
- `assets/`: all 21 original selected photos and the original instrumental soundtrack, including the bowling and HomeGoods photos.

The gallery displays complete images without captions or text overlays. To add another photo, copy it into assets and add its filename and an accessibility description to the corresponding photos array in script.js.

## Mobile layout

The layout includes responsive star and gallery controls, safe-area padding for iPhone Safari, and a compact letter layout. It was visually checked at 390×844 and 375×667 CSS pixels in a browser. Test the published GitHub Pages URL on your phone, since native Safari behavior can differ.
