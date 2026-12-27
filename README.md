# Iqra

Un fil de lecture personnel, façon réseau social mais sans comptes, sans likes et sans notifications : versets du Coran avec l'arabe, hadiths sourcés, lexique de l'islam, philosophie, livres, quiz et culture générale.

## Lancer en local

```
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000. Ouvrir `index.html` d'un double-clic ne suffit pas : le navigateur bloque alors le chargement des sourates.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `index.html` | Page et styles |
| `app.js` | Fil, recherche, carnet, réglages |
| `contenu.js` | Versets, hadiths, 99 noms |
| `contenu2.js` | Culture générale, capitales, quiz |
| `versets-ar.js` | Arabe des versets du fil, liste des sourates |
| `coran.json` | Texte arabe complet |

Pour ajouter une carte, écrire une ligne à la fin du bloc voulu : `categorie|titre|texte`. Ne pas insérer au milieu, car l'ordre donne les identifiants des cartes gardées. Un nouveau verset demande aussi son texte arabe dans `versets-ar.js`.

## Hors de Claude

Le carnet et les réglages restent dans le navigateur (`localStorage`). Il n'y a ni compte ni serveur.

« Claude » et « Demander à Claude » ouvrent claude.ai avec une demande déjà écrite, dans le compte de la personne. Pour les cartes, elle recolle ensuite la réponse dans Iqra. Ne jamais mettre de clé API dans ce dépôt : tout le monde pourrait la lire.

Après une modification d'un fichier `.js`, augmenter le `?v=4` dans `index.html` pour que les navigateurs prennent la nouvelle version.

## Un fil qui se renouvelle

Quand le stock baisse, l'appli va chercher des cartes, sans clé ni compte :

- [Wikipédia en français](https://fr.wikipedia.org) : introductions des « articles de qualité » et « bons articles », licence CC BY-SA 4.0, avec lien vers l'article.
- [HadeethEnc.com](https://hadeethenc.com/fr) : hadiths traduits et expliqués, affichés sans modification, avec leur degré d'authenticité. La catégorie jurisprudence n'est pas utilisée.

Sans connexion, le fil fonctionne avec les cartes du dépôt.

## Sources

- Texte arabe du Coran : [Tanzil](https://tanzil.net), via [quran-json](https://www.npmjs.com/package/quran-json) (CC BY 4.0). Les trois signes de tanwin ouverts sont codés avec les caractères Unicode standard (U+08F0 à U+08F2) pour s'afficher correctement ; le texte est inchangé.
- Traduction des sourates entières : Muhammad Hamidullah, chargée à la lecture depuis [QuranEnc.com](https://quranenc.com/fr/browse/french_hameedullah), avec [alquran.cloud](https://alquran.cloud) en secours. À afficher sans modification et en citant la source. Il faut donc une connexion.
- Police arabe : Amiri Quran, licence SIL OFL (voir `LICENCE-police-Amiri.txt`).
- Les traductions françaises des versets et des hadiths du fil sont des rendus du sens écrits par Claude (IA) et comparés à des traductions existantes. Elles n'ont pas été relues par un savant. Vérifier avec le lien « Source » avant de citer.
- Les cartes de fiqh présentent des avis connus et ne remplacent pas l'avis d'une personne qualifiée.
