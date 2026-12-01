/* =====================================================================
   Page "article" d'un projet — ATI Ferdinand
   Lit l'identifiant du projet dans l'URL (projet.html?id=xxx),
   affiche l'en-tête depuis projets/projets.js, puis charge et affiche
   le contenu du fichier Markdown projets/contenu/xxx.md
   (Tu n'as pas besoin de toucher à ce fichier.)
   ===================================================================== */

document.addEventListener('DOMContentLoaded', function () {

    const IMAGE_FALLBACK = 'images/logo_ferdinaelectro.png';

    // Construit le chemin d'une image : lien complet OU fichier du dossier projets/images/
    function cheminImage(image) {
        if (!image) return IMAGE_FALLBACK;
        return /^https?:\/\//.test(image) ? image : 'projets/images/' + image;
    }

    // Récupère l'id demandé dans l'URL (projet.html?id=xxx)
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    const projets = (typeof PROJETS !== 'undefined') ? PROJETS : [];
    const projet = projets.find(p => p.id === id);

    const article = document.getElementById('article');
    const titleEl = document.getElementById('projectTitle');

    // --- Project not found ---------------------------------------------
    if (!projet) {
        titleEl.textContent = "Project not found";
        article.innerHTML = `
            <p>Sorry, this project does not exist or the address is incorrect.</p>
            <p><a href="index.html#projects">← Back to the project list</a></p>`;
        return;
    }

    // --- En-tête du projet ----------------------------------------------
    document.title = projet.titre + " - ATI Ferdinand";
    titleEl.textContent = projet.titre;

    const meta = document.getElementById('projectMeta');
    if (projet.date) {
        meta.innerHTML = `<span><i class="far fa-calendar"></i> ${projet.date}</span>`;
    }

    document.getElementById('projectTags').innerHTML = (projet.tags || [])
        .map(t => `<span class="project-tag">${t}</span>`)
        .join('');

    // Image de couverture
    const cover = document.getElementById('projectCover');
    cover.innerHTML = `<img src="${cheminImage(projet.image)}" alt="${projet.titre}"
        onerror="this.onerror=null;this.src='${IMAGE_FALLBACK}'">`;

    // Lien externe éventuel (GitHub, vidéo...) en bas de l'article
    if (projet.lien) {
        document.getElementById('articleFooter').innerHTML = `
            <a class="btn btn-outline-dark" href="${projet.lien}" target="_blank" rel="noopener">
                <i class="fas fa-external-link-alt"></i> View project online
            </a>`;
    }

    // --- Chargement du contenu Markdown ---------------------------------
    // Si le site est ouvert en double-clic (protocole file://), le navigateur
    // interdit la lecture des fichiers .md : on prévient l'utilisateur.
    if (window.location.protocol === 'file:') {
        article.innerHTML = messageServeurLocal();
        return;
    }

    const cheminMd = 'projets/contenu/' + encodeURIComponent(projet.id) + '.md';

    fetch(cheminMd)
        .then(reponse => {
            if (!reponse.ok) throw new Error('File not found : ' + cheminMd);
            return reponse.text();
        })
        .then(markdown => {
            // Conversion Markdown -> HTML
            article.innerHTML = marked.parse(markdown);

            // Les images écrites simplement (ex : ![](montage.jpg)) pointent
            // automatiquement vers projets/images/
            article.querySelectorAll('img').forEach(img => {
                const src = img.getAttribute('src') || '';
                if (!/^https?:\/\//.test(src) && !src.startsWith('projets/')) {
                    img.src = cheminImage(src.replace(/^.*[\\/]/, ''));
                }
                img.loading = 'lazy';
            });

            // Les liens externes s'ouvrent dans un nouvel onglet
            article.querySelectorAll('a[href^="http"]').forEach(a => {
                a.target = '_blank';
                a.rel = 'noopener';
            });

            // Coloration syntaxique des blocs de code (C++, etc.)
            if (window.hljs) {
                article.querySelectorAll('pre code').forEach(bloc => hljs.highlightElement(bloc));
            }
        })
        .catch(() => {
            article.innerHTML = `
                <p>The content for this project has not been written yet.</p>
                <p style="color:#95a5a6">To add it, create the file
                <code>projets/contenu/${projet.id}.md</code> and write the article inside it.</p>`;
        });


    /* ---------------------------------------------------------------
       Éléments d'interface communs (menu mobile, retour en haut, année)
       --------------------------------------------------------------- */
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function () {
            const ouvert = navLinks.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', ouvert);
            navToggle.querySelector('i').className = ouvert ? 'fas fa-times' : 'fas fa-bars';
        });
    }

    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', function () {
        if (backToTop) backToTop.classList.toggle('show', window.pageYOffset > 400);
    });
    if (backToTop) {
        backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();


    function messageServeurLocal() {
        return `
            <div class="notice">
                <h3><i class="fas fa-info-circle"></i> Almost ready!</h3>
                <p>To read the detailed project content on your computer, you need
                to run a small local server (the browser blocks file reads
                when the page is opened by double-clicking).</p>
                <p><strong>It is very simple:</strong></p>
                <ol>
                    <li>Double-click the file <code>demarrer-le-site.sh</code>
                    (or run <code>python3 -m http.server</code> inside the website folder).</li>
                    <li>Open your browser at <code>http://localhost:8000</code></li>
                </ol>
                <p>👉 Once your website is published online (GitHub Pages...), everything works
                automatically, without any extra setup.</p>
            </div>`;
    }
});
