# ARDOM · WordPress

## Local preview and Vercel

Open [the local preview](http://127.0.0.1:3086). Restart it from the repository root with `node wordpress/preview.cjs`. This is a signed-out static export of the pages rendered by WordPress.

For a **separate Vercel preview**, choose the [root directory](https://vercel.com/docs/builds/configure-a-build) `wordpress/vercel`, framework **Other**, no install or build commands, and output directory `public`. The folder includes `vercel.json`. Alternatively, unpack `ardom-vercel.zip` in a separate repository and use that root. Keep indexing off during review. The existing Vercel project uses the repository root with vercel.json selecting wordpress/vercel/public. The previous Next.js source is in migration/.

The export contains the public interface only. New edits in WordPress need a fresh export. Never upload WordPress configuration, the database, user records or admin cookies to the static directory. The [ServerlessWP template](https://vercel.com/templates/template/serverless-wordpress) is one separate route to a full WordPress installation on Vercel with a database and persistent media.

## Instalarea versiunii WordPress

1. Folosește o instalare separată de test cu WordPress 6.6 sau mai nou și PHP 8.1 sau mai nou. Păstrează Drupal online. Salvează baza de date și fișierele înainte de modificări. Pentru încărcarea temei este necesară o limită de cel puțin 7 MB.
2. În **Setări**, alege limba română, titlul ARDOM și legăturile permanente de tip **Nume articol**. Dezactivează indexarea și restrânge accesul la mediul de test. Șterge conținutul demonstrativ doar după ce verifici că este inutil.
3. Din **Aspect → Teme → Adaugă temă → Încarcă temă**, selectează `ardom.zip` și activează tema. Nu sunt necesare Node.js sau extensii de editare pe server.
4. În **Aspect → ARDOM**, pornește importul. Acesta publică 24 de pagini în instalarea respectivă, păstrează ierarhia proiectelor, setează pagina principală și previne importul repetat. Dacă o adresă este ocupată, verifică pagina existentă înainte de a continua.
5. În **Pagini**, deschide pagina dorită și extinde blocurile ARDOM. Schimbă textele și fotografiile în câmpurile afișate. Pentru fotografii folosește biblioteca media și verifică descrierea alternativă. Previzualizează, apoi salvează. Menține tema activă pentru a reda blocurile. Adresele importate rămân fixe.
6. Verifică manual formulările repetate, numele din meniuri, opțiunile de sponsorizare, fișa pentru tipar și PDF-ul. Antetul, subsolul, butoanele și logica de interacțiune sunt gestionate de temă. Modificarea unui titlu nu rescrie automat toate aparițiile acestuia.

## Înainte de schimbarea domeniului

- Asociația trebuie să confirme starea proiectelor, campania sezonieră, adresa contact@ardom.ro și drepturile asupra imaginilor. Butoanele pregătesc e-mailuri. Site-ul nu încasează plăți și nu stochează mesaje. Verifică trimiterea și primirea pe dispozitive reale cu acordul echipei.
- Verifică informările despre gazdă, e-mail, termene de păstrare și transferuri după alegerea furnizorilor. Testează din nou cookie-urile și antetele după configurarea extensiilor. Formularele Microsoft se deschid prin linkuri externe. Nu există analiză de trafic sau publicitate în temă.
- Verifică cele 13 documente incluse din arhiva STOP VIOLENȚEI. Tema are propriile copii și redirecționări. Unele servere tratează fișierele PDF înainte de WordPress. În acest caz, configurează redirecționări la nivelul gazdei sau folosește copia `ardom-arhiva.zip` cu căile istorice, după verificarea eventualelor conflicte. Cele șase documente în curs de evaluare nu sunt incluse.
- Migrarea nu importă utilizatorii, parolele, trimiterile de formulare sau configurația Drupal. Verifică modificările ulterioare ale conținutului, securitatea, copiile de siguranță, restaurarea, certificatele, adresele istorice și planul de revenire înainte de lansare.

## Rebuilding the packages

The ZIPs are generated local artifacts. The WordPress site uses the imported block values in its own database. The source compiler only supplies the initial content. Keep a database backup before changing the template field order or identifiers.

From the repository root with Node 24, Python 3 and the project dependencies installed, run the following for a new migration from the original redesign.

```sh
npm ci --prefix migration
npm run build --prefix migration
node wordpress/archive.cjs
node wordpress/build.cjs
```

`archive.cjs` retrieves only the 13 selected PDFs. `build.cjs` packages the content, local fonts, art, PDFs and PHP theme in `wordpress/ardom.zip`. Install that ZIP in a separate WordPress instance. The build does not publish to either site.

To refresh this preview after editing in a local WordPress installation at the domain root, use `node wordpress/export.cjs http://127.0.0.1:9468`, substituting the actual port. The exporter handles the 24 imported routes, the bundled theme images and the two host-specific privacy notices. Additional routes, plugins or Media Library uploads require extending the exporter first. Its checks stop on references to local uploads. Review new public content and run `node wordpress/test.cjs http://127.0.0.1:3086` against the local preview with Playwright, Chrome and axe-core available. Do not use the generated static preview as a database backup.
