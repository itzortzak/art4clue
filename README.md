# ARTCLUE — Web preview 0.3.0

Δίγλωσσο εκπαιδευτικό παιχνίδι ιστορίας της τέχνης / Bilingual educational art history game.

Δημιουργός / Creator: Ιωάννης Κ. Τζωρτζακάκης / Ioannis K. Tzortzakakis.

[Play the web preview / Δοκιμή της εφαρμογής](https://itzortzak.github.io/art4clue/)

## Παιχνίδι

Επίλεξε γλώσσα και άνοιξε μια κύρια υπόθεση ή μια θεματική διαδρομή. Εξέτασε το έργο, μεγέθυνε την εικόνα και διάβασε την ανατροφοδότηση μετά από κάθε απάντηση. Στο αποτέλεσμα εμφανίζονται η βαθμολογία, η τεκμηρίωση του έργου και ο σύνδεσμος προς το μουσείο. Μπορείς να αποθηκεύσεις μια εγγραφή στο «Μουσείο μου», όπου εμφανίζονται και τα επιτεύγματά σου.

## How to play

Choose a language, then open a main case or a thematic route. Examine the artwork, enlarge the image and read the feedback after each answer. The result screen gives the score, artwork details and the museum source. Save an entry to revisit it in My Museum, where achievements are displayed as you earn them.

The public preview includes 20 main cases, 200 thematic levels, 660 question records, 20 artworks and 220 locked catalogue entries consisting of listing metadata only. The Android source and premium questions and answers are separate from this repository.

## Run locally

    python3 -m http.server 8080

Open http://localhost:8080. The game has no runtime dependencies. The service worker requires HTTPS or localhost. Allow the first online visit to finish preparing the offline cache.

## Validation

    npm test
    node --check app.js
    node --check sw.js

The browser workflow uses development-only Playwright to test Chromium, Firefox and WebKit.

See [PROJECT_STATUS.md](PROJECT_STATUS.md) and [QA_REPORT.md](QA_REPORT.md) for verification status, [ARTWORKS.md](ARTWORKS.md) for image credits and [EDITORIAL_NOTES.md](EDITORIAL_NOTES.md) for the history of the Dendur dating and editorial changes. See [PRIVACY.md](PRIVACY.md) for information on local storage and hosting.

## Citation

Tzortzakakis, I. K. (2026). *ARTCLUE* (Web preview 0.3.0) [Computer software]. GitHub. https://github.com/itzortzak/art4clue

The Metropolitan Museum of Art catalogue links in the artwork list identify the public-domain museum images. Public repository visibility does not grant an open-source licence for the original game text and code.
