# X&ME — Introduction V22 responsive (test GitHub Pages)

## Mettre en ligne pour tester sur iPhone / iPad

1. Créer un dépôt GitHub dédié à ce test, par exemple xme-intro-test. Sur le plan gratuit, choisir un dépôt public si nécessaire pour utiliser Pages. Ne pas ajouter de données privées ou de secrets.
2. Extraire entièrement l'archive ZIP. Envoyer **le contenu** à la racine du dépôt (le fichier index.html, styles.css, intro.js, le dossier assets et les autres fichiers). Conserver la structure exacte. Le ZIP lui-même ne doit pas être publié comme une page.
3. Valider les fichiers dans la branche main.
4. Dans GitHub, ouvrir Settings → Pages → Build and deployment, choisir Deploy from a branch, puis main et /(root), enregistrer.
5. Quand GitHub Pages indique que le site est en ligne, ouvrir son URL depuis le téléphone (format habituel : https://IDENTIFIANT.github.io/xme-intro-test/).
6. Tester le mode portrait, le mode paysage, la rotation avant et après l'apparition du header, les deux bulles, le menu et le formulaire.

## Fonctionnement

- Les médias de la V22 autonome sont séparés, sans transformation. Le site utilise des chemins relatifs, donc fonctionne aussi dans un sous-dossier GitHub Pages.
- L'introduction vidéo démarre seulement en mode desktop (écran paysage suffisamment grand). En mode compact, le navigateur ne demande pas le WebM : il affiche la dernière pose de XO.
- Détection compacte : écran portrait, largeur ≤ 820 px CSS ou hauteur ≤ 439 px CSS. Une rotation ne rejoue pas l'introduction.
- PREVIEW_ONLY=true dans intro.js : les liens de destinations affichent la note de prévisualisation, car les pages finales ne sont pas incluses. Le formulaire ouvre la messagerie avec l'adresse contact@xandme.fr ; aucun envoi serveur ni faux accusé de réception.
- Pour l'intégration ultérieure, connecter les routes et l'API contact, désactiver PREVIEW_ONLY, puis revoir le réglage noindex.
- Ce dépôt de test ne nécessite ni npm, ni serveur Node, ni Supabase.

Documentation GitHub Pages : https://docs.github.com/fr/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
