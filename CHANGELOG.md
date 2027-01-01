# Changelog

Toutes les modifications notables apportées à ce projet sont documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
et ce projet respecte les règles du [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [5.11.0](https://github.com/Samuellct/portfolio-2026/compare/v5.10.4...v5.11.0) (2027-01-01)

### Ajouté

* **about:** choose which work experience is shown and link the Paceward website ([87408b4](https://github.com/Samuellct/portfolio-2026/commit/87408b46bc0889cec9d339edd8435b0d23eb754b))

## [5.10.4](https://github.com/Samuellct/portfolio-2026/compare/v5.10.3...v5.10.4) (2026-12-29)

### Corrigé

* **about:** open links and lists on the first click while a section is pinned ([8fdf3f2](https://github.com/Samuellct/portfolio-2026/commit/8fdf3f28919bbf838c1cd9e8a624c24e3064ac14))
* **about:** reveal the last block in order and keep the bar folded ([ef8ab7b](https://github.com/Samuellct/portfolio-2026/commit/ef8ab7bf1354d16f0f3591e97fb5832afd188ce1))

## [5.10.3](https://github.com/Samuellct/portfolio-2026/compare/v5.10.2...v5.10.3) (2026-12-29)

### Corrigé

* **security:** add security headers and close the workers.dev copy ([9253a6d](https://github.com/Samuellct/portfolio-2026/commit/9253a6d774e4104602247ed2cc9f3f5b2319da95))

### Modifié

* **analytics:** remove the field Web Vitals beacon and its endpoint ([ca2bc1d](https://github.com/Samuellct/portfolio-2026/commit/ca2bc1dfba717e914822965fd8c4513040f7aa01))

## [5.10.2](https://github.com/Samuellct/portfolio-2026/compare/v5.10.1...v5.10.2) (2026-12-29)

### Corrigé

* **projects:** correct outdated periods and descriptions ([fc03038](https://github.com/Samuellct/portfolio-2026/commit/fc03038d1fcae9c9d5a460c7c28ea4de24e23efd))

## [5.10.1](https://github.com/Samuellct/portfolio-2026/compare/v5.10.0...v5.10.1) (2026-12-29)

### Corrigé

* **deps:** update Next.js, OpenNext and wrangler to patched versions ([7a9401f](https://github.com/Samuellct/portfolio-2026/commit/7a9401f925df72994bc30759178578a6ac6beda4))

## [5.10.0](https://github.com/Samuellct/portfolio-2026/compare/v5.9.1...v5.10.0) (2026-12-29)

### Ajouté

* **projects:** add Odalo and Paceward, update AlpineRoute, archive TimePredict ([a639be9](https://github.com/Samuellct/portfolio-2026/commit/a639be9306971661a516aa91868035a955a09442))

### Modifié

* **deps:** update cross-spawn to 7.1.2 ([60c56c1](https://github.com/Samuellct/portfolio-2026/commit/60c56c1e982b9443f55694af676f802edacf8380))
* **deps:** upgrade Next.js to 16.4.6 ([06c4f06](https://github.com/Samuellct/portfolio-2026/commit/06c4f0613853ceeb566e817ad4e7bedc8cc6f5a3))

## V6 roadmap: versions 5.0.1 to 5.9.1 (2026-10-13 to 2026-10-21)

The sixth roadmap came out of the audit of 2026-10-13. Its versions follow below this note; later versions sit above it.

- **Reliability**: prerendered pages are served from the static assets cache, and the Worker no longer hits its CPU limit: 241 `exceededCpu` (error 1102) over the 7 days before, 0 over the 7 days to 2026-10-21. Hashed static files are cached as immutable.
- **First paint and indexing**: content is visible before hydration (mobile first contentful paint 4.4 to 4.6 s before, 2.8 to 2.9 s after); hidden projects answer 404; each project page carries a `CreativeWork` node; each locale has its own share image.
- **Weight**: Markdown and KaTeX render on the server, project data stays out of client bundles, fonts are trimmed; the project page ships 178 kB of gzipped JavaScript instead of 231.
- **French typography**: non-breaking spaces before punctuation, numbers and units per locale, justified text with hyphenation.
- **Interface**: a paper fullscreen menu, starry bands for the bar and the footer, a single pill for every action, the contact page and the 404 on paper, a tiles and list view for the projects, the About page rewritten (work experience, toolkit colours), and the mobile home and listing controls.
- **Content**: every project page checked against its repository or report.
- **Tooling**: a Playwright end-to-end suite at 1440 and 390 px, including pages without JavaScript; `knip` for dead code; a first-party Web Vitals beacon; Next.js 16.4.2.

Deferred to the next roadmap: the About page motion rework and its rendering without JavaScript, the line length of long text, and three exploratory design leads.

## [5.9.1](https://github.com/Samuellct/portfolio-2026/compare/v5.9.0...v5.9.1) (2026-10-21)

### Corrigé

* **about:** give the Drizzle and NextAuth tags their brand colours ([a71a648](https://github.com/Samuellct/portfolio-2026/commit/a71a648179e429f6e564a0fee09324a1df91c3e2)), closes [#C5F74F](https://github.com/Samuellct/portfolio-2026/issues/C5F74F)
* **i18n:** keep French thousands groups on one line in project prose ([a78aac3](https://github.com/Samuellct/portfolio-2026/commit/a78aac3ec36be772fa011340d005c1dec7b58c79))
* **project:** drop the on-page summary from the context frame ([e00c480](https://github.com/Samuellct/portfolio-2026/commit/e00c480917d33af178845050e9bccb3016a7d262))
* **projects:** correct seven fiches against their repositories and reports ([005a68e](https://github.com/Samuellct/portfolio-2026/commit/005a68e9ef9deacca990299abba5c5a429a78764))
* **projects:** correct the M2 internship results and show its own figure ([d9bb1e4](https://github.com/Samuellct/portfolio-2026/commit/d9bb1e492bb6eb7abed71fa1eed588db5f296eec))
* **projects:** cut the LabVIEW fiche to its sourced work ([7780a5d](https://github.com/Samuellct/portfolio-2026/commit/7780a5d1d14e7f930d040fdf4446bfceefb3bfbc))
* **project:** set titles over 30 characters at the heading size ([b002bc8](https://github.com/Samuellct/portfolio-2026/commit/b002bc855ba8830808c1c89c33a895db9563ff64))
* **projects:** rewrite the TimePredict fiche on its current measurements ([5c2955c](https://github.com/Samuellct/portfolio-2026/commit/5c2955c5756b165a71c29295adb29106ce833b56))
* **projects:** scale the quantum fiche to what the simulation did ([a440cc3](https://github.com/Samuellct/portfolio-2026/commit/a440cc3ff18f6f7318492dd7b92c26c405f899f6))
* **projects:** source the M1 internship figures from the report ([6d56888](https://github.com/Samuellct/portfolio-2026/commit/6d568888fc66d4663a2a7c01e70a621ded884763))
* **projects:** state the halved signal and the pair work on the L3 analysis ([f5abb93](https://github.com/Samuellct/portfolio-2026/commit/f5abb93c9ba193da40f7387290f6b26ececf4b8a))

### Modifié

* **deps:** upgrade Next.js to 16.4.2 ([13862fe](https://github.com/Samuellct/portfolio-2026/commit/13862fe55745559463af143fcae5747046062220))

## [5.9.0](https://github.com/Samuellct/portfolio-2026/compare/v5.8.1...v5.9.0) (2026-10-18)

### Ajouté

* **home:** give the mobile sky a floor of 70 stars ([d35a6ae](https://github.com/Samuellct/portfolio-2026/commit/d35a6aecf7d3871a0762dc72dbef77ed7bce8011))

### Corrigé

* **about:** set the About title like the home section ([700a05f](https://github.com/Samuellct/portfolio-2026/commit/700a05f060d10fd01ff684913a8c5a63913a34f2))
* **home:** fit the mobile hero to one small viewport with the fringe in view ([b7670f1](https://github.com/Samuellct/portfolio-2026/commit/b7670f1f0ce7211686b9202cef8ce0421c7a4121))
* **home:** fit the mobile project labels to their width and cut summaries between words ([46c577a](https://github.com/Samuellct/portfolio-2026/commit/46c577a222f8448081765783109f9d561c8e6047))
* **home:** halve the mobile padding of the About and Contact sections to 64 px ([0dddca6](https://github.com/Samuellct/portfolio-2026/commit/0dddca6e5a846e83e48eaa42b618dcac3765e2c2))
* **home:** keep revealed sections visible on the way back up and without JavaScript ([77ac5b4](https://github.com/Samuellct/portfolio-2026/commit/77ac5b472c3ab1b7010bdc35a2dbb4761b9a9a36))
* **home:** print a blue plate under the hero labels instead of a resting shadow ([5f38576](https://github.com/Samuellct/portfolio-2026/commit/5f38576899b6ed8158e1193c3277b2e0f65fd17d))
* **home:** print the About figures as a ledger below lg ([3758164](https://github.com/Samuellct/portfolio-2026/commit/375816492030b6107b1391c6bd3f41ef5255638b))
* **home:** size each row of mobile labels by its own content ([4d1b531](https://github.com/Samuellct/portfolio-2026/commit/4d1b5313fbf574ce3b839a4394a322ad88d04a48))
* **home:** stack the home Contact pills full width below sm ([1666b2e](https://github.com/Samuellct/portfolio-2026/commit/1666b2e7e09926aad032b188c3cf9bec9fce68ff))
* **projects:** fit the listing controls in three rows below sm ([f4c1665](https://github.com/Samuellct/portfolio-2026/commit/f4c1665471a9953fe7eae2aafee80907a3df5651))
* **project:** slide the closing block in without fading it from zero ([1e1c840](https://github.com/Samuellct/portfolio-2026/commit/1e1c84018efc9887d702aac13466fd5e900f8045))

### Modifié

* **home:** name the hero label title size as the text-label-title token ([5aa34c0](https://github.com/Samuellct/portfolio-2026/commit/5aa34c0a6640999212ff1ba1cdada0c25105717c))
* **projects:** pick the hero projects from an ordered id list ([d6520a5](https://github.com/Samuellct/portfolio-2026/commit/d6520a56febef9c5d08c62722744bd3525408aa2))

## [5.8.1](https://github.com/Samuellct/portfolio-2026/compare/v5.8.0...v5.8.1) (2026-10-18)

### Corrigé

* **about:** cap the line length of the goals and other roles text ([b32566a](https://github.com/Samuellct/portfolio-2026/commit/b32566a67d68e69071362ed69a92ecd0bdd1898d))
* **about:** keep the work experience title on one line on desktop ([5b29103](https://github.com/Samuellct/portfolio-2026/commit/5b29103d718ef5f7d155a774dc32b8bed5faa3c5))
* **about:** list a language's projects on touch and move through pawns with the arrows ([9471269](https://github.com/Samuellct/portfolio-2026/commit/94712695db8d9ead49b989c9d3213fab35deb871))
* **about:** name a pawn's project at once on hover and link the single-project languages ([6ae058f](https://github.com/Samuellct/portfolio-2026/commit/6ae058f4f354b304bfeb5211fe236044ef80f843))
* **about:** print the frameworks family swatch in riso pink instead of cyan ([f7732a1](https://github.com/Samuellct/portfolio-2026/commit/f7732a1a32ff6f3185f9b6c78a80307532b5200f))
* **about:** put the section rail after the content in the keyboard order ([80e0b09](https://github.com/Samuellct/portfolio-2026/commit/80e0b09bb5c2010087b738e858420247a7e7645e))
* **about:** show the rail's target section at once instead of waiting for scroll ([ee77f8d](https://github.com/Samuellct/portfolio-2026/commit/ee77f8debb68639d9f1d65daaa89c2c23769c6fb))

## [5.8.0](https://github.com/Samuellct/portfolio-2026/compare/v5.7.0...v5.8.0) (2026-10-18)

### Ajouté

* **about:** link each interest to the projects it led to ([3347baf](https://github.com/Samuellct/portfolio-2026/commit/3347bafa8fdfb045501bd6a05dc45570db4bb030))

### Corrigé

* **about:** point the intro to the work experience and drop the section paragraph ([5f6ec04](https://github.com/Samuellct/portfolio-2026/commit/5f6ec04f4846b463a115ad15b5b09b033a320a09))

## [5.7.0](https://github.com/Samuellct/portfolio-2026/compare/v5.6.2...v5.7.0) (2026-10-18)

### Ajouté

* **about:** show the work experience alongside the internships ([8836d79](https://github.com/Samuellct/portfolio-2026/commit/8836d79bc6a3bad320ac48ce2d05f477b8265770))

### Corrigé

* **about:** count the stack languages in project pawns ([2528737](https://github.com/Samuellct/portfolio-2026/commit/2528737ed3b7b2565ea0b1b13e649e1625847725))
* **about:** name the Seconde and Premiere classes in the English teaching summary ([f16db70](https://github.com/Samuellct/portfolio-2026/commit/f16db707f7c5a4f13bcf81c893a93673132c5dad))

## [5.6.2](https://github.com/Samuellct/portfolio-2026/compare/v5.6.1...v5.6.2) (2026-10-18)

### Corrigé

* **about:** fill every toolkit tag with its brand colour ([f85abfb](https://github.com/Samuellct/portfolio-2026/commit/f85abfbca51e02c0e8a64b470158c957b6d65ad8))
* **about:** give the interests section its pink heading ([5fad650](https://github.com/Samuellct/portfolio-2026/commit/5fad650db84b6f2d41bf6832c1e8fbe0ab388e87))
* **about:** justify the home lab paragraph like its neighbours ([6a3584f](https://github.com/Samuellct/portfolio-2026/commit/6a3584f38c99efcd9e5067093518d951514d4c63))
* **about:** name the university diploma DU Data Scientist ([269d3ea](https://github.com/Samuellct/portfolio-2026/commit/269d3ea742a91d3a37ba1e3ed7baf4893f0e17eb))
* **about:** set the home lab paragraph flush left ([7230e09](https://github.com/Samuellct/portfolio-2026/commit/7230e099960ab2439ee4a0b68cf7052b5ffc812c))

### Modifié

* **about:** style the toolkit tags and period chips with classes ([c09ec6e](https://github.com/Samuellct/portfolio-2026/commit/c09ec6eb1bea67c9539facce31b004246b005e30))

## [5.6.1](https://github.com/Samuellct/portfolio-2026/compare/v5.6.0...v5.6.1) (2026-10-15)

### Corrigé

* **analytics:** log web vitals as structured fields ([8a39e50](https://github.com/Samuellct/portfolio-2026/commit/8a39e501259747ab4ea01d9a111df0d28fb34b88))

## [5.6.0](https://github.com/Samuellct/portfolio-2026/compare/v5.5.0...v5.6.0) (2026-10-15)

### Ajouté

* **analytics:** report field web vitals to the worker logs ([7990bed](https://github.com/Samuellct/portfolio-2026/commit/7990bedd09b262a714fa6df62db413ad17f19584))

## [5.5.0](https://github.com/Samuellct/portfolio-2026/compare/v5.4.0...v5.5.0) (2026-10-15)

### Ajouté

* **projects:** add a tiles and list view toggle ([a5177e0](https://github.com/Samuellct/portfolio-2026/commit/a5177e0b4d8f0a37b78625a9ee875d3bc60fdfe0))
* **projects:** print the in-progress status as a registered pink label ([96c0aca](https://github.com/Samuellct/portfolio-2026/commit/96c0aca2cbfe524b9a02aedb5bfeaa90cd240c47))

### Corrigé

* **a11y:** add a list heading between the page title and the cards ([0ec0dc2](https://github.com/Samuellct/portfolio-2026/commit/0ec0dc2ef98fa4c7c931de8a54045d182702efc5))
* **a11y:** drop the card parallax and zoom under reduced motion ([0ebb35d](https://github.com/Samuellct/portfolio-2026/commit/0ebb35d70b85bf2ff4d1f4ee1ff12df4544ce3c0))
* **a11y:** name each card by its title ([d728868](https://github.com/Samuellct/portfolio-2026/commit/d728868bce3c46e71f54c9280bf0f8df467a2759))
* **projects:** align card footers with a subgrid ([2f30daa](https://github.com/Samuellct/portfolio-2026/commit/2f30daa7869988aa3b99fe6381499188be4395c8))
* **projects:** explain an empty result and offer a way back ([8c4fd92](https://github.com/Samuellct/portfolio-2026/commit/8c4fd921b02dccecf85e9781aea74a6f12a25976))
* **projects:** frame the search field in blue and give every filter 44 px ([2f5830c](https://github.com/Samuellct/portfolio-2026/commit/2f5830c8f16ac83a539e3ce46a24443acadce47c))
* **projects:** print the card titles in ink, pink on hover ([ed1561e](https://github.com/Samuellct/portfolio-2026/commit/ed1561e612c8276d653bbbf534fdbef79d9efda2))
* **projects:** print the page title in pink over its blue misregister ([f5cd719](https://github.com/Samuellct/portfolio-2026/commit/f5cd719f1312ec000a9e53b131ca2defbc27ae5a))
* **projects:** remove the dark veil from the thumbnails ([64d3efa](https://github.com/Samuellct/portfolio-2026/commit/64d3efa202b9b91616e79282028685205d2d7f80))
* **projects:** serve the cards visible without JavaScript ([1d2bedc](https://github.com/Samuellct/portfolio-2026/commit/1d2bedc61702244d6c4f991746cd75691642b10d))

## [5.4.0](https://github.com/Samuellct/portfolio-2026/compare/v5.3.0...v5.4.0) (2026-10-15)

### Ajouté

* **404:** print the not-found pages on paper ([859fca6](https://github.com/Samuellct/portfolio-2026/commit/859fca63764239618285a995755888411d0ab2ab))
* **contact:** print the contact page on paper ([b7ad4bb](https://github.com/Samuellct/portfolio-2026/commit/b7ad4bb347d73461c37c42473f6c07167aa1dad6))

### Corrigé

* **404:** give the root 404 a tab title, pill states and the shared type scale ([52b094e](https://github.com/Samuellct/portfolio-2026/commit/52b094efacc68526d5f518e9363b77c601d2f45e))
* **a11y:** announce every new-tab link and give the CV one label ([d2b62c8](https://github.com/Samuellct/portfolio-2026/commit/d2b62c8b74594970d1d06bc63290dcbde98dcdb4))
* **a11y:** drop the global rule that hid the body link underline ([5396ad7](https://github.com/Samuellct/portfolio-2026/commit/5396ad759cdad0a9754a17b55390d0ce1b82476c))
* **a11y:** move focus to the contact form outcome after sending ([ca00aea](https://github.com/Samuellct/portfolio-2026/commit/ca00aeab3ea93f12f185a86c95cce09dfdde6795))
* **a11y:** tell the About project links apart and widen the image credit target ([c5d5e29](https://github.com/Samuellct/portfolio-2026/commit/c5d5e293b5bf8d069f9eceaa0c2000768555b6f1))
* **a11y:** underline the links in the project body text ([e343d8c](https://github.com/Samuellct/portfolio-2026/commit/e343d8cfc7bd4b3ee01f87e82b93b96b4cf11d91))
* **contact:** frame the form fields in blue with a visible focus ring ([e97b3d9](https://github.com/Samuellct/portfolio-2026/commit/e97b3d97638087a58ed60ad3b00d68927be3402e))
* **contact:** print the GitHub and LinkedIn links as outline pills ([07241b8](https://github.com/Samuellct/portfolio-2026/commit/07241b80d04fbea5a2a5518ed09354c7ea06f468))
* **hero:** stack the two pills on phones under 400 px ([d88c64c](https://github.com/Samuellct/portfolio-2026/commit/d88c64ce52fc54d37ddff00567e1114a61ab8b69))

### Modifié

* **ui:** reduce Button to the listing filter ([91be76c](https://github.com/Samuellct/portfolio-2026/commit/91be76c722ec170bb8d4f11119b00c04b32ebdb0))
* **ui:** replace the pill variants with one Pill primitive ([dfae795](https://github.com/Samuellct/portfolio-2026/commit/dfae7953ca4a1841299ad814cc1c0574e842b9b1))

## [5.3.0](https://github.com/Samuellct/portfolio-2026/compare/v5.2.2...v5.3.0) (2026-10-15)

### Ajouté

* **footer:** close every page with navigation, e-mail and profiles ([169b0c1](https://github.com/Samuellct/portfolio-2026/commit/169b0c1ce19d8de705767299276360519dfc7c0a))
* **nav:** print the bar and footer on starry night bands ([7bead6e](https://github.com/Samuellct/portfolio-2026/commit/7bead6e02561c431c01f3478d2f90350f2f8b7d1))
* **nav:** print the fullscreen menu on a paper sheet (NAV-A) ([69cce78](https://github.com/Samuellct/portfolio-2026/commit/69cce782d16488d0bcea3946336e77215f01cc47))

### Corrigé

* **a11y:** give the focus back to the menu button when the menu closes ([04b349e](https://github.com/Samuellct/portfolio-2026/commit/04b349e8a2d16a7c80b03a4b8957e8583e671ad8))
* **a11y:** move the close button into the menu dialog ([8024000](https://github.com/Samuellct/portfolio-2026/commit/8024000613dd0010fc3eb90f1b9ec095d3b85fe6))
* **a11y:** name the language switch by its visible label ([f76197f](https://github.com/Samuellct/portfolio-2026/commit/f76197f0946f0489bb84c783fd8f04acab6fabb8))
* **a11y:** name the SL logo after the site owner ([4822154](https://github.com/Samuellct/portfolio-2026/commit/48221549d99157a356812d70873e8c6a2078d35c))
* **nav:** dim the pinpricks behind the band labels ([e8d2dba](https://github.com/Samuellct/portfolio-2026/commit/e8d2dbabbb30b6f6c57a86a16953d68717f2ae8d))
* **nav:** drop the self-referencing blog link ([7daa182](https://github.com/Samuellct/portfolio-2026/commit/7daa182e33b3422ba54f19622f58916b106ef2e2))
* **nav:** give the mobile bar its band as soon as the hero moves ([e8447d4](https://github.com/Samuellct/portfolio-2026/commit/e8447d457932fad31c75f71dc1bd69de81bb03a2))
* **nav:** keep the bar's double rule inside the band ([daf99f7](https://github.com/Samuellct/portfolio-2026/commit/daf99f7ef3fcfb326aca9edd769459d97fee1ef0))
* **nav:** print the folded menu pill and show it on mobile before hydration ([d656292](https://github.com/Samuellct/portfolio-2026/commit/d6562922f7e7dd6ce76736121de493e8d5f18aa7))

### Modifié

* **nav:** extract FullscreenMenu and useModalFocusTrap ([2634c24](https://github.com/Samuellct/portfolio-2026/commit/2634c245b9579d88c14431d2c7dc2ae97c6dc8f3))
* **sky:** share the hero palette, density and base colour ([125c7b0](https://github.com/Samuellct/portfolio-2026/commit/125c7b0a2bc8244c82edac7a8d8034596985e334))

## [5.2.2](https://github.com/Samuellct/portfolio-2026/compare/v5.2.1...v5.2.2) (2026-10-15)

### Corrigé

* **i18n:** give client components the typeset messages ([430497c](https://github.com/Samuellct/portfolio-2026/commit/430497c45e1ad6cb89a8fdd1e75d4e8b549b6e66))
* **i18n:** keep numbers on the same line as their unit ([f240259](https://github.com/Samuellct/portfolio-2026/commit/f24025982dd5831134708416d6b04c93cc0bd475))
* **i18n:** lowercase the month after the dash in French periods ([d8f9d79](https://github.com/Samuellct/portfolio-2026/commit/d8f9d79ee9b4ba1b01df6d16456c064b4ef27d1a))
* **i18n:** name the L3 and M1 years in English periods ([e8ff384](https://github.com/Samuellct/portfolio-2026/commit/e8ff3840cc6145bd22e1aad0e5266a718c5491ba))
* **i18n:** set French no-break spaces before : ; ? ! ([b22c4e8](https://github.com/Samuellct/portfolio-2026/commit/b22c4e85498be1a3dc3ee9201775ceab31aaf440))
* **i18n:** spell English the British way and use sentence case ([e20bdf3](https://github.com/Samuellct/portfolio-2026/commit/e20bdf3b430b9a346bba0f50f85620742b5ea2bd))
* **i18n:** use the ellipsis character instead of three dots ([f3114d5](https://github.com/Samuellct/portfolio-2026/commit/f3114d5ae19f2ad0ad8b1f24fc08c86d68011635))
* **i18n:** write French decimals with a comma and localize thousands ([9b35e01](https://github.com/Samuellct/portfolio-2026/commit/9b35e0108d6488b2405c361e98cf666fd26e20ca))

## [5.2.1](https://github.com/Samuellct/portfolio-2026/compare/v5.2.0...v5.2.1) (2026-10-14)

### Corrigé

* **project:** serve the detail page visible without JavaScript ([a4b4f98](https://github.com/Samuellct/portfolio-2026/commit/a4b4f98d175efec0f3c8d13521e13563cc838604))

### Performance

* **about:** prepare internships and tech stats on the server ([8e19c9a](https://github.com/Samuellct/portfolio-2026/commit/8e19c9a651dbf5399629c2e4f5ba4f36cba735b9))
* **fonts:** drop the Fraunces optical axis and unused Space Mono bold ([c056287](https://github.com/Samuellct/portfolio-2026/commit/c0562878190a6256dbcafef9cda4a8d3b3f53390))
* **home:** pass featured projects and stats from the server page ([9956ea1](https://github.com/Samuellct/portfolio-2026/commit/9956ea162bcd822cafdabaed185dc22f1da00bbf))
* **i18n:** keep server-only metadata messages out of the client payload ([f193ef4](https://github.com/Samuellct/portfolio-2026/commit/f193ef4364059f2ac3a977b040199337fd2efdc4))
* **links:** prefetch on intent on slow or data-saving connections ([cd3884f](https://github.com/Samuellct/portfolio-2026/commit/cd3884f73c8ecf3497e366458cc969139d72da67))
* **motion:** load Framer Motion features lazily with m components ([e5c41ca](https://github.com/Samuellct/portfolio-2026/commit/e5c41cab84a871fbcf07d61246ca004e77eb9ce9))
* **project:** keep project data out of the detail page bundle ([f0f2300](https://github.com/Samuellct/portfolio-2026/commit/f0f230099c3f1307400433c46f6a80bc679f4b73))
* **project:** render Markdown and KaTeX on the server ([51d37cc](https://github.com/Samuellct/portfolio-2026/commit/51d37cce699487ce4264ec56248d079808001537))
* **projects:** pass card summaries from the server page ([2af8a4a](https://github.com/Samuellct/portfolio-2026/commit/2af8a4a4e091d9ea028a705648d8ad561b726973))
* **scroll:** run Lenis on its own frame loop and load GSAP only where used ([eee0c58](https://github.com/Samuellct/portfolio-2026/commit/eee0c58a68300b7d8f53f187b863b10cb42adae4))

### Modifié

* **projects:** split pure helpers from the project data ([b32a234](https://github.com/Samuellct/portfolio-2026/commit/b32a2348e92cdc1e93e3a9226f6d7b2dd540847e))

## [5.2.0](https://github.com/Samuellct/portfolio-2026/compare/v5.1.0...v5.2.0) (2026-10-14)

### Ajouté

* **seo:** print a share image per locale on paper ([69a880c](https://github.com/Samuellct/portfolio-2026/commit/69a880ca7b16a41096d260d315fc7f130dd37e76))

### Corrigé

* **a11y:** hide decorative icons from screen readers ([8aed8b9](https://github.com/Samuellct/portfolio-2026/commit/8aed8b9e8fd8d5edce692f34fc769ee29ac5b890))
* **collision:** clear the shuffle timer on unmount ([fc29c90](https://github.com/Samuellct/portfolio-2026/commit/fc29c908665b9686b5d7964d4018757756ea4797))

### Modifié

* drop unused exports and tech stats fields ([17d2628](https://github.com/Samuellct/portfolio-2026/commit/17d2628290ad58a24e0161d539407000e5f0a7ef))
* **figure:** drop the remote image branch and remote patterns ([e63c47b](https://github.com/Samuellct/portfolio-2026/commit/e63c47b299a634772ff31e03a0a142dcb66ce01e))
* **gsap:** register ScrollTrigger once in lib/gsap ([421cc9a](https://github.com/Samuellct/portfolio-2026/commit/421cc9a1ad77b85a00411c8fab3ab3dcd6b8cca1))
* **home:** render the home sections from the page ([73e4d65](https://github.com/Samuellct/portfolio-2026/commit/73e4d6534988235a1101dbcb4d9152abda681f4d))
* **i18n:** remove message keys that no page calls ([34bf45a](https://github.com/Samuellct/portfolio-2026/commit/34bf45aa50be29aafd36cab1e2a86862f41fe751))
* **projects:** drop project fields that nothing reads ([90d104e](https://github.com/Samuellct/portfolio-2026/commit/90d104eb7b81295f83f0bcf63c687451d3cffdb3))
* **projects:** reduce category data to its ids ([fabb286](https://github.com/Samuellct/portfolio-2026/commit/fabb2865a949c346520e38b0c97623dd87550bd7))
* read social links, resume path, Formspree and locale tags from constants ([c5aff6b](https://github.com/Samuellct/portfolio-2026/commit/c5aff6b646ce97180f0b72c94178c6cf873014ef))
* remove the unused blog section, its messages and styles ([af7d147](https://github.com/Samuellct/portfolio-2026/commit/af7d1476a95ef88e4007d6b7822f14f2682458df))
* **scroll:** leave the scroll reset to the page transition ([58ac391](https://github.com/Samuellct/portfolio-2026/commit/58ac3910143124d5ed3e245f05765f86557ae113))
* **tech:** remove Cloudflare D1 and Umami, used by no project ([aa0bf41](https://github.com/Samuellct/portfolio-2026/commit/aa0bf41ecb7c17a4ef305b3320e55df9dcbe4045))
* **theme:** drop unused tokens and merge page backgrounds into PAGE_BG ([a49e218](https://github.com/Samuellct/portfolio-2026/commit/a49e218e68845796e33aa1a750f51de810de295b))
* **theme:** name the z-index scale, lift shadows and touch target size ([54e2fa7](https://github.com/Samuellct/portfolio-2026/commit/54e2fa75ceb53fec2b04f372ac4f0bf9eca24dac))
* **types:** type locales and message keys through next-intl AppConfig ([22005e1](https://github.com/Samuellct/portfolio-2026/commit/22005e1414e6e7a6752a6264222d33a55f31d44e))
* **watermark:** share one Watermark component and its parallax ([7a97d9d](https://github.com/Samuellct/portfolio-2026/commit/7a97d9d7e41f15944394b8a1256a2ba9adda4454))

## [5.1.0](https://github.com/Samuellct/portfolio-2026/compare/v5.0.2...v5.1.0) (2026-10-13)

### Ajouté

* **seo:** describe each project page with a CreativeWork node ([41e59cc](https://github.com/Samuellct/portfolio-2026/commit/41e59cc8ec357eb08a376fdaccd00b853f71fa4c))

### Corrigé

* **projects:** return 404 for hidden project pages ([ec2a876](https://github.com/Samuellct/portfolio-2026/commit/ec2a876ce4e698be6d9ff993d3b642ece4e50dba))
* **seo:** give the about, contact and projects pages the share image ([897c7b2](https://github.com/Samuellct/portfolio-2026/commit/897c7b2bc5237d55284ce7ada0caa12cd2c87332))
* **seo:** keep 404 pages free of index, canonical and hreflang tags ([29fffde](https://github.com/Samuellct/portfolio-2026/commit/29fffded65790ae7cdf6d868c8cfebdfcc73a486))
* **seo:** stop dating every sitemap entry with the build day ([096150e](https://github.com/Samuellct/portfolio-2026/commit/096150e35000fdf548ab34f54ceda2da51c64151))

## [5.0.2](https://github.com/Samuellct/portfolio-2026/compare/v5.0.1...v5.0.2) (2026-10-13)

### Corrigé

* **layout:** show pages before hydration with a short CSS fade ([22f9e2c](https://github.com/Samuellct/portfolio-2026/commit/22f9e2cdee5cf3250b4edf8e66d90791aed6a9a6))

## [5.0.1](https://github.com/Samuellct/portfolio-2026/compare/v5.0.0...v5.0.1) (2026-10-13)

### Performance

* **cache:** mark hashed Next static files as immutable ([a1b7720](https://github.com/Samuellct/portfolio-2026/commit/a1b7720fc42cce447eeb5b94a2397255a8a5088b))
* **cache:** serve prerendered pages from the static assets cache ([49bc1c3](https://github.com/Samuellct/portfolio-2026/commit/49bc1c39bcea0ab4a5ad8d4acb6019c875f89871))

### Modifié

* **deps:** align the lenis and wrangler ranges with the installed versions ([f3c4e17](https://github.com/Samuellct/portfolio-2026/commit/f3c4e17fe06cf75bca4e397082575d1c7a30b635))
* **deps:** bump next and eslint-config-next to 15.5.27 ([d38df55](https://github.com/Samuellct/portfolio-2026/commit/d38df556182fe99d4cb8b00fe68a2ca4ca288f65))
* **deps:** refresh vulnerable transitive packages ([6f21399](https://github.com/Samuellct/portfolio-2026/commit/6f2139929e744db0dd2dca4f8065b690222b401e))
* drop legacy-peer-deps and resolve peers in the lockfile ([c203e6c](https://github.com/Samuellct/portfolio-2026/commit/c203e6c027fbf51a714d381cd145b537fe558bea))
* lint with the ESLint CLI instead of next lint ([da20510](https://github.com/Samuellct/portfolio-2026/commit/da20510205aef709623e53f24a7148b564d8b845))

## [5.0.0](https://github.com/Samuellct/portfolio-2026/compare/v4.24.0...v5.0.0) (2026-10-10)

### ⚠ BREAKING CHANGES

* new V5 baseline: Riso redesign, Cloudflare Workers deployment and automated releases

* describe the V5 site in the README ([159ee81](https://github.com/Samuellct/portfolio-2026/commit/159ee81209e417fb0c9fcdf3b038c70150e63041))

### Modifié

* read the hero star colours from the Riso tokens ([304ff04](https://github.com/Samuellct/portfolio-2026/commit/304ff04379e8eeff0e9148f15878220b08e7d1a5)), closes [#0078bf](https://github.com/Samuellct/portfolio-2026/issues/0078bf) [#ff48b0](https://github.com/Samuellct/portfolio-2026/issues/ff48b0)

## Synthèse de la V5 (4.9.27 à 5.0.0, septembre et octobre 2026)

La V5 reprend le site à partir de l'audit du 2026-09-09 et de la revue de design et de contenu du 2026-09-24. Les entrées détaillées de 4.9.28 à 4.24.0 ci-dessous en donnent le contenu commit par commit.

- Socle technique : contenu rendu côté serveur, runtime edge retiré, mouvement réduit respecté partout, code mort supprimé. Déploiement passé de Cloudflare Pages (`next-on-pages`) à Cloudflare Workers avec OpenNext, images redimensionnées par le binding Cloudflare Images.
- Versions : numéro, tag, release GitHub et entrée de ce fichier sont produits par `semantic-release` à partir des messages de commit.
- Fiches projets : modèle à sections optionnelles, résultats présentés comme des mesures avec leur référence, figures de résultat affichées en entier, liens et statuts vérifiés. Toutes les fiches ont été relues, et chaque réécriture a été validée passage par passage.
- Identité visuelle : nouveau monde « Risographie » (papier crème, encres rose et bleue, noir réservé au hero), trois familles de polices au lieu de cinq, contrastes AA sur les textes et les boutons.
- Accueil : hero sur un ciel nocturne WebGL dont les étoiles mènent aux projets phares. Landing d'entrée supprimée.
- Navigation : barre masquée au défilement, fil d'Ariane sur les pages profondes, langue négociée à la racine, vraie erreur 404.
- À propos : section Expérience, statistiques calculées depuis les projets, épinglages raccourcis, illustrations redessinées.

## [4.24.0](https://github.com/Samuellct/portfolio-2026/compare/v4.23.0...v4.24.0) (2026-10-10)

### Ajouté

* set the category glyphs on spot-colour plates ([ed2c7f6](https://github.com/Samuellct/portfolio-2026/commit/ed2c7f6bd37fab8fa643c41a6c0499be65a41803))

### Corrigé

* describe the internships as team work in the person metadata ([1dac2d7](https://github.com/Samuellct/portfolio-2026/commit/1dac2d7317b2188d7bd23c04b23c6a263bc46884))
* describe the quantum project as its report does ([3f4d828](https://github.com/Samuellct/portfolio-2026/commit/3f4d8286a5624c5f5b7ddab3d1e0e5b8cc69e618))
* give the internship results their baseline and trim the stock phrasing ([32dccc8](https://github.com/Samuellct/portfolio-2026/commit/32dccc81e5c8686b06a6008680ca8a68c821e23a))
* realign the interface copy and use sentence case in English ([fe2f39c](https://github.com/Samuellct/portfolio-2026/commit/fe2f39c98a52e5087fd17566b1e3c0b5bde3b821))
* set night text on the pink buttons to meet AA contrast ([5b26da4](https://github.com/Samuellct/portfolio-2026/commit/5b26da4943c01fa4a84d7d70a23cc88d32dad1b1))
* set the home lab graph labels in ink to meet AA contrast ([6b33078](https://github.com/Samuellct/portfolio-2026/commit/6b330784df0087f629a979547e1d0a18ccb19491))
* show the current hero on the portfolio project page ([6321311](https://github.com/Samuellct/portfolio-2026/commit/63213117606f8e006500dd3283ed2c27b0d6c01d))
* show the project context right after the results on mobile ([c580ad6](https://github.com/Samuellct/portfolio-2026/commit/c580ad68f44c3382153269df2f62cf4f68309991))
* strip the machine-like phrasing from the project pages ([691de4a](https://github.com/Samuellct/portfolio-2026/commit/691de4aeaddcc8614c75741b75b1f115dd68ed5d))
* tie AlpineRoute to my mountaineering and explain its computation time ([7dc4530](https://github.com/Samuellct/portfolio-2026/commit/7dc45306e163154f76e0945202e7c4c37646690e))
* tie the remaining QCD background to its 60 GeV cut ([e9d0697](https://github.com/Samuellct/portfolio-2026/commit/e9d06977c8afbbd75bb7038ce499dda6653aad39))

## [4.23.0](https://github.com/Samuellct/portfolio-2026/compare/v4.22.0...v4.23.0) (2026-10-09)

### Ajouté

* add a breadcrumb on deep pages ([ec3b3a3](https://github.com/Samuellct/portfolio-2026/commit/ec3b3a36c5d3504261d997d4b868dd3323f7a68e))
* fold the navbar into a menu pill on scroll down ([8066729](https://github.com/Samuellct/portfolio-2026/commit/806672943c244feffbe778748f0f59e0be5d3f8f))
* harden the contact form with autocomplete, aria-live and a honeypot ([d348ccd](https://github.com/Samuellct/portfolio-2026/commit/d348ccd809a74d3559b3cd082aa3622f014076b6))
* hide the navbar on scroll down and reveal it on scroll up ([7f5d653](https://github.com/Samuellct/portfolio-2026/commit/7f5d65313e036b8c2393a729d7bc73e454c29712))
* negotiate the locale from Accept-Language at the root ([4009615](https://github.com/Samuellct/portfolio-2026/commit/400961589ad027ef20f80ac6623e2d4de2c84b17))
* remove the landing intro ([934e11a](https://github.com/Samuellct/portfolio-2026/commit/934e11aaed28c0ac6a8c5e4dd03d7bb927bf931c))

### Corrigé

* adapt the scroll hint to touch screens and raise its contrast ([a112e37](https://github.com/Samuellct/portfolio-2026/commit/a112e3749b4fbfd9855fdf9a90f7b90a877bb395))
* answer unknown pages with a real 404 status ([7950f07](https://github.com/Samuellct/portfolio-2026/commit/7950f07d77d604eb235909a21fba3e0288f37e57))
* describe the current site on the portfolio project page ([13d63a2](https://github.com/Samuellct/portfolio-2026/commit/13d63a2ba44b06bd840b9ef1e8cf33c840c709f6))
* expose the external links in the mobile menu ([45ded25](https://github.com/Samuellct/portfolio-2026/commit/45ded251394a85006d91150d6fa56e671a344746))
* keep the fullscreen menu above the about page overlays ([4664cdc](https://github.com/Samuellct/portfolio-2026/commit/4664cdca27bdc3f68652892c434ebee477987344))
* let the navbar fold after a click on one of its links ([2ce40c7](https://github.com/Samuellct/portfolio-2026/commit/2ce40c7c7c91f2590ad086655ef2844b5b6cc6ab))
* localize the 404 page under a locale prefix ([5db74fd](https://github.com/Samuellct/portfolio-2026/commit/5db74fd64805bf92b406595b342bf9b000f4e09d))
* make the language switcher visible and accessible ([601cf96](https://github.com/Samuellct/portfolio-2026/commit/601cf96456d3f12d3f400b041a6b037a160c61f5))
* surface the direct email before the contact form ([722b4e6](https://github.com/Samuellct/portfolio-2026/commit/722b4e609763277f8bcc25a10bf625b92f876883))

### Modifié

* drop the landing keys and leftovers ([9ee1e63](https://github.com/Samuellct/portfolio-2026/commit/9ee1e6356087a3e2783189c9ff48acdf3294313e))

## [4.22.0](https://github.com/Samuellct/portfolio-2026/compare/v4.21.0...v4.22.0) (2026-10-09)

### Ajouté

* melt the navigation bar into the home hero ([bba35a9](https://github.com/Samuellct/portfolio-2026/commit/bba35a9db5eae3e3f7717bdf8d22983b68673a08))
* move the homepage contact section onto paper ([dae247f](https://github.com/Samuellct/portfolio-2026/commit/dae247f5409b67d8758e922a6be31587e7652af9))
* print the hero sky as a halftone night plate ([a08c5a2](https://github.com/Samuellct/portfolio-2026/commit/a08c5a2367134aa07e9d36334d0a6b76eb862c34))
* print the particle collision in riso inks ([78382ef](https://github.com/Samuellct/portfolio-2026/commit/78382ef03ea857d43a1f6db99002426deb871915))
* recompose the hero so content and background share the width ([8de789e](https://github.com/Samuellct/portfolio-2026/commit/8de789e2d4d1d42f6ebc1b6924b6bceddb72366d))
* remove the homepage projects section now carried by the hero ([757fff1](https://github.com/Samuellct/portfolio-2026/commit/757fff19004498cedf7371876dcdd5ad967bd4b9))
* retune the hero sky to the bench choice ([62ad144](https://github.com/Samuellct/portfolio-2026/commit/62ad144a327de324054faab36a159fd53a0c5fc9))
* strengthen the homepage hierarchy within the existing design system ([2521c28](https://github.com/Samuellct/portfolio-2026/commit/2521c2885fb799d2469514f7519d0ee00fa7cd8b))

### Corrigé

* always open the dedicated page from the navigation bar ([6e43d84](https://github.com/Samuellct/portfolio-2026/commit/6e43d84b26f0c59e25de6f2e7cbda8516b69d569))
* drop the numbered eyebrow from the projects page ([a244979](https://github.com/Samuellct/portfolio-2026/commit/a244979efb5f9e2d696641f9207d1e97566a09be))
* give each homepage section its own background ([1546fb6](https://github.com/Samuellct/portfolio-2026/commit/1546fb650d335f2697ba230945e1664b20f8b870))
* lay the profile stats out in the flow with their context shown ([90b0344](https://github.com/Samuellct/portfolio-2026/commit/90b03448e1ed45baa5ef376c88a773cd1e6196b4))
* number the contact label after about ([0234b6c](https://github.com/Samuellct/portfolio-2026/commit/0234b6cffe3e9e3594ddf1075ae6866d55e8ce10))
* polish the homepage after the hero and contact rework ([f84ccad](https://github.com/Samuellct/portfolio-2026/commit/f84ccad45d35444fe1adb629565d274a797b5005))
* size homepage sections to their content ([852eec1](https://github.com/Samuellct/portfolio-2026/commit/852eec16c445cb53f64ff54478d056021e29083c))
* start the hero paper fringe below the fold ([36b78f2](https://github.com/Samuellct/portfolio-2026/commit/36b78f214772ff83e4e8d51e0666015cbf194228))

### Modifié

* drop tokens and animations orphaned by the hero rework ([d79afff](https://github.com/Samuellct/portfolio-2026/commit/d79afff068a33396e3f3a30fd79e7bfd5c9953c4))
* resolve the decorative orbs in the about section ([649e49c](https://github.com/Samuellct/portfolio-2026/commit/649e49ca3c1162915f0c3dd4469c0819e9bece43))

## [4.21.0](https://github.com/Samuellct/portfolio-2026/compare/v4.20.0...v4.21.0) (2026-10-08)

### Ajouté

* close the about page with a CV-first call to action ([fc4082b](https://github.com/Samuellct/portfolio-2026/commit/fc4082bc0b50c3f0960c8f6b41c889b9052d5e42))
* rework the three about-page illustrations for framing and quality ([e10d4f4](https://github.com/Samuellct/portfolio-2026/commit/e10d4f40a597bbdc9feaabb496cfdc43d3363029))

### Corrigé

* keep keyboard focus visible on the about page ([9c51e72](https://github.com/Samuellct/portfolio-2026/commit/9c51e7299b678aab6f47034817828760a3415914))
* keep the about intro within the viewport on small screens ([a3f9326](https://github.com/Samuellct/portfolio-2026/commit/a3f9326f762ba1b5b6d8ea4bf480b4cba13429a1))
* keep the about page on paper after arriving from the home page ([cf9b06f](https://github.com/Samuellct/portfolio-2026/commit/cf9b06fa3f73a3d53fb7c2e3a6518d24728e1768))
* keep the about section rail in sync after a pin is removed ([be3098f](https://github.com/Samuellct/portfolio-2026/commit/be3098f95623c58de01512ba01cf6c8b4439ac5e))
* lengthen the about page pins to 1300px ([c15c984](https://github.com/Samuellct/portfolio-2026/commit/c15c984c7bcbba99eab46e4c3390f6dd82a9e970))
* remove hardcoded section colors from the SVG illustrations ([066108b](https://github.com/Samuellct/portfolio-2026/commit/066108b8a14c3ede79c84b270c01e2652e56a144))
* remove the back link from the about page ([e1ed0c6](https://github.com/Samuellct/portfolio-2026/commit/e1ed0c6c523903ea956c90f9609ab0783162a724))
* shorten the about page pin lengths and add section navigation ([a657905](https://github.com/Samuellct/portfolio-2026/commit/a657905e7bd6a6002b83addccc14abd149b17d06))
* show result units on the about internship cards ([0659b9b](https://github.com/Samuellct/portfolio-2026/commit/0659b9bd0bc1a29d350b535781d3ee22c9a77450))
* show section headings as soon as each pinned section starts ([dc8666c](https://github.com/Samuellct/portfolio-2026/commit/dc8666c8698701c67c79e48748f365af924fb255))
* show the about intro buttons as pills from the start ([2b2e137](https://github.com/Samuellct/portfolio-2026/commit/2b2e13723453fcd107e8dfaa385dafe14823f995))
* show the whole about intro without pinning it ([327390e](https://github.com/Samuellct/portfolio-2026/commit/327390e5f4c488907b4f9ecca57fa7f53421b166))

### Modifié

* bring the about page back to the shared palette and type ([35d94ea](https://github.com/Samuellct/portfolio-2026/commit/35d94ea3622a961304d7cbc61e6a8f8946916a2a))

## [4.20.0](https://github.com/Samuellct/portfolio-2026/compare/v4.19.0...v4.20.0) (2026-10-07)

### Ajouté

* close project pages with a contact and CV call to action ([0879a5f](https://github.com/Samuellct/portfolio-2026/commit/0879a5fcc815d3882d2f94a5a84510cf10a3f2ba))
* let project results carry an uncertainty and a baseline ([bfba716](https://github.com/Samuellct/portfolio-2026/commit/bfba71675ca1af9aaddfeb86f2de41fe79264edc))
* render figures uncropped with captions and secondary project links ([d043912](https://github.com/Samuellct/portfolio-2026/commit/d043912279cff2c31d733b2cb7b06001a5124092))

### Corrigé

* keep the category filter when returning from a project page ([960214d](https://github.com/Samuellct/portfolio-2026/commit/960214dc0b6b1095e789cf0a333ed3e50b224bec))
* order projects by the start of their period ([2eb8642](https://github.com/Samuellct/portfolio-2026/commit/2eb8642ed21e3f13645ddd3492100a005187e3ba))
* put the narrative before the metadata on mobile project pages ([10c5413](https://github.com/Samuellct/portfolio-2026/commit/10c54132834817391d78d594db5ce7d05c8b9149))
* sharpen the AlpineRoute hook and gloss its acronyms ([3624f0e](https://github.com/Samuellct/portfolio-2026/commit/3624f0e0c471563665cc4a07cc0a601755c684d7))
* show AlpineRoute measures and keep result values on one line ([6a5e9e5](https://github.com/Samuellct/portfolio-2026/commit/6a5e9e596a79433a75ace28a6d88408c19320187))
* show full short descriptions and a visible action on project cards ([35bed45](https://github.com/Samuellct/portfolio-2026/commit/35bed451ff30f133e46f4ccca777f325fabcd51a))

## [4.19.0](https://github.com/Samuellct/portfolio-2026/compare/v4.18.0...v4.19.0) (2026-10-06)

### Ajouté

* introduce a single type scale and raise micro text to readable sizes ([3da8b6b](https://github.com/Samuellct/portfolio-2026/commit/3da8b6ba526e09e5f1c4fc6d2b5f03efa16acc29))
* switch the shared palette to the riso paper and inks ([d2506d3](https://github.com/Samuellct/portfolio-2026/commit/d2506d324f454f0f1b48831073d655d6fd649ac4))

### Corrigé

* raise placeholder, caption and small label contrast to WCAG AA ([c12e26a](https://github.com/Samuellct/portfolio-2026/commit/c12e26a48ec98e1bd0843a2345680c6c92ec4d99))
* shorten page transitions and simplify the hero title entrance ([5acd9ee](https://github.com/Samuellct/portfolio-2026/commit/5acd9eec4825394a553eb714256eb9819e76cbb4))

### Modifié

* enable workers observability logs ([9cdc270](https://github.com/Samuellct/portfolio-2026/commit/9cdc270a4b921b1aa553b34cc8fbdc080da32394))
* remove decorative glows and inert backdrop blur ([d73aeca](https://github.com/Samuellct/portfolio-2026/commit/d73aeca75774e2bfe8b07fff9377a594990eb17a))
* route hardcoded colors through theme tokens ([edb8415](https://github.com/Samuellct/portfolio-2026/commit/edb8415f543d70464e958e244ed917ac12b8c021))

## [4.18.0](https://github.com/Samuellct/portfolio-2026/compare/v4.17.0...v4.18.0) (2026-10-06)

### Ajouté

* add an experience section to the about page ([8bbeae9](https://github.com/Samuellct/portfolio-2026/commit/8bbeae908ef3e32ca942753398117e2a8af95282))

### Corrigé

* derive the homepage statistics from the project data ([a220edf](https://github.com/Samuellct/portfolio-2026/commit/a220edf53c633754ea97c4e8d79f4d43cd5d2a97))
* keep unit casing in the experience results ([01b6991](https://github.com/Samuellct/portfolio-2026/commit/01b6991caa87babbd0d1824e0c246e5a3370bb2b))
* realign the remaining FR/EN content divergences ([673201f](https://github.com/Samuellct/portfolio-2026/commit/673201facf0ddf88fc94a821b85fc0d6f6639795))

### Modifié

* derive the tech inventory from real project data with curation ([609c011](https://github.com/Samuellct/portfolio-2026/commit/609c0118679146d1241098a3b3205a217aea94ac))

## [4.17.0](https://github.com/Samuellct/portfolio-2026/compare/v4.16.0...v4.17.0) (2026-10-06)

### Ajouté

* surface the rewritten "what I build" paragraph on the homepage ([2b3a87d](https://github.com/Samuellct/portfolio-2026/commit/2b3a87d66f21731fd84821ac099b35e35ee67ed0))

### Corrigé

* align the projects preview with the real categories ([902905b](https://github.com/Samuellct/portfolio-2026/commit/902905b871a8b5ead6c4dc81f9892b2e81555fa9))
* broaden knowsAbout in the JSON-LD to match the profile ([9f8b05b](https://github.com/Samuellct/portfolio-2026/commit/9f8b05bc4b6abdfe8dc736729bb3b6c1957725f5))
* rewrite the contact copy in a single direct voice ([5785637](https://github.com/Samuellct/portfolio-2026/commit/57856377bb30d41e35f51a9742a663eeed162b05))

### Modifié

* apply the editorial role matrix to presentation copy ([8670aff](https://github.com/Samuellct/portfolio-2026/commit/8670affa8234239bfdbea260525951ada9aaf27d))

## [4.16.0](https://github.com/Samuellct/portfolio-2026/compare/v4.15.1...v4.16.0) (2026-10-05)

### Ajouté

* remove the personal links page project ([3c58a52](https://github.com/Samuellct/portfolio-2026/commit/3c58a524936550f0c9108e82c7dc74df6dc61c0d))
* restructure and illustrate data analysis, quantum and saturn rings ([3800965](https://github.com/Samuellct/portfolio-2026/commit/3800965973fe623e20ff39aa8c482d7f26bc2a38))
* restructure and illustrate delivr, jellyux and accred ([a81975c](https://github.com/Samuellct/portfolio-2026/commit/a81975cea7df85f9a0295ce3d53040ea98a5e598))
* restructure and illustrate home server, portfolio and hep-gui ([c499b39](https://github.com/Samuellct/portfolio-2026/commit/c499b396b13c913c494f9d949c24dcfdbf3302d7))
* restructure and illustrate labview and master 1 internship ([8288270](https://github.com/Samuellct/portfolio-2026/commit/8288270a9d23ac19e176ca25644afc1c1aa0860f))

## [4.15.1](https://github.com/Samuellct/portfolio-2026/compare/v4.15.0...v4.15.1) (2026-10-05)

### Corrigé

* align project statuses, periods and descriptions with reality ([a5e0cbc](https://github.com/Samuellct/portfolio-2026/commit/a5e0cbcedf76b1cbddaa3d1f2c685efca94dd930))
* correct factual errors and typos in project entries ([d9570a2](https://github.com/Samuellct/portfolio-2026/commit/d9570a21bc152f443f025b0f3d190c4034fd9ddb))
* correct outdated versions and broken links in project entries ([4ac6700](https://github.com/Samuellct/portfolio-2026/commit/4ac6700813e0dd85d27b8d6aa14264cf93eb26c5))
* drop the location pin from non-location project metadata ([b6021f3](https://github.com/Samuellct/portfolio-2026/commit/b6021f3e34a741edbfcb60a23710172a70c27f6f))
* restore the page title template on project pages ([4e591e2](https://github.com/Samuellct/portfolio-2026/commit/4e591e21d920ac78feb9c3539028cb50866d2252))

## [4.15.0](https://github.com/Samuellct/portfolio-2026/compare/v4.14.1...v4.15.0) (2026-09-28)

### Ajouté

* disallow AI training crawlers and declare content signals in robots.txt ([a5e998b](https://github.com/Samuellct/portfolio-2026/commit/a5e998b809d98a5b05c19ddc9b4c37fcca9a6940))

## [4.14.1](https://github.com/Samuellct/portfolio-2026/compare/v4.14.0...v4.14.1) (2026-09-16)

### Corrigé

* move the context section to the sidebar and limits to the end of the narrative ([57c99f3](https://github.com/Samuellct/portfolio-2026/commit/57c99f373c98e9f7ff4fc9f2c78065ba61fa34ac))

## [4.14.0](https://github.com/Samuellct/portfolio-2026/compare/v4.13.5...v4.14.0) (2026-09-15)

### Ajouté

* populate media, results and links for the three flagship projects ([5d5a343](https://github.com/Samuellct/portfolio-2026/commit/5d5a343dda435a0ef7a9f80f288944251efdaa64))
* render project pages as named optional sections with a results block ([7335b4f](https://github.com/Samuellct/portfolio-2026/commit/7335b4f40348076a628e4a407fd191e3a56a16b0))

### Corrigé

* crop project card images uniformly instead of letterboxing them ([bbb4930](https://github.com/Samuellct/portfolio-2026/commit/bbb4930d4ebf7333e54049935b580bc53d532504))
* use locale-neutral decimal separators in project result values ([5e1ff13](https://github.com/Samuellct/portfolio-2026/commit/5e1ff133fad423d16043eb363a0a78620377267f))

## [4.13.5](https://github.com/Samuellct/portfolio-2026/compare/v4.13.4...v4.13.5) (2026-09-15)

### Corrigé

* pass the release commit identity via env vars instead of git config ([4e1b398](https://github.com/Samuellct/portfolio-2026/commit/4e1b398f1cc0e84a8e00fdab151eb2a431ed4c87))

## [4.13.4](https://github.com/Samuellct/portfolio-2026/compare/v4.13.3...v4.13.4) (2026-09-15)

### Performance

* convert remaining project images to WebP ([7c419f4](https://github.com/Samuellct/portfolio-2026/commit/7c419f4993f8d0e4e309d182926a83909b56b10f))
* enable Cloudflare Images via the Workers binding ([031477c](https://github.com/Samuellct/portfolio-2026/commit/031477c2db5b3d851eb8317a919c6237098e959a))
* resolve project data on the server and pass it as props ([9cd8f55](https://github.com/Samuellct/portfolio-2026/commit/9cd8f5523259af32e864f6cada3bcf337010fcb3))

## [4.13.3](https://github.com/Samuellct/portfolio-2026/compare/v4.13.2...v4.13.3) (2026-09-13)

### Corrigé

* pin conventional-changelog-conventionalcommits to a version compatible with the installed writer ([514dbb0](https://github.com/Samuellct/portfolio-2026/commit/514dbb0de358cb97c0ede813096e193e783a1f2e))

### Modifié

* add semantic-release and its plugins ([4c07f89](https://github.com/Samuellct/portfolio-2026/commit/4c07f898f8193a52775c02b0df2621f341bedea4))
* configure semantic-release for the portfolio release flow ([acac242](https://github.com/Samuellct/portfolio-2026/commit/acac242893d676476ec974799304aefbed3b277a))

## [4.13.2] - 2026-09-13

Phase 5bis de la feuille de route V5 : assainissement de la chaîne de travail (deux dépôts vers un seul).

### Modifié

- **Dépôt unique** - `Samuellct/portfolio-2026` devient le seul dépôt GitHub (travail et déploiement continu). `Website_testing`, dépôt de travail parallèle jamais réellement déployé, est retiré de la boucle et gardé dormant comme filet de sécurité.
- **Migration de l'adaptateur de déploiement Cloudflare** (`AUDIT-087`) - `@cloudflare/next-on-pages`, déprécié et bloquant (conflit de peer dependencies avec `wrangler`, incompatible avec le retrait du runtime edge de la Phase 2), est remplacé par `@opennextjs/cloudflare` sur Cloudflare Workers (Workers Builds). Aucun pipeline CI/CD supplémentaire introduit, le dashboard Cloudflare reste seul responsable du build/déploiement sur push.
- **Bascule de production** - le domaine `samuel-lecomte.fr` et `www.samuel-lecomte.fr` sont rattachés au nouveau Worker `portfolio-2026` ; l'ancien projet Cloudflare Pages du même nom, sans domaine ni trafic, est supprimé.

### Corrigé

- **Rideau de transition de page invisible** (`AUDIT-088`) - `tailwind.config.ts` ne scannait pas `src/context/`, ce qui empêchait la classe `z-index: 200` du rideau de transition d'être générée. Le contenu réapparaissait avant la fin de l'animation.

## [4.13.1] - 2026-09-12

### Corrigé

- **Filtre par technologie retiré** (`AUDIT-083`) - le menu déroulant listant les quelque 60 technologies s'est révélé inutilisable en usage réel. Retiré au profit de la recherche texte seule, qui couvrait déjà les technologies et donne le même résultat.

## [4.13.0] - 2026-09-12

Phase 5 de la feuille de route V5 : listing et cartes de projets.

### Ajouté

- **Technologies sur les cartes** (`AUDIT-010`) - chaque carte du listing affiche jusqu'à 3 technologies en puces, avec un « +N » discret au-delà. Le recruteur qui balaie la grille à la recherche de mots-clés techniques (Python, Docker, React) n'a plus besoin d'ouvrir chaque fiche pour les voir.
- **Navigation entre fiches** (`AUDIT-019`) - chaque fiche projet propose désormais un projet précédent et un projet suivant (dans l'ordre chronologique du listing, en boucle), ainsi que jusqu'à 3 projets connexes (même catégorie ou technologies communes). Le libellé de catégorie de la fiche ouvre le listing déjà filtré sur cette catégorie.
- **Filtre par technologie et recherche** (`AUDIT-083`) - le listing se filtre désormais par technologie (menu déroulant, alimenté par les technologies réellement utilisées) en plus de la catégorie, et se cherche par texte libre (titre, description, technologies, mots-clés), insensible à la casse et aux accents.

### Modifié

- **Titre de la page listing** (`AUDIT-066`) - `/projects` porte désormais son propre titre (« Projets » / « Projects »), distinct du libellé « Travaux récents » de l'aperçu sur l'accueil, qui reste inchangé.

### Corrigé

- **Grille en couleur sur tous les appareils** (`AUDIT-015`) - le filtre en niveaux de gris, auparavant levé au survol seulement, est retiré : la grille du listing s'affiche en couleur par défaut, y compris sur mobile et tablette où le survol n'existe pas.
- **Alignement des cartes** (`AUDIT-084`) - une hauteur minimale sur le titre absorbe l'écart entre un titre sur une ligne et un titre sur deux, pour que les liens « Voir le projet » d'une même rangée restent alignés.

## [4.12.0] - 2026-09-11

Phase 4 de la feuille de route V5 : design system et accessibilité transverse.

### Ajouté

- **Source unique des tokens de couleur** (`AUDIT-047`) - nouveau module `src/lib/theme.ts` : les quatre quasi-noirs, les dix fonds de section et les quatre accents en un seul endroit, lu par `tailwind.config.ts` comme par le code applicatif. La palette n'était jusque-là définie qu'en trois exemplaires partiellement divergents.
- **Primitives de design system** (`AUDIT-047`) - `src/components/ui/Button.tsx`, `Tag.tsx`, `Badge.tsx`, `Figure.tsx` et le joint de classes `src/lib/cn.ts`. Les cas nets sont migrés (filtres du listing, tags de technologies, badges de statut, image de fiche) ; les cas singuliers sont adaptés par les phases suivantes.
- **Échelles de tokens nommées** (`AUDIT-047`) - gris textuels (`text-muted`, `text-subtle`, `text-faint`), tailles, interlettrage, interlignage et rayon de bordure. Chaque token conserve la valeur calculée qu'il remplace ; environ quatre-vingt-dix valeurs typographiques ad hoc sont supprimées.
- **Annonce des résultats de filtrage** (`AUDIT-054`) - le listing des projets expose l'état actif de chaque filtre (`aria-pressed`, `role="group"`) et annonce le nombre de projets affichés dans une région `aria-live`, avec pluralisation FR et EN.

### Modifié

- **Bebas Neue restreint aux titres d'affichage courts** (`AUDIT-056`) - les titres de cartes du listing, les titres de projets de l'accueil, le titre principal des fiches et les sous-titres du Markdown passent à Syne en semi-gras, casse normale, mieux lisibles en français accentué. Bebas reste sur les libellés et titres de section, les filigranes, le logo et le menu ; le titre du hero garde Unbounded.
- **Contraste du texte relevé au niveau WCAG AA** (`AUDIT-029`) - le pied de page, les libellés de formulaire, les métadonnées de cartes, le crédit d'image et plusieurs textes de la page À propos passent d'un gris sous le seuil à un gris conforme (au moins 4,5:1). Les liens géants du menu plein écran restent volontairement discrets au repos.

### Corrigé

- **Menu plein écran accessible** (`AUDIT-053`) - le calque devient un vrai dialogue modal : rôle `dialog`, piège de focus au clavier, fermeture par Échap, reste de la page rendu inerte, focus restitué à la fermeture. Le motif ARIA `menu` / `menuitem`, inadapté et sans modèle clavier, est retiré ; la classe morte `hover:text-shadow-glow` est supprimée ; les libellés ARIA de la navigation et du bouton menu sont traduits.
- **Cibles tactiles portées à 44 px** (`AUDIT-052`) - le sélecteur de langue, les boutons de filtre, les liens du pied de page et les liens « Retour » reçoivent une zone cliquable d'au moins 44 px de haut sans changement de rendu. Le sélecteur de langue reçoit aussi un libellé accessible explicite.

---

## [4.11.0] - 2026-09-11

Phase 3 de la feuille de route V5 : fondations des données projets.

### Ajouté

- **Dictionnaire canonique des technologies** (`AUDIT-050`) - nouveau module `src/lib/technologies.ts` : nom d'affichage exact, couleur et famille de chaque techno, source unique. `ProjectData.technologies` est typé sur ses clés, une graphie non canonique devient une erreur de compilation.
- **Modèle `ProjectData` étendu** (`AUDIT-018`) - six champs optionnels : `kind`, `media[]` (avec `role`, `frame`, `caption`, `credit`), `results[]`, `limits`, `links[]`, `sourceOfSkills`. Aucune des 19 fiches n'est migrée : le remplissage se fait fiche par fiche en Phases 7-8.
- **Illustration TimePredict** - `public/images/timepredict.webp` : la courbe vitesse-pente mesurée (26 301 segments GPS, IC 95 %) comparée au modèle de Minetti et à l'ancienne table. Choix définitif de traitement en Phase 7.

### Corrigé

- **Sélection et tri de l'accueil** (`AUDIT-005`) - la section « Travaux récents » suit maintenant le drapeau `featured` (JellyUX, AlpineRoute, TimePredict, stage M2) trié par date de création décroissante, au lieu d'un découpage cassé sur un tiret cadratin absent des données.
- **Tri du listing** (`AUDIT-009`) - `/projects` trie par date de création décroissante ; les deux stages de recherche ne sont plus relégués en fin de liste.
- **Casse des technologies** - `TailwindCSS` -> `Tailwind CSS`, `rasterio`/`Rasterio` fusionnés, `MadGraph`/`MadGraph5` unifiés, `Scipy` -> `SciPy`, `networkx` -> `NetworkX`, `osmnx` -> `OSMnx`, `Sympy` -> `SymPy`, `MapLibreGL` -> `MapLibre GL JS`, etc. Les agrégations de la page À propos ne comptent plus une techno deux fois.

---

## [4.10.0] - 2026-09-10

Phase 2 de la feuille de route V5 : assainissement de la base technique.

### Ajouté

- **Garde `prefers-reduced-motion` global** - nouveau hook `useReducedMotion` (`src/hooks/use-reduced-motion.ts`), source unique lue au démarrage. Sous ce réglage : Lenis n'est pas instancié (défilement natif), Framer Motion passe en `MotionConfig reducedMotion="user"`, l'écran d'entrée et son canvas sont sautés, les canvas `WaveBackground` et `ParticleCollision` ne sont pas montés, et les `ScrollTrigger` GSAP à `pin` ou `scrub` laissent place à un affichage immédiat du contenu (les sections épinglées de la page À propos se révèlent d'emblée, défilement natif).

### Corrigé

- **Intégration Lenis et GSAP ScrollTrigger** (`AUDIT-045`) - `SmoothScrollContext` synchronise `ScrollTrigger.update` sur le défilement Lenis et pilote Lenis depuis `gsap.ticker` ; la boucle `requestAnimationFrame` qui fuyait au démontage est supprimée ; l'instance Lenis est exposée par le contexte.
- **Redirections des URL sans locale** (`AUDIT-063`) - `/about`, `/projects`, `/contact` et `/projects/*` renvoient une 301 vers leur équivalent préfixé `/fr`.
- **Cliquet des sections épinglées** (`AUDIT-079`, préservé) et **`ParticleCollision`** (`AUDIT-086`, préservé, avec le seul ajout du garde reduced-motion).

### Supprimé

- **Easter egg injoignable** (`AUDIT-041`) - le dossier `src/components/easter-egg/` (842 lignes), le contexte associé, et la dépendance `@fireworks-js/react`. Le composant qui déclenchait la collecte d'icônes n'était monté nulle part.
- **Utilitaires CSS morts** (`AUDIT-043`) - `.glass`, `.glow-cyan`, `.glow-purple`, `.text-outline`, `.reveal-up`, `.stagger-reveal` et l'animation Tailwind `float`, tous sans aucune utilisation. La palette (dont `accent-amber`) et les polices sont inchangées.
- **Sitemap statique obsolète** (`AUDIT-062`) - `public/sitemap.xml` (URL sans préfixe de locale, `lastmod` figé) qui masquait le sitemap généré et localisé de `src/app/sitemap.ts`.
- **Commentaires de dette** (`AUDIT-075`) - « ajouter lien blog » dans `NavBar` et « marche pas comme attendu » sur le parallaxe de la page À propos, dont l'intervalle est désormais stabilisé par `invalidateOnRefresh`.

---

## [4.9.29] - 2026-09-10

### Corrigé

- **Transition de l'écran d'entrée vers l'accueil** - la refonte du rendu serveur (4.9.28) faisait jouer le fondu d'arrivée de la page et l'apparition lettre par lettre du prénom pendant que l'overlay noir les masquait, et laissait le fond de page bloqué sur la couleur d'une mauvaise section (flash vert) au moment où l'overlay se retirait. L'accueil est maintenant monté une seule fois derrière l'overlay ; l'animation du prénom (`HeroSection`) et la mise en place des changements de couleur de fond au défilement (`HomePageClient`) sont différées à la fin de l'écran d'entrée, quand la mise en page est stable. La transition CSS redondante `transition: background-color` sur `body` est retirée : GSAP pilote seul l'animation de couleur.

---

## [4.9.28] - 2026-09-10

Phase 1 de la nouvelle feuille de route V5 (`TODO_V5.md`) : correctifs P0. Voir aussi le commit `ci:` rattaché à la Phase 0, qui rend l'étape `npm audit` de la CI non bloquante.

### Corrigé

- **Rendu serveur du contenu** (`AUDIT-001`) - `Providers` ne bloque plus l'arbre derrière `mounted` : `MainLayout` et le contenu des pages sont rendus au serveur. Le HTML servi de `/fr`, `/en`, `/fr/projects`, `/fr/about` et des fiches projets contient désormais le texte visible (hero, sections, pied de page) au lieu d'un corps vide. L'écran d'entrée devient un overlay client, décidé à partir d'un indicateur `sessionStorage` et affiché uniquement sur `/`.
- **Écran d'entrée non bloquant** (`AUDIT-002`) - la progression de l'hyperespace est pilotée par le temps écoulé et non par le nombre d'images, et un secours à 2 s force la sortie si l'animation n'a pas rendu la main. Un onglet mis en arrière-plan ne peut plus figer l'entrée.
- **Garde-fou d'image** (`AUDIT-004`) - une image de fiche qui échoue au chargement affiche un bloc de repli (couleur de catégorie et titre) au lieu d'un spinner sans fin. L'image `timepredict.webp`, absente, sera fournie avant la Phase 3.
- **Métadonnées SEO** (`AUDIT-006`) - les six champs de description (`metadata.home`, `metadata.about`, `metadata.projects`, avec leurs `ogDescription`) parlent désormais d'analyse « sur des données des expériences ATLAS et LHCb du CERN » plutôt que de « stages de recherche au CERN ».
- **Objectif professionnel** (`AUDIT-007`) - retrait de toute mention de thèse dans `hero.description` et `about.full.goals` (FR et EN), au profit d'une formulation d'objectif sans énumération de métiers. Formulation posée comme base, à affiner lors du repositionnement du hero (`AUDIT-037`).
- **Prénom du hero** (`AUDIT-003`) - `hero.greeting` FR ramené à « Samuel », alignant les deux langues sur une chaîne courte et supprimant le débordement du `<h1>` en français.
- **Fautes de français** (`AUDIT-031`) - six accords et accents corrigés dans les descriptions de projets ; le compteur « N projets » de la page À propos passe par une clé i18n avec pluriel ICU au lieu d'une chaîne anglaise codée en dur.
- **Tirets cadratins** (`AUDIT-049`, `AUDIT-076`) - les périodes de formation de `messages/en.json` et les titres FR des deux stages n'utilisent plus que le trait d'union.

### Performance

- **Retrait du runtime edge** (`AUDIT-020`) - `export const runtime = 'edge'` supprimé des layouts `about`, `contact` et `projects` : ces pages plus la route `projects/[category]/[id]` repassent en prérendu statique (`●`) à la construction.

---

## [4.9.27] - 2026-09-06

### Vérifié

- **Clôture de la Roadmap V5** - Revue finale sur l'ensemble du site après les 10 phases précédentes (métadonnées SEO, parité FR/EN, fiches projets, statuts, JellyUX, Delivr, couleurs de catégorie, labels de section, accent tertiaire, dette technique) : build et lint verts, 15 fiches de projets visibles confirmées sur `/projects` en EN et FR (les 4 fiches masquées `ising-model`/`weather-station`/`muon-lifetime`/`arduino-anemometer` toujours intactes), section Blog toujours en "Coming Soon", console navigateur propre sur `/`, `/about`, `/projects` et `/contact`. Aucune régression trouvée, aucun code ni contenu modifié au-delà d'une correction de décompte obsolète dans `TODO_V5.md` lui-même.
- Le registre de traçabilité de `TODO_V5.md` recense 23 items, tous avec un statut final renseigné (fait, reporté, écarté ou rejeté). Deux points restent ouverts pour une suite éventuelle, hors périmètre de cette Roadmap : la fiche Work Log/App_android (dépôt privé, aucune image disponible) et le regroupement des appels `gsap.registerPlugin`.

---

## [4.9.26] - 2026-09-06

### Corrigé

- **Commentaire de debug retiré** - `{/* test nouvelle deco */}` supprimé de `src/app/twitter-image.tsx`, sans autre changement.
- **Documentation `CLAUDE.md` resynchronisée** - Section Styling corrigée : polices (`font-body` était documenté comme Inter, en réalité Syne ; ajout des polices non documentées `display-accent`/Unbounded et `fraunces`/Fraunces) et couleur `primary` (documentée à `#030308`, en réalité `#06060e` avec ses variantes `light`/`dark`). Ajout d'une précision sur `react-icons` : conservé volontairement aux côtés de `lucide-react` pour les logos de marque (Docker, Nextcloud, Proxmox, Jellyfin) que ce dernier ne fournit pas, ce n'est pas une dépendance redondante à retirer.
- Note : le regroupement des appels `gsap.registerPlugin` (sous-étape 10.2 de `TODO_V5.md`) n'a pas été traité dans cette phase, à la demande de l'utilisateur.

---

## [4.9.25] - 2026-09-05

### Ajouté

- **Accent tertiaire réservé** - Nouveau token `accent-amber` (`#d9713a`, "orange LED sourd") dans `tailwind.config.ts`, sans modification des accents existants (cyan/violet/rose). Utilisé dans `ParticleCollision.tsx` (effet de la page Contact) comme un 4e palier rare de trajectoire (environ 1 track sur 50, soit ~1 collision sur 3-4 en moyenne), aux côtés des 3 paliers cyan/violet/vert existants déjà réutilisés de la palette de catégories. Teinte choisie après test de 6 candidats directement sur le fond réel de l'effet en fonctionnement. Le badge "Open to work" du hero, qui utilise un vert sémantique distinct pour signaler la disponibilité, n'a pas été touché.

---

## [4.9.24] - 2026-09-05

### Corrigé

- **Renumérotation du label Contact** - `contact.sectionLabel` repassé de "04 · Contact" à "03 · Contact" (`messages/en.json`/`fr.json`). L'entrée 4.9.23 avait renuméroté Contact à "04" en anticipation du retour du Blog ; l'utilisateur a signalé que la section Blog est déjà masquée sur le site actuel (probablement par un interrupteur dans le code, `BlogSection.tsx` n'étant importé nulle part), donc la question de la conserver ne se pose pas encore et aucun créneau ne doit lui être réservé dans la numérotation visible. Séquence finale : About (01), Projects (02), Contact (03).

---

## [4.9.23] - 2026-09-05

### Modifié

- **Nomenclature des labels de section** - Remplacement du format "001 — About" (tiret cadratin, numérotation sur 3 chiffres incohérente d'une page à l'autre) par "01 · About" (point médian, numérotation sur 2 chiffres) sur les 7 occurrences de `sectionLabel` (`messages/en.json`/`fr.json`). Format choisi après test de 8 candidats en conditions réelles (taille et tracking exacts du composant `.section-label`).
- Constat noté en cours de phase, sans action associée : `BlogSection.tsx` n'est actuellement importé nulle part (ni dans `HomePageClient.tsx` ni ailleurs) - le Blog n'est pas rendu sur la homepage aujourd'hui. *(Voir 4.9.24 : la correction de numérotation initialement appliquée sur cette base a été revue.)*

---

## [4.9.22] - 2026-09-05

### Modifié

- **Consolidation des couleurs de catégorie** - `CategoryData` (`src/lib/projects.ts`) reçoit un nouveau champ `mutedColor`, qui centralise la teinte sombre de fond au survol (`#1a4a5c`/`#3d2a5c`/`#1a4a3d` pour personal/academic/internship). `ProjectsSection.tsx` lit désormais cette valeur via `getCategoryById` au lieu d'une map locale dupliquée. Aucune valeur ni aucun rendu changés : vérifié par lecture directe de `getComputedStyle` sur les 3 catégories (couleurs identiques au pixel près, opacité 100 %), en plus de la comparaison visuelle.

---

## [4.9.21] - 2026-09-05

### Ajouté

- **Fiche Delivr** - Nouvelle entrée `personal` (`src/lib/projects.ts`) : application Android qui scanne la feuille de livraison papier d'une tournée de petits-déjeuners, en extrait les numéros de cottages par OCR hors ligne (Google ML Kit), les trie et guide la tournée cottage par cottage. Kotlin/Jetpack Compose/Room, CI/CD réelle. Image `public/images/delivr.png` : composite des deux captures d'écran réelles du projet (écran d'accueil + mode livraison), assemblées côte à côte sur un fond sombre assorti à la palette du site.

### Reporté

- **Fiche Work Log (`App_android`)** - Nom réel du projet identifié (`app_name` = "Work Log", package `com.interim.hours`) : suivi d'heures et de rémunération pour l'intérim (missions/agences multiples, indemnités IFM/ICCP, heures supplémentaires par paliers, primes de nuit). Fiche non créée pour l'instant : le dépôt GitHub associé est privé, et aucune image (icône ou capture) n'existe dans le dépôt.

---

## [4.9.20] - 2026-09-05

### Ajouté

- **Fiche JellyUX** - Nouvelle entrée `personal` traitant JellyUX comme une famille de 3 plugins Jellyfin (`src/lib/projects.ts`) : présentation générale de l'intention, puis une sous-section Markdown par plugin (Homepage v2.9.0, Keep or Remove v1.0.2, Easy Notif v0.5.0) avec son propre lien GitHub. Bouton GitHub de la sidebar pointant vers l'organisation `https://github.com/JellyUX`. Image `public/images/jellyux.png` (capture d'écran réelle du plugin Homepage). Comblait un angle mort du portfolio : c'était le travail le plus mature (dépôts publiés, releases sémantiques, CI/CD) et il était totalement absent.

---

## [4.9.19] - 2026-09-05

### Modifié

- **Fiche TimePredict démasquée et réécrite** - `visible: false` retiré : le projet décrivait encore l'ancien pipeline notebook (UTCI/VPD, Meteostat/Open-Meteo/OpenWeatherMap) abandonné depuis la reconstruction du projet. Nouvelle description centrée sur l'état réel constaté sur le dépôt (`TimePredict/claude/`, dernier commit 2026-08-28) : 12 des 18 étapes de la roadmap terminées, composants validés sur données réelles avec métriques chiffrées (courbe vitesse-pente sur 26 301 segments GPS, modèle de niveau à 25,4 % d'erreur contre 37,0 % pour Riegel, module météo WBGT exact à 0,00°C près), moteur de prédiction pas encore assemblé. `technologies` et `domains` mis à jour pour refléter la stack réelle (rasterio, osmnx, geopandas, pvlib, thermofeel). Ajout du lien GitHub (`https://github.com/Samuellct/TimePredict`).

---

## [4.9.18] - 2026-09-05

### Ajouté

- **Statut de projet "Paused"** - Nouvelle valeur `paused` pour `ProjectData['status']` (`src/lib/projects.ts`), avec sa clé de traduction (`projects.status.paused`, EN/FR) et son badge dédié (gris/blanc discret, distinct du badge cyan "In Progress") dans la grille `/projects` et sur les pages de détail. Introduite pour des projets fonctionnels mais dont le développement est actuellement à l'arrêt, sans être ni "in-progress" ni réellement "completed".

### Modifié

- **Fiche AlpineRoute** - Statut passé à `paused` ; description mise à jour pour refléter que le projet ne tourne qu'en local (déploiement public non résolu pour l'instant) et en est à sa deuxième itération majeure. Ajout de `MapLibreGL`, `Leaflet`, `Recharts`, `TerraDraw` à la liste des technologies (stack frontend réelle du projet).
- **Fiche HEP-GUI** - Statut passé à `completed` ; ajout d'une phrase de clôture précisant qu'il s'agissait d'une preuve de concept dont le développement n'est pas poursuivi.
- **Fiche Accred** - Mise à jour pour refléter le test réel effectué au Festival de Cannes 2026 (déploiement privé), au lieu d'un test futur hypothétique.

---

## [4.9.17] - 2026-09-05

### Modifié

- **Parité FR/EN du profil** - Alignement du contenu EN sur la version FR (référence) dans `messages/en.json` : `about.full.intro` reprend maintenant les deux diplômes (Master Physique Fondamentale, DU Data Science) et le positionnement recherche/ingénierie logicielle, `about.full.goals` cite explicitement R&D/Data Engineering/DevOps, `about.education.master2.degree` aligné sur "Fundamental Physics and Applications". `about.interests.science.description` (FR) complété avec le festival de Deauville pour correspondre à l'EN.
- **Humanisation** - Reformulation de `about.full.experience` (EN et FR) pour retirer le remplissage générique ("handle terabytes of data", "collaborate within international research teams") au profit d'une formulation plus concrète et personnelle, sans changer les faits.
- **Corrections ponctuelles** - Espace double retiré dans `contact.page.description` (FR) ; ellipsis de troncature retirée du hover `about.stats.languagesHover` (EN et FR).

---

## [4.9.16] - 2026-09-05

### Modifié

- **Métadonnées SEO** - Réécriture des 13 clés `metadata.*` "description-style" (`home`, `about`, `contact`, `projects`, `jsonLd`) dans `messages/en.json` et `messages/fr.json`. Chaque page a désormais une formulation distincte (identité pour `home`, parcours/formation pour `about`, appel à l'action pour `contact`, panorama des projets pour `projects`, données structurées factuelles pour `jsonLd`), au lieu de variantes quasi identiques de la même phrase ("Showcasing research projects, data analysis work, and technical skills...").

---

## [4.9.15] - 2026-06-20

### Ajouté

- **Nouveau projet** — Ajout d'un projet dans la liste des projets.

### Modifié

- **Correction de texte** — Correction de contenu textuel sur le site.

---

## [4.9.14] - 2026-04-08

### Ajouté

- **CinemaSpotlight** — Nouveau composant SVG animé (`src/components/about/CinemaSpotlight.tsx`) pour l'intérêt "Cinéma". Projecteur avec bobines rotatives, faisceau corail, particules de poussière, silhouettes de public, palme/étoile, labels de festivals. Remplace `WaveEmitter.tsx`.
- **MountainProfile** — Nouveau composant SVG animé (`src/components/about/MountainProfile.tsx`) pour l'intérêt "Sports de montagne". Silhouette montagne détaillée, route d'escalade avec paramétrisation en longueur d'arc, 5 points d'ancrage, grimpeur, drapeau sommet. Remplace `ElevationPath.tsx`.

### Modifié

- **AboutSection stats — Floating Tags** — Refonte du bloc statistiques (`AboutSection.tsx`) : remplacement du grid de cartes par 3 tags flottants positionnés en absolu. Nombres en Fraunces italic avec gradient blanc→cyan, labels en petites capitales. Animation GSAP simplifiée (fade-in + stagger au lieu de rotateX + counter).
- **Intérêts — Schéma 3 "Contrast Play"** — Harmonisation des couleurs : Sports de montagne (cyan `#00f0ff`), Home Lab (orange `#e57000`), Cinéma (corail `#e5737d`). Suppression de `text-accent-purple` dans la section intérêts.
- **i18n intérêts** — Mise à jour des titres et descriptions : "Trail Running" → "Mountain Sports" / "Sports de montagne", "Science Communication" → "Cinema" / "Cinéma". Nouvelles descriptions adaptées.

### Supprimé

- `WaveEmitter.tsx` — Remplacé par CinemaSpotlight
- `ElevationPath.tsx` — Remplacé par MountainProfile

---

## [4.9.13] - 2026-04-07

### Modifié

- **Colorimétrie — palette B-révisée** — Remplacement de toutes les couleurs de fond de section par la palette "Warm-cool contrast" sans violet. Les teintes violettes/purple des fonds sont supprimées au profit de bleus profonds, bruns chauds et verts sombres.
  - Homepage (`HomePageClient.tsx`) : Hero `#06060e`, About `#081828`, Projects `#1c1008`, Contact `#081c10`
  - About page (`about/page.tsx`) : Intro `#050e20`, Stack `#051525`, Education `#0e200e`, Interests `#200a0a`
  - Contact page (`contact/page.tsx`) : `#050e20`
  - Projects listing (`projects/page.tsx`) : `#0c0c1e`
  - Project detail (`projects/[category]/[id]/page.tsx`) : `#080810` (ajout d'un fond explicite, auparavant hérité du body)
  - Globaux (`globals.css`, `tailwind.config.ts`) : `--color-primary` et `primary.DEFAULT` passent de `#030308` à `#06060e`, `--color-primary-light` et `primary.light` de `#080812` à `#0a0a18`, `--bg-color` de `#030308` à `#06060e`

---

## [4.9.12] - 2026-04-07

### Corrigé (build)

- **tsconfig.json** — Exclusion de `tailwind.config.improved.ts` de la compilation TypeScript. Ce fichier de design importait un module `./design-system/tokens` inexistant, cassant le build via `**/*.ts`.

### Modifié

- **Easter egg — retrait des déclencheurs** — Suppression des 3 composants `<HiddenIcon>` dans `AboutSection.tsx`, `ContactSection.tsx` et `projects/page.tsx`. L'infrastructure Easter Egg (providers, contexte, overlays) est conservée intacte pour ne pas perturber l'arbre de providers et le système de transitions.
- **ElevationPath — gradient SVG** — Suppression du violet (`#a855f7`) dans le `linearGradient` de `ElevationPath.tsx`. La teinte du milieu passe de `#a855f7` à `#00c8ff` (cyan-bleu). Le gradient résultant cyan → cyan-bleu → emerald est cohérent avec le schéma "Contrast Play" (Schéma 3) retenu pour les centres d'intérêt de la page About.

### Corrigé

- **Espacement ContactSection** — `min-h-[90vh]` remplacé par `min-h-screen` dans `ContactSection.tsx`. Élimine le gap vertical incohérent entre les sections Projects et Contact sur la homepage.

---

## [4.9.11] - 2026-04-03

### Modifié

**AboutSection — typographie h2**
- `messages/fr.json` : `about.title` → `"De physicien à ... développeur"`
- `messages/en.json` : `about.title` → `"From physicist to ... developer"`
- `AboutSection.tsx` : mots-clés "physicien"/"développeur" (FR) et "physicist"/"developer" (EN) rendus en Fraunces italic (`fraunces-display-italic text-accent-cyan`) ; mots connecteurs conservés en Bebas Neue (`font-display tracking-wide`) ; détection par normalisation NFD pour gérer les accents
- `AboutSection.tsx` : `leading-[0.9]` → `leading-[1.05]` sur le `h2` pour dégager le jambage inférieur du 'y' de Fraunces italic en fin de ligne 1 de l'ascendant 'l' en début de ligne 2
- `AboutSection.tsx` : animation de comptage GSAP conservée (changement de plan vs rapport initial)

**Typographie — ajout Fraunces**
- `src/app/[locale]/layout.tsx` : chargement de `Fraunces` via `next/font/google` (`axes: ['opsz']`, `style: ['italic']`, variable CSS `--font-fraunces`)
- `tailwind.config.ts` : ajout de `fraunces: ['var(--font-fraunces)', 'serif']` dans `fontFamily`
- `src/styles/globals.css` : ajout de la classe `.fraunces-display-italic` (`font-family`, `font-style: italic`, `font-weight: 400`, `font-variation-settings: 'opsz' 144`)

### Ajouté

**Design assets**
- `rapports markdown/Etude_typographie_sections.md` : étude complète des polices du site, analyse du problème Unbounded 900, 5 directions exploratoires, matrice de recommandation
- `design-directions/typography/section-typography-mockup.html` : mockup HTML dark theme — 4 candidats (Unbounded 200, Unbounded 400, Fraunces italic, Caveat Bold) + état de référence, version FR et EN pour chaque option

---

## [4.9.10] - 2026-04-03

### Modifié

**HeroSection**
- `HeroSection.tsx` : greeting `h1` — Unbounded weight 900 (`font-black`), uppercase, `letter-spacing: -0.03em`, `font-size: clamp(1.5rem, 9vw, 8rem)`, `line-height: 0.92` — cohérent avec le mockup Hero-C
- `HeroSection.tsx` : layout left-aligned — `max-w-7xl mx-auto` retiré, padding `px-6 md:px-12 lg:px-20`
- `HeroSection.tsx` : gradient WaveBackground `from-primary/50` → `from-primary/25`
- `HeroSection.tsx` : description `text-white/50` → `text-white/60`, suppression `text-justify`
- `HeroSection.tsx` : suppression de `{t('titleAlt')}` dans le subtitle
- `HeroSection.tsx` : CTA principal `href="/about"` → `href="/projects"`
- `HeroSection.tsx` : boutons CTA responsive (`px-6 py-3` mobile, `px-8 py-4` md+, `text-xs` mobile)
- `HeroSection.tsx` : CTAs empilés et centrés sur mobile (`flex-col items-center`), côte à côte sur desktop (`md:flex-row`)
- `HeroSection.tsx` : badge "Disponible" — bordure `border-green-500/20` → `border-green-400/40` (plus visible)
- `HeroSection.tsx` : greeting FR mobile (`< md`) — affiche `greetingMobile` ("Samuel") au lieu de "Samuel Lecomte" pour éviter le débordement ; génération de chars factorisée via `makeChars()`

### Ajouté

**HeroSection**
- `HeroSection.tsx` : indicateur "Disponible / Open to work" intégré dans le flux du contenu, juste au-dessus du greeting (badge avec point vert `animate-pulse-slow` + bordure verte)
- `HeroSection.tsx` : CTA secondaire "Télécharger mon CV" / "Download my CV" → `/Resume.pdf`
- `messages/fr.json` + `messages/en.json` : clés `hero.ctaSecondary`, `hero.available`, `hero.greetingMobile`

### Supprimé

**HeroSection**
- `HeroSection.tsx` : texte décoratif "Portfolio 2026"
- `HeroSection.tsx` : `overflow-hidden whitespace-nowrap` retirés puis `whitespace-nowrap` restauré avec sizing adapté

---

## [4.9.9] - 2026-04-03

### Modifié

**Typographie**
- `layout.tsx` : remplacement de `Inter` par `Syne` comme police de corps (`--font-syne`)
- `layout.tsx` : ajout de `Unbounded` comme police display accent (`--font-unbounded`)
- `layout.tsx` : ajout de `Space_Mono` (weights 400/700) comme police monospace (`--font-mono`)
- `layout.tsx` : `<html>` className étendu avec les variables `--font-unbounded` et `--font-mono`
- `tailwind.config.ts` : `font-body` pointe désormais sur `var(--font-syne)` (était `var(--font-inter)`)
- `tailwind.config.ts` : ajout de `font-display-accent` (`var(--font-unbounded)`) pour usage dans HeroSection
- `tailwind.config.ts` : ajout de `font-mono` (`var(--font-mono)`) — remplace le stack Tailwind par défaut (qui incluait `Courier New`)

---

## [4.9.8] - 2026-04-03

### Modifié
- Ajustement de plusieurs textes i18n
- `HomePageClient.tsx` : suppression de `BlogSection` (import + rendu JSX), suppression entrée `blog` dans `sectionColors`, couleur de fond ContactSection `#05050f` > `#050f08`
- `Landing.tsx` : suppression du bouton "Entrer" et du gestionnaire `handleEnterClick`, suppression du `state showContent` et du `<motion.p>` subtitle, ajout transition automatique — `useEffect` déclenche `onEnter()` après 1,5 s d'exposition

### Supprimé
- Rendu de `BlogSection` sur la homepage (composant conservé dans `src/components/sections/`)

---

## [4.9.7] - 2026-03-04

### Ajouté
- `src/lib/constants.ts` — `BASE_URL` et `buildAlternates()` centralisés, importés par les 5 layouts et le sitemap

### Modifié
- Langue par défaut changée de `en` à `fr` (`src/i18n/routing.ts`, `public/_redirects`)
- `src/app/page.tsx` : `redirect('/en')` > `redirect('/${routing.defaultLocale}')` (dynamique)
- `src/app/not-found.tsx` : `href="/en"` et `lang="en"` > dynamiques via `routing.defaultLocale`
- 5 layouts (`[locale]/layout.tsx`, `about`, `contact`, `projects`, `projects/[category]/[id]`) : alternates hreflang hardcodés > `buildAlternates()` partagé
- `src/app/sitemap.ts` : `BASE_URL` et `buildAlternates` importés depuis `constants.ts` (suppression doublons)
- `ProjectsSection.tsx` : tri par date utilise la locale courante au lieu de `'en'` hardcodé

### Supprimé
- 6 déclarations locales de `const BASE_URL` (remplacées par import unique)
- `(locale || 'en') as Locale` redondant dans le layout projet détail

---

## [4.9.6] - 2026-03-04

### Ajouté
- Namespace `metadata` dans `messages/en.json` et `messages/fr.json` (~20 clés SEO)
- `generateMetadata()` dynamique dans `[locale]/layout.tsx` avec titres, descriptions et OG traduits
- `buildJsonLd()` locale-aware : `inLanguage`, `jobTitle`, `description` dynamiques
- Alternates hreflang (`en`, `fr`, `x-default`) sur toutes les pages (layout racine + 3 sous-pages + projet détail)
- `og:locale` dynamique (`en_US` / `fr_FR`) sur toutes les pages
- Sitemap multilingue : URLs préfixées par locale avec alternates hreflang pour chaque entrée
- Section `Internationalization (i18n)` dans `CLAUDE.md`

### Modifié
- `[locale]/layout.tsx` : `export const metadata` > `generateMetadata()` async + JSON-LD dynamique
- `[locale]/about/layout.tsx` : metadata statique > `generateMetadata()` + hreflang
- `[locale]/contact/layout.tsx` : metadata statique > `generateMetadata()` + hreflang
- `[locale]/projects/layout.tsx` : metadata statique > `generateMetadata()` + hreflang
- `[locale]/projects/[category]/[id]/layout.tsx` : ajout `alternates` et `og:locale`
- `sitemap.ts` : réécriture complète (locale × pages + alternates)
- `CLAUDE.md` : mise à jour références data layer et content editing

---

## [4.9.5] - 2026-03-04

### Ajouté
- Type `BilingualText` et helper `getLocalizedField()` dans `projects.ts`
- Traduction française complète des 8 projets visibles (titre, description, sous-titre, description détaillée, période, lieu, alt image)
- Traduction française de `messages/fr.json` (~190 clés UI)

### Modifié
- Interface `ProjectData` : champs textuels acceptent `BilingualText | string`
- Interface `CategoryData` : suppression de `title` et `description` (gérés par `messages/*.json`)
- `ProjectsSection.tsx` : ajout `useLocale()` + `getLocalizedField()` pour titres et images
- `projects/page.tsx` : localisation des titres, descriptions, périodes et labels de catégories
- `projects/[category]/[id]/page.tsx` : localisation de tous les champs textuels du détail projet
- `projects/[category]/[id]/layout.tsx` : metadata SEO localisées via `getLocalizedField()`

---

## [4.9.4] - 2026-03-03

### Ajouté
- Composant `LanguageSwitcher` pour basculer entre FR et EN
- Sélecteur de langue dans la barre de navigation (visible en permanence)
- Sélecteur de langue dans le menu hamburger
- Clé `menu.switchLang` dans `messages/en.json` et `messages/fr.json`

---

## [4.9.3] - 2026-03-03

### Modifié
- Migration de 17 composants de `content.json` vers `useTranslations` (next-intl)
- Constantes module-level (`stats`, `navLinks`, `externalLinks`, `education`, `interests`) déplacées dans les composants
- `loading.tsx` et `not-found.tsx` convertis en Client Components (`'use client'`)

### Supprimé
- `src/lib/content.json` — remplacé par `messages/en.json` et `messages/fr.json`

---

## [4.9.2] - 2026-03-03

### Modifié
- pages déplacées ds `src/app/[locale]/`
- Root layout simplifié en pass-through, locale layout avec `<html lang={locale}>`
- `NextIntlClientProvider` intégré dans le locale layout
- `generateStaticParams` ajouté pour les locales `['en', 'fr']`
- `locales × projets` pour les routes dynamiques `[category]/[id]`
- Hooks `usePathname`, `useRouter`, `Link` migrés de `next/navigation` vers `@/i18n/navigation` dans 5 fichiers
- Redirection racine `/` > `/en` via `redirect()` Next.js
- Page 404 racine (hors `[locale]`) avec styles inline

---

## [4.9.1] - 2026-03-03

### Ajouté
- Installation et configuration de `next-intl` pour le support multilingue FR/EN (étape 02/07)
  - Infrastructure i18n : `src/i18n/routing.ts`, `src/i18n/request.ts`, `src/i18n/navigation.ts`
  - Fichiers de messages : `messages/en.json` et `messages/fr.json` (copie de `content.json`, placeholder)
  - Plugin `createNextIntlPlugin` intégré dans `next.config.ts`
  - Redirection racine `/` > `/en` via `public/_redirects` (Cloudflare Pages)

---

## [4.9.0] - 2026-03-03

### Modifié
- Centralisation des textes en dur en préparation du support multilingue FR/EN (étape 01/07)
  - `loading.tsx` : utilise désormais `content.common.loading` au lieu de "Loading" en dur
  - `contact/page.tsx` : "Send another message", "E-mail", "GitHub", "LinkedIn" centralisés dans `content.json`
  - `projects/page.tsx` : message d'état vide centralisé dans `content.json`
  - `ScrollIndicator.tsx` : utilise désormais `content.hero.scrollHint` au lieu de "Scroll" en dur
- Ajout de 5 clés dans `content.json` : `contact.page.form.sendAnother`, `contact.page.directContact.{emailLabel,githubLabel,linkedinLabel}`, `projects.emptyState`

---

## [4.8.3] - 2026-03-02

### Ajouté
- Pipeline CI/CD avec GitHub Actions (TypeScript, ESLint, audit sécurité, build)

---

## [4.8.2]

### Corrigé
- Mismatch de version `@next/swc` (15.5.7 vs 15.5.11)
- `twitter-image.tsx` affiche "Portfolio 2025" au lieu de 2026

### Modifié
- Portée du chargement CSS KaTeX : actuellement global, à restreindre à `MarkdownRenderer`

### Supprimé
- Import `HiddenIcon` inutilisé dans `HeroSection.tsx`
- Fonction `typeText` inutilisée dans `Terminal.tsx`

---

## [4.8.1] - 2026-02-05

### Ajouté
- Nouveau projet : analyse de données L3
- Bouton "Skip to content" pour l'accessibilité
- Guide de déploiement Cloudflare Pages
- Configuration `pages_build_output_dir` pour Cloudflare Pages

### Modifié
- Migration de l'hébergement : Vercel --> Cloudflare Pages
- Update vers Next.js 15.5.11 et Wrangler
- Conversion des images au format WebP
- Remplacement des balises `<img>` par le composant `<Image>` de Next.js
- MàJ du lien LinkedIn

### Corrigé
- Menu hamburger non visible sur mobile — [#3](https://github.com/Samuellct/portfolio-2026/issues/3)
- Import KaTeX retiré du CSS global — [#4](https://github.com/Samuellct/portfolio-2026/issues/4)
- `useMemo` cassé — [#5](https://github.com/Samuellct/portfolio-2026/issues/5)
- Suppression de code hérité, ajout de `aria-hidden="true"` — [#8](https://github.com/Samuellct/portfolio-2026/issues/8)
- Année incorrecte dans le pied de page
- Corrections typo
- bug fix configuration du déploiement Cloudflare
- Suppression d'un warning de licence

---

## [4.8.0] - 2026-01-30

### Ajouté
- Système de visibilité des projets via le champ `featured` (masquage des projets incomplets)

### Modifié
- MàJ complète du contenu des projets
- MàJ des liens GitHub des projets
- MàJ de la section "Interests"
- Couleurs et styles du composant `techStats` revus
- Calcul des barres de compétences "About" basé sur le nombre total de projets
- Couleurs de survol des tuiles projets

### Corrigé
- Corrections diverses du rendu LaTeX
- Corrections des commentaires internes de `techStats`
- Couleur de texte incorrecte sur le projet Proxmox

### Supprimé
- Fichier Markdown obsolète supprimé

---

## [4.7.3] - 2026-01-26

### Ajouté
- Documentation README initiale

---

## [4.7.2] - 2026-01-13

### Corrigé
- Correction de fichiers publics cassés (assets introuvables au chargement)

---

## [4.7.1] - 2026-01-12

### Ajouté
- Intégration du formulaire de contact via Formspree
- Métadonnées JSON-LD pour le référencement SEO

### Modifié
- Amélioration du rendu côté serveur (SSR)
- Optimisations d'affichage sur mobile
- MàJ des clés de `content.json`

### Corrigé
- Nettoyage ESLint

---

## [4.7.0] - 2026-01-09

Refonte complète du portfolio avec Next.js 15 et React 19.

### Ajouté
- Rework du portfolio sur Next.js 15 (App Router, React 19, TypeScript)
- Refonte du design de la page projet individuelle

### Corrigé
- Bug d'affichage de la landing page
- Correctifs de la section projets sur la page d'accueil
- Correction du contenu de `content.json`

---

*Les versions antérieures à 4.7.0 ne sont pas documentées.*
