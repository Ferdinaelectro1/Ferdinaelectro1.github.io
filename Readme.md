# Ferdinand ATI Portfolio

Static HTML, CSS, and JavaScript portfolio hosted on GitHub Pages.

## Preview locally

```bash
./demarrer-le-site.sh
```

Or:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Add a project

1. Open `projets/projets.js`.
2. Add an object with a unique `id`, English `titre`, `description`, `image`, `tags`, `date`, and optional `lien`.
3. Keep the `id` without spaces or accents.
4. Create `projets/contenu/<id>.md` using the same `id`.
5. Place project images in `projets/images/`.
6. Open `projet.html?id=<id>` locally to verify the page.

## Publish

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```
