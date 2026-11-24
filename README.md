# AssoPilot - landing page

The public page of AssoPilot, served at https://asso-pilot.fr. The
application itself lives at https://app.asso-pilot.fr.

Plain HTML and CSS, no build step: `index.html`, `assets/style.css`, the logo,
the favicon and the two fonts (Nunito Sans and Inter, served from here, under
the SIL Open Font License, see `assets/fonts/`). The theme follows the device.
Open `index.html` in a browser to check a change.

## Publishing on GitHub Pages

1. Push this folder to a **public** GitHub repository, branch `main`.
2. In the repository, Settings > Pages: source "Deploy from a branch",
   branch `main`, folder `/ (root)`.
3. Custom domain: `asso-pilot.fr` (the `CNAME` file already holds it).
   `.nojekyll` tells Pages to serve the files as they are.
4. At the DNS provider of `asso-pilot.fr`, point the apex at GitHub Pages:

   | Type | Name | Value |
   |------|------|-------|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | AAAA | @ | 2606:50c0:8000::153 |
   | AAAA | @ | 2606:50c0:8001::153 |
   | AAAA | @ | 2606:50c0:8002::153 |
   | AAAA | @ | 2606:50c0:8003::153 |

   Optionally a `CNAME` record `www` -> `<user>.github.io` so that
   `www.asso-pilot.fr` redirects to the apex. Keep the `app` record pointing
   at the application's host.
5. Once the DNS check passes in Settings > Pages, tick **Enforce HTTPS**
   (the certificate can take a few minutes to be issued).
6. Recommended: verify the domain for the account or organisation
   (Settings > Pages > Verified domains) so no other repository can claim it.

## Links to the application

The buttons open https://app.asso-pilot.fr/login (a signed-in user lands on
the Tableau de bord), the footer the legal pages of the application
(`/mentions-legales`, `/conditions-utilisation`, `/confidentialite`).
Registrations are on invitation: the page shows contact@asso-pilot.fr, no
sign-up button.
