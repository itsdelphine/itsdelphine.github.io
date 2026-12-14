# Carte de vœux 2027 – projet de départ (v2)

Page web animée avec GSAP : tout se joue au défilement.

## Lancer
Ouvre `index.html` dans le navigateur (internet nécessaire : GSAP et la police Figtree sont chargés depuis des CDN).
Pour un aperçu "propre" : extension VS Code **Live Server**, ou `npx serve`.

## Fichiers
- `index.html` : le dessin SVG (chiffres, forme PAF, jets d'eau, masque) et le message
- `style.css` : couleurs (variables en haut), police Figtree Bold 700, mise en page
- `script.js` : l'animation (commentée, pensée pour débuter)

## Séquence d'animation
1. Ouverture : les chiffres glissent en place (2 à gauche, 0 et 7 à droite). La flèche « Fais défiler » (Figtree Light, avec rebond) disparaît dès que tu défiles.
2. Morphing de la forme blanche : PAF → TREE-2 → O → BAS
3. BAS-MOV : les 5 jets d’eau jaillissent par vagues, puis s’envolent ; ensuite seulement le bassin devient buisson
4. BAS → BUSH → PAF (retour à l'état de départ)
5. Les chiffres, sortis de l’écran pendant le morphing, reviennent sur le PAF, le traversent (changement de couleur) puis se posent : état final = le JPG
6. La carte s'estompe, le message apparaît mot par mot

## Réglages rapides (dans `script.js`)
- `PX_PAR_SECONDE` : vitesse de défilement (plus petit = plus rapide ; la page totale fait environ 12 000 px)
- `power1.inOut` dans `morph()` : le « rythme » des transformations
- `shapeIndex` : si un morphing se tord bizarrement, utilise `morphSVG: { shape: FORMES[nom], shapeIndex: 3 }`
- `80` / `-80` : distance parcourue par les chiffres
- `PAUSE` : pause entre deux étapes

## Mettre en ligne (Netlify)
1. Va sur app.netlify.com/drop et glisse-y le dossier `voeux-2027` : tu obtiens une adresse en `xxx.netlify.app`.
2. Crée un compte gratuit pour garder le site en ligne (sans compte il est temporaire).
3. Dans `index.html`, remplace `REMPLACE-MOI.netlify.app` (balise `og:image`) par ton adresse réelle, puis redépose le dossier dans le même site (Deploys > glisser-déposer).
4. Option : Site configuration > Change site name pour une adresse plus lisible.
5. Pour vérifier l'aperçu du lien : colle l'adresse dans un mail, Teams ou Slack. Si l'ancienne image reste affichée, c'est le cache du service de messagerie.

`apercu.png` (1200 x 630 px) est l'image qui s'affiche quand le lien est partagé.

## Notes
- Le morphing utilise le plugin MorphSVG (gratuit depuis GSAP 3.13). Les jets utilisent `stroke-dashoffset`, aucun autre plugin n'est nécessaire.
- La forme TREE-2 a été décalée de 11 px vers la gauche pour être centrée comme le reste. Le PAF utilisé est celui du fichier artwork, afin que l'état final soit identique au JPG.
- Sans JavaScript / sans internet / avec « réduire les animations » : la carte reste fixe et le message s'affiche dessous.
- RGPD : Figtree est chargée depuis Google Fonts. Pour éviter tout appel à Google, télécharge la police (fonts.google.com), place les fichiers dans le projet et déclare-la avec `@font-face`.
- Cette version a été vérifiée visuellement à l'état statique (chaque étape, formes, jets, chiffres), mais l'animation en direct n'a pas pu être jouée dans mon environnement : dis-moi ce que tu constates.
