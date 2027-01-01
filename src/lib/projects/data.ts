// Project content, server side only: client components receive what they
// need as props, so this data never ships in their bundle (V6-COD-08).
import type { ProjectData, ProjectSummary } from './helpers'

export * from './helpers'

const projectsData: Record<string, Record<string, ProjectData>> = {
  personal: {
    'home-server': {
      id: 'home-server',
      title: { en: 'Proxmox Home Server', fr: 'Serveur domestique Proxmox' },
      description: {
        en: 'Building a home server to learn virtualisation, NAS administration and self-hosting.',
        fr: 'Construction d\'un serveur domestique pour apprendre la virtualisation, l\'administration NAS et l\'auto-hébergement.',
      },
      subtitle: {
        en: 'Proxmox, TrueNAS and Jellyfin on an old PC',
        fr: 'Proxmox, TrueNAS et Jellyfin sur un ancien PC',
      },
      sections: {
        context: {
          en: `I started this project to learn the basics of server administration and virtualisation. Instead of buying a ready-made NAS (network-attached storage), I repurposed an old PC (AMD A8-7650K, 32GB DDR3 RAM, 400 GB SSD for system files) to build a "Proof of Concept" system. The goal is to test how different services work together before investing in more expensive hardware.`,
          fr: `J'ai lancé ce projet afin d'apprendre les bases de l'administration de serveurs et de la virtualisation. Au lieu d'acheter un NAS (serveur de stockage en réseau) prêt à l'emploi, j'ai réutilisé un ancien PC (AMD A8-7650K, 32 Go de RAM DDR3, SSD de 400 Go pour les fichiers système) afin de construire un système "Proof of Concept". L'objectif est de tester le fonctionnement conjoint de différents services avant d'investir dans du matériel plus coûteux.`,
        },
        whatIBuilt: {
          en: `I installed Proxmox VE as the main OS, then TrueNAS in a Proxmox VM (virtual machine). I connected a 500 GB drive to it, then a second 2 TB drive in a separate pool, mainly to get used to the TrueNAS / ZFS interface. Later, I plan to install between 15 and 20 TB of storage in a RAID-Z1 configuration (a ZFS layout that survives the loss of one disk).

TrueNAS runs Nextcloud for file sharing (like Google Drive) and Jellyfin for streaming films. The Jellyfin plugins I maintain for it are described on the [JellyUX](/en/projects/personal/jellyux) page.

Nginx Proxy Manager handles the reverse proxy: it connects Nextcloud and Jellyfin to subdomains of my personal domain, so I can reach them from anywhere. Jellyfin now has about ten user accounts, around five of them used regularly.

I am also rebuilding the home network, in two steps. The first, under way, is the garage: an open wooden frame, modelled in 3D before it is built, will hold the router and a new 2.5 Gbit/s switch with colour-coded cables, and the rooms will be split between 2.5 and 1 Gbit/s according to how they are used. The second will add mesh Wi-Fi, based on a signal survey taken in every room.`,
          fr: `J'ai installé Proxmox VE comme OS principal, puis TrueNAS dans une machine virtuelle Proxmox. J'y ai connecté un disque dur de 500 Go, puis un second de 2 To dans un pool séparé, surtout pour me familiariser avec l'interface TrueNAS / ZFS. Plus tard, je prévois d'installer entre 15 et 20 To de stockage en RAID-Z1 (une organisation ZFS qui survit à la perte d'un disque).

Sur TrueNAS tournent Nextcloud, pour le partage de fichiers (comme Google Drive), et Jellyfin, pour le streaming de films. Les plugins Jellyfin que je maintiens pour ce serveur sont présentés sur la fiche [JellyUX](/fr/projects/personal/jellyux).

Nginx Proxy Manager gère le reverse proxy : il relie Nextcloud et Jellyfin à des sous-domaines de mon domaine personnel, pour que je puisse y accéder depuis n'importe où. Jellyfin compte maintenant une dizaine de comptes utilisateur, dont environ cinq utilisés régulièrement.

Je refais aussi le réseau de la maison, en deux étapes. La première, en cours, concerne le garage : un bâti en bois ouvert, modélisé en 3D avant sa construction, accueillera la box et un nouveau switch 2,5 Gbit/s, avec des cordons repérés par couleur, en répartissant les pièces entre 2,5 et 1 Gbit/s selon leurs usages. La seconde ajoutera un Wi-Fi maillé, à partir d'un relevé du signal fait dans chaque pièce.`,
        },
      },
      limits: {
        en: `Running Proxmox as a base layer might be too heavy for my old PC once several users rely on the planned services: video streaming (Jellyfin), dedicated photo storage (Immich) and bulk storage (NAS access, Nextcloud). I'm currently considering switching to a bare-metal TrueNAS install and building a dedicated machine for virtualisation later on. I also planned to add an Arc A380 GPU, which would allow Jellyfin to transcode video files on the fly without crushing the CPU. With component prices rising sharply, these upgrades are on hold, so this test phase will last longer than planned.`,
        fr: `L'exécution de Proxmox en tant que couche de base risque d'être trop lourde pour mon ancien PC une fois que plusieurs utilisateurs s'appuieront sur les services prévus : streaming vidéo (Jellyfin), stockage dédié des photos (Immich) et stockage de masse (accès NAS, Nextcloud). J'envisage actuellement de passer à une installation TrueNAS *bare-metal* et de construire plus tard une machine dédiée à la virtualisation. J'avais aussi prévu d'ajouter un GPU Arc A380, qui permettrait à Jellyfin de transcoder des fichiers vidéo à la volée sans saturer le CPU. Avec la flambée des prix des composants, ces améliorations sont en attente, et cette phase de test va durer plus longtemps que prévu.`,
      },
      technologies: ['Proxmox', 'TrueNAS', 'Nextcloud', 'Jellyfin', 'Nginx Proxy Manager'],
      keywords: ['virtualization', 'storage', 'cloud', 'server', 'truenas', 'NAS'],
      category: 'personal',
      status: 'in-progress',
      period: { en: 'Since 2025', fr: 'Depuis 2025' },
      location: { en: 'Personal project', fr: 'Projet personnel' },
      image: '/images/Dashboard_Truenas.webp',
      imageAlt: {
        en: 'TrueNAS dashboard showing virtual machines and server interface',
        fr: 'Tableau de bord TrueNAS affichant les machines virtuelles et l\'interface serveur',
      },
      media: [
        {
          src: '/images/home_server_rack.webp',
          alt: { en: '3D model of the open wooden network frame for the garage, with the patch panel, the switch and the room cables', fr: 'Modèle 3D du bâti réseau en bois ouvert du garage, avec le panneau de brassage, le switch et les câbles des pièces' },
          caption: { en: 'The garage frame modelled in 3D before it is built: patch panel, switch and the cables coming from the rooms.', fr: 'Le bâti du garage modélisé en 3D avant sa construction : panneau de brassage, switch et arrivée des câbles des pièces.' },
          frame: 'figure',
          width: 2019,
          height: 1346,
        },
      ],
      dateCreated: '2025-07-15',
      periodStart: '2025-07',
    },
    'portfolio-website': {
      id: 'portfolio-website',
      title: { en: 'Portfolio Website', fr: 'Site portfolio' },
      description: {
        en: 'A personal website built with Next.js: a WebGL night sky, server-side rendering, and every page in French and English.',
        fr: 'Site personnel développé avec Next.js : ciel nocturne en WebGL, rendu côté serveur, et chaque page en français et en anglais.',
      },
      subtitle: {
        en: 'Presenting my profile and projects in physics and computer science',
        fr: 'Présenter mon profil et mes projets en physique et informatique',
      },
      sections: {
        context: {
          en: `I started this portfolio project in 2024 because I wanted a space to present my profile and projects in a less formal way than a CV allows. Building it myself also gave me an opportunity to learn web development progressively while having a concrete goal.`,
          fr: `J'ai commencé ce projet de portfolio en 2024, car je souhaitais disposer d'un espace pour présenter mon profil et mes projets de manière moins formelle qu'un CV. Le créer moi-même m'a également donné l'occasion d'apprendre progressivement le développement web tout en ayant un objectif concret.`,
        },
        approach: {
          en: `The first version used WordPress, but I quickly found the platform too limiting and heavy for what I needed. Between late 2024 and early 2025, I rebuilt everything with Eleventy (V2), which let me work directly with HTML and CSS in a structure I understood well. A few months later, I moved to React with Vite (V3) to learn component-based architecture and client-side rendering (CSR), even though I could already see the limits of pure CSR.

By October 2025, I decided to migrate to Next.js 15. The main motivation was to solve the performance gaps I noticed in V3, specifically through server-side rendering and built-in optimisations like image lazy loading.`,
          fr: `La première version utilisait WordPress, mais j'ai rapidement trouvé cette plateforme trop restrictive et trop lourde pour mes besoins. Entre fin 2024 et début 2025, j'ai tout reconstruit avec Eleventy (V2), qui m'a permis de travailler directement avec HTML et CSS dans une structure que je comprenais bien. Quelques mois plus tard, je suis passé à React avec Vite (V3) pour apprendre l'architecture basée sur les composants et le rendu côté client (CSR), même si je voyais déjà les limites du CSR pur.

À partir d'octobre 2025, j'ai décidé de migrer vers Next.js 15. Ma principale motivation était de résoudre les problèmes de performances que j'avais remarqués dans la V3, notamment grâce au rendu côté serveur et à des optimisations intégrées telles que le chargement différé des images.`,
        },
        whatIBuilt: {
          en: `The design borrows from risograph printing: two inks, fluorescent pink and federal blue, over a night plate in the hero and cream paper elsewhere. The hero sky is drawn in WebGL, in a single draw call and without a library; it replaces the Three.js particle effects of the previous version.

All site text lives in two JSON files, one per language, which gives every page in French and English. Project pages are the exception: they are written in Markdown and rendered with react-markdown and KaTeX, which displays the LaTeX equations.

The site runs on Cloudflare Workers through OpenNext. Every push to the main branch goes through a CI pipeline (type checking, lint, build), then semantic-release reads the commit messages to set the version number, write the changelog, tag the release and publish it.`,
          fr: `Le design emprunte à l'impression en risographie : deux encres, rose fluo et bleu fédéral, sur une plaque de nuit dans le hero et sur papier crème ailleurs. Le ciel du hero est dessiné en WebGL, en un seul appel de rendu et sans bibliothèque ; il remplace les effets de particules Three.js de la version précédente.

Tout le texte du site tient dans deux fichiers JSON, un par langue, ce qui donne chaque page en français et en anglais. Les pages de projet font exception : elles sont rédigées en Markdown et rendues avec react-markdown et KaTeX, qui affiche les équations LaTeX.

Le site tourne sur Cloudflare Workers via OpenNext. Chaque push sur la branche principale passe par une chaîne CI (vérification des types, lint, build), puis semantic-release lit les messages de commit pour fixer le numéro de version, écrire le changelog, créer le tag et publier la release.`,
        },
      },
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'WebGL', 'GSAP', 'Cloudflare Workers'],
      keywords: ['portfolio', 'frontend', 'typescript', 'nextjs', 'webgl'],
      category: 'personal',
      status: 'in-progress',
      period: { en: 'Since 2024', fr: 'Depuis 2024' },
      location: { en: 'Personal project', fr: 'Projet personnel' },
      image: '/images/portfolioWebsite.webp',
      imageAlt: { en: 'Front page of my website', fr: 'Page d\'accueil de mon site web' },
      media: [
        {
          src: '/images/portfolioWebsite.webp',
          alt: { en: 'Front page of my website', fr: 'Page d\'accueil de mon site web' },
          frame: 'photo',
        },
      ],
      gitHubUrl: "https://github.com/Samuellct/portfolio-2026",
      dateCreated: '2025-02-15',
      periodStart: '2024-09',
    },
    'alpine-route': {
      id: 'alpine-route',
      title: { en: 'AlpineRoute', fr: 'AlpineRoute' },
      description: {
        en: `Route planner for hiking and mountaineering in the Alps, on and off trail, using high-resolution Lidar data and a walking-time model`,
        fr: `Calcul d'itinéraires de randonnée et d'alpinisme dans les Alpes, sur sentier et hors sentier, à partir de données Lidar haute résolution et d'un modèle de temps de marche`,
      },
      subtitle: {
        en: 'Mountain routes on and off trail, computed from Lidar and OSM data',
        fr: 'Itinéraires de montagne sur sentier et hors sentier, calculés via des données Lidar et OSM',
      },
      sections: {
        context: {
          en: `AlpineRoute comes from my own mountaineering, which has taken me up several Alpine summits, including the Gran Paradiso and the Aiguille du Midi. Most route planning apps follow marked trails or ignore terrain complexity. I developed AlpineRoute to calculate complete routes that combine existing trails with off-trail sections, taking the actual terrain into account.`,
          fr: `AlpineRoute part de ma pratique de l'alpinisme, qui m'a déjà amené sur plusieurs sommets alpins, notamment le Grand Paradis et l'Aiguille du Midi. La plupart des applications de planification d'itinéraire suivent des sentiers balisés ou ignorent la complexité du terrain. J'ai développé AlpineRoute pour calculer des itinéraires complets, qui combinent les sentiers existants et des sections hors sentier en tenant compte du relief réel.`,
        },
        problem: {
          en: `After a break of several months, I resumed the project in December 2026 to correct the main weaknesses of the second version. Its cost function added up penalties that had no physical unit, which made it impossible to estimate a reliable duration or to compare the results with real outings. The app could also switch to less accurate elevation data when a service was unavailable, without telling the user.`,
          fr: `Après plusieurs mois de pause, j'ai repris le projet en décembre 2026 pour corriger les principales faiblesses de la deuxième version. Sa fonction de coût additionnait des pénalités sans unité physique, ce qui empêchait d'estimer une durée fiable et de comparer les résultats à des sorties réelles. L'application pouvait également basculer sur des données d'altitude moins précises lorsqu'un service était indisponible, sans en informer l'utilisateur.`,
        },
        approach: {
          en: `The cost function is now expressed as walking time. It is based on the walking speed model published by [Wood et al. (2023)](https://doi.org/10.1371/journal.pone.0295848), which takes into account the slope in the direction of travel, with adjustments for roughness, land cover, glaciers and trail difficulty. I calibrated the speeds with 26 timestamped GPS tracks, a few of them recorded on my own outings and most of them shared online by other hikers and mountaineers.

Elevation data comes from the IGN's Lidar HD programme, which describes the terrain at a resolution of 50 cm, trails and obstacles from OpenStreetMap, and glacier outlines and land cover in France from the IGN's BD TOPO database. For the French side of the Mont Blanc massif, these layers are prepared in advance and stored locally, which avoids querying external services during each calculation. Outside France, the app uses the Copernicus elevation model at 30 m resolution and displays a warning about the lower accuracy.`,
          fr: `La fonction de coût est désormais exprimée en temps de marche. Elle s'appuie sur le modèle de vitesse publié par [Wood et al. (2023)](https://doi.org/10.1371/journal.pone.0295848), qui prend en compte la pente dans le sens du déplacement, avec des ajustements pour la rugosité, l'occupation du sol, les glaciers et la difficulté des sentiers. J'ai calibré les vitesses à partir de 26 traces GPS horodatées, dont quelques-unes proviennent de mes propres sorties et la plupart de sorties partagées en ligne par d'autres pratiquants.

Les données d'altitude proviennent du programme Lidar HD de l'IGN, qui décrit le terrain à une résolution de 50 cm, les sentiers et les obstacles d'OpenStreetMap, et les contours des glaciers ainsi que l'occupation du sol en France de la BD TOPO de l'IGN. Pour le versant français du massif du Mont-Blanc, ces couches sont préparées à l'avance et stockées en local, ce qui évite d'interroger des services externes à chaque calcul. En dehors de la France, l'application utilise le modèle d'altitude Copernicus à 30 m de résolution et affiche un avertissement sur cette précision réduite.`,
        },
        whatIBuilt: {
          en: `Trail sections are calculated with Valhalla, an open-source routing engine based on OpenStreetMap data. For off-trail sections, I developed a pathfinding algorithm that works directly on the elevation grid and is compiled with numba, which reduced the search time on my test cases from 14 to 22 seconds to 2 seconds at most. When the start or the destination is away from any trail, this same algorithm calculates the walk between that point and the trail network.

The app offers two modes. In hiking mode, the route stays on trails as long as they do not double the duration of the trip, and off-trail slopes are limited to between 30° and 45° depending on the chosen difficulty. Mountaineering mode accepts slopes of up to 55°, with short passages of up to 75°, and leaves the trails more easily when an off-trail route is clearly faster. In both modes, users indicate whether they accept glaciers and climbing passages, and a route that exceeds these limits is never offered as the first choice.

For each route, the interface displays an estimated time range including breaks, the latest departure time to arrive before nightfall, the elevation profile and the steepest passages. It also shows how much sun each section will receive at the expected time of passage. The routes can then be exported in GPX format.`,
          fr: `Les sections sur sentier sont calculées avec Valhalla, un moteur de routage open source basé sur les données OpenStreetMap. Pour les sections hors sentier, j'ai développé un algorithme de recherche de chemin qui travaille directement sur la grille d'altitude et qui est compilé avec numba, ce qui a ramené la durée de recherche sur mes cas de test de 14 à 22 secondes auparavant à 2 secondes au maximum. Lorsque le départ ou l'arrivée se trouve à l'écart de tout sentier, ce même algorithme calcule le trajet à pied entre ce point et le réseau de sentiers.

L'application propose deux modes. En randonnée, l'itinéraire reste sur les sentiers tant qu'ils ne doublent pas la durée du trajet, et les pentes hors sentier sont limitées entre 30° et 45° selon la difficulté choisie. Le mode alpinisme accepte des pentes allant jusqu'à 55°, avec de courts passages jusqu'à 75°, et quitte plus facilement les sentiers lorsqu'un tracé hors sentier est nettement plus rapide. Dans les deux modes, l'utilisateur indique s'il accepte les glaciers et les passages d'escalade, et un itinéraire qui dépasse ces limites n'est jamais proposé en premier choix.

Pour chaque itinéraire, l'interface affiche une fourchette de durée incluant les pauses, l'heure de départ à ne pas dépasser pour arriver avant la nuit, le profil d'altitude et les passages les plus raides. Elle indique également l'ensoleillement de chaque section à l'heure de passage prévue. Les itinéraires peuvent ensuite être exportés au format GPX.`,
        },
      },
      results: [
        { label: { en: 'Time to calculate a route', fr: 'Temps de calcul d\'un itinéraire' }, value: '22', unit: 's', baseline: { value: '209 s', label: { en: 'before the rework', fr: 'avant la refonte' } }, note: { en: 'with 3 alternative routes', fr: 'avec 3 variantes proposées' } },
        { label: { en: 'Memory used by a calculation', fr: 'Mémoire utilisée par un calcul' }, value: '0.8', unit: 'GB', baseline: { value: '6.8 GB', label: { en: 'before the rework', fr: 'avant la refonte' } }, note: { en: 'on a grid of 12 million points', fr: 'sur une grille de 12 millions de points' } },
        { label: { en: 'Largest area per calculation', fr: 'Surface maximale par calcul' }, value: '900', unit: 'km²', note: { en: '30 km by 30 km, using at most 1.4 GB of memory', fr: '30 km sur 30 km, avec au plus 1.4 GB de mémoire' } },
      ],
      limits: {
        en: `In mountaineering, a steep snow slope is usually climbed in zigzags to spread the effort. The current model still reproduces this technique poorly off trail and goes almost straight up as soon as the slope exceeds about 33°. Generating realistic zigzags is planned for a future version, but it means reworking part of the pathfinding algorithm and limiting the effect on calculation time.

Snow cover is not taken into account yet either, although it changes the conditions of a route considerably from one season to the next. A future version should show the snow observed on each section of the route.`,
        fr: `En alpinisme, une pente raide et enneigée se monte généralement en lacets pour répartir l'effort. Le modèle actuel reproduit encore mal cette technique hors sentier et monte presque tout droit dès que la pente dépasse environ 33°. La création de lacets réalistes est prévue dans une future version, mais elle demande de revoir une partie de l'algorithme de recherche de chemin tout en limitant l'effet sur le temps de calcul.

L'enneigement n'est pas non plus pris en compte pour le moment, alors qu'il change fortement les conditions d'un itinéraire d'une saison à l'autre. Une prochaine version devrait afficher la neige observée sur chaque section du parcours.`,
      },
      technologies: ['Python', 'FastAPI', 'numba', 'NumPy', 'SciPy', 'Rasterio', 'GDAL', 'GeoPandas', 'NetworkX', 'Valhalla', 'SQLite', 'React', 'TypeScript', 'MapLibre GL JS', 'Terra Draw', 'Recharts', 'Docker'],
      keywords: ['mountaineering', 'hiking', 'route planning', 'lidar', 'pathfinding', 'geospatial', 'alps', 'dem', 'fastapi'],
      category: 'personal',
      status: 'in-progress',
      period: { en: 'Since 2025', fr: 'Depuis 2025' },
      location: { en: 'Personal project', fr: 'Projet personnel' },
      image: '/images/alpineRoute_requin.webp',
      imageAlt: {
        en: 'AlpineRoute showing a computed mountain route on a topographic map',
        fr: 'AlpineRoute affichant un itinéraire de montagne calculé sur une carte topographique',
      },
      media: [
        {
          src: '/images/alpineRoute_requin.webp',
          alt: { en: 'AlpineRoute showing a computed mountain route on a topographic map', fr: 'AlpineRoute affichant un itinéraire de montagne calculé sur une carte topographique' },
          caption: { en: 'A route computed by AlpineRoute, from Montenvers to the Requin hut in mountaineering mode, on the Plan IGN base map.', fr: 'Un itinéraire calculé par AlpineRoute, du Montenvers au refuge du Requin en mode alpinisme, sur le fond de carte Plan IGN.' },
          frame: 'interface',
        },
      ],
      gitHubUrl: 'https://github.com/Samuellct/AlpineRoute',
      dateCreated: '2025-12-09',
      periodStart: '2025-12',
    },
    'hep-gui': {
      id: 'hep-gui',
      title: { en: 'HEP-GUI', fr: 'HEP-GUI' },
      description: {
        en: 'Desktop GUI for managing Monte Carlo event generation pipelines in particle physics with MadGraph5, Pythia8 and Rivet.',
        fr: 'Interface graphique desktop pour gérer les pipelines de génération d\'événements Monte Carlo en physique des particules avec MadGraph5, Pythia8 et Rivet.',
      },
      subtitle: {
        en: 'Graphical Interface for Monte Carlo Event Generation',
        fr: 'Interface graphique pour la génération d\'événements Monte Carlo',
      },
      detailedDescription: {
        en: `During my Master's internship at the Clermont Physics Laboratory (LPC), I regularly ran Monte Carlo event generation pipelines from the command line, chaining MadGraph5, Pythia8 and Rivet with manual configuration files at each step. I built HEP-GUI to replace that workflow with a desktop interface, so the same simulation run can be configured, launched and monitored without manual terminal interaction.

The app runs on Windows and drives all HEP (high-energy physics) tools inside a Docker container, with the local data directory mounted as a shared volume. The three-stage pipeline follows the standard HEP workflow: MadGraph5 generates parton-level events from UFO (Universal FeynRules Output, the standard format for model files) physics models, Pythia8 applies parton showering and hadronization, and Rivet produces YODA (Rivet's histogram format) histogram files for analysis. The current version is built around the MC_JETS (a generic Rivet analysis of jet observables) routine and the custom Rivet analyses used during my internship, which serve as the reference workflow.

To keep the interface responsive during long computations (event generation runs can take hours), execution is handled by QThread workers that stream container logs line by line via Qt signals. PyQtGraph renders the output histograms directly in the interface.

HEP-GUI was a proof of concept scoped to that one workflow, and I'm not planning to develop it further.`,
        fr: `Lors de mon stage de M2 au Laboratoire de Physique de Clermont (LPC), je lançais régulièrement des pipelines de génération d'événements Monte Carlo depuis la ligne de commande, en enchaînant MadGraph5, Pythia8 et Rivet avec des fichiers de configuration manuels à chaque étape. J'ai développé HEP-GUI pour remplacer ce flux de travail par une interface desktop permettant de configurer, lancer et surveiller ces simulations sans interaction manuelle avec le terminal.

L'application fonctionne sous Windows et pilote tous les outils HEP (physique des hautes énergies) dans un container Docker, avec le répertoire de données local monté comme volume partagé. Le pipeline en trois étapes suit le workflow HEP standard : MadGraph5 génère des événements au niveau des partons à partir de modèles de physique UFO (Universal FeynRules Output, le format standard des fichiers de modèle), Pythia8 simule les cascades partoniques et l'hadronisation, et Rivet produit des fichiers d'histogrammes YODA (le format d'histogrammes de Rivet) pour l'analyse. La version actuelle est construite autour de la routine MC_JETS (une analyse Rivet générique des observables de jets) et des analyses Rivet personnalisées utilisées pendant mon stage, qui servent de workflow de référence.

Pour maintenir la réactivité de l'interface lors des calculs longs (la génération d'événements peut prendre plusieurs heures), l'exécution est gérée par des workers QThread qui transmettent les logs du container ligne par ligne via des signaux Qt. PyQtGraph affiche les histogrammes de sortie directement dans l'interface.

HEP-GUI était une preuve de concept limitée à ce workflow précis, et je ne prévois pas de le développer davantage.`,
      },
      technologies: ['Python', 'PySide6', 'PyQtGraph', 'Docker', 'MadGraph5', 'Pythia8', 'Rivet'],
      keywords: ['particle physics', 'monte carlo', 'madgraph', 'hep', 'gui', 'simulation', 'docker'],
      category: 'personal',
      status: 'completed',
      period: { en: 'February 2026', fr: 'Février 2026' },
      location: { en: 'Personal project', fr: 'Projet personnel' },
      image: '/images/hepGUI.webp',
      imageAlt: {
        en: 'HEP-GUI desktop interface showing Monte Carlo simulation controls and histogram visualisation',
        fr: 'Interface desktop HEP-GUI affichant les contrôles de simulation Monte Carlo et la visualisation des histogrammes',
      },
      media: [
        {
          src: '/images/hepGUI.webp',
          alt: { en: 'HEP-GUI desktop interface showing Monte Carlo simulation controls and histogram visualisation', fr: 'Interface desktop HEP-GUI affichant les contrôles de simulation Monte Carlo et la visualisation des histogrammes' },
          caption: { en: 'Output histograms drawn by PyQtGraph in the Plots tab of HEP-GUI.', fr: 'Histogrammes de sortie tracés par PyQtGraph dans l\'onglet Plots de HEP-GUI.' },
          frame: 'figure',
          width: 1202,
          height: 832,
        },
      ],
      gitHubUrl: 'https://github.com/Samuellct/HEP-GUI',
      dateCreated: '2026-02-22',
      periodStart: '2026-02',
    },
    'accred': {
      id: 'accred',
      title: { en: 'Accred', fr: 'Accred' },
      description: {
        en: 'Mobile-first PWA companion for film festival attendees: schedule screenings, take quick notes between sessions, and archive participations over time.',
        fr: 'PWA mobile-first pour les festivaliers de cinéma : planifier ses séances, prendre des notes rapides entre deux films et archiver ses participations.',
      },
      subtitle: {
        en: 'Personal Companion App for Film Festival Goers',
        fr: 'Application compagnon pour les festivals de cinéma',
      },
      sections: {
        context: {
          en: `Accred comes from the film festivals I attend. The name refers to festival accreditation: the project started when I applied for a cinephile accreditation for Cannes 2026 and wanted a dedicated tool to plan and follow my screenings.`,
          fr: `Accred vient des festivals de cinéma où je vais. Le nom fait référence aux accréditations de festival : le projet a démarré lorsque j'ai fait une demande d'accréditation cinéphile pour Cannes 2026 et que j'ai voulu un outil dédié pour préparer et suivre mes séances.`,
        },
        whatIBuilt: {
          en: `The app is a mobile-first PWA (progressive web app: a website you can install on a phone like an app) built with Next.js 15 and SQLite. Its programme view displays the full festival schedule in a grid, colour-coded by venue and conflict status; from there I build my lineup, and the app flags scheduling conflicts between chosen screenings. Between two sessions, the journal opens a new note quickly for a few thoughts; the full review waits for the end of the day.

Film metadata is fetched from the TMDb API (The Movie Database) and cached locally so the app works offline once data is loaded. Festival programmes can be imported from CSV or JSON files, and selections can be exported to Letterboxd CSV or iCalendar format. The app is self-hosted via Docker Compose behind Nginx Proxy Manager.`,
          fr: `L'application est une PWA (application web progressive : un site qui s'installe sur le téléphone comme une application) mobile-first développée avec Next.js 15 et SQLite. Sa vue programme affiche le planning complet du festival sous forme de grille, colorée par salle et par statut de conflit ; à partir de là, je compose ma sélection, et l'application signale les conflits d'horaire entre les séances choisies. Entre deux séances, le journal ouvre rapidement une nouvelle note pour y jeter quelques idées ; la critique complète attend la fin de la journée.

Les métadonnées des films sont récupérées depuis l'API TMDb (The Movie Database) et mises en cache localement pour que l'application fonctionne hors ligne une fois les données chargées. Les programmes peuvent être importés depuis des fichiers CSV ou JSON, et les sélections exportées au format CSV Letterboxd ou iCalendar. L'application est auto-hébergée via Docker Compose derrière Nginx Proxy Manager.`,
        },
      },
      limits: {
        en: `I used Accred at the Cannes 2026 festival, in a private deployment. It's not yet ready for a full public release.`,
        fr: `J'ai utilisé Accred au Festival de Cannes 2026, en déploiement privé. L'application n'est pas encore prête pour une mise en ligne publique.`,
      },
      technologies: ['Next.js', 'TypeScript', 'SQLite', 'Drizzle', 'NextAuth', 'Docker'],
      keywords: ['pwa', 'film festival', 'mobile', 'self-hosted', 'nextjs', 'scheduler'],
      category: 'personal',
      status: 'paused',
      period: { en: 'March - May 2026', fr: 'Mars - mai 2026' },
      location: { en: 'Personal project', fr: 'Projet personnel' },
      image: '/images/accred.webp',
      imageAlt: {
        en: 'Accred app interface showing a film festival programme grid with selected screenings',
        fr: 'Interface de l\'application Accred montrant une grille de programme de festival avec des séances sélectionnées',
      },
      media: [
        {
          src: '/images/accred.webp',
          alt: { en: 'Accred app interface showing a film festival programme grid with selected screenings', fr: 'Interface de l\'application Accred montrant une grille de programme de festival avec des séances sélectionnées' },
          caption: { en: 'A festival programme grid in Accred, with the selected screenings.', fr: 'La grille de programme d\'un festival dans Accred, avec les séances sélectionnées.' },
          frame: 'interface',
        },
      ],
      gitHubUrl: 'https://github.com/Samuellct/Accred',
      dateCreated: '2026-03-10',
      periodStart: '2026-03',
    },
    'time-predict': {
      id: 'time-predict',
      title: { en: 'TimePredict', fr: 'TimePredict' },
      description: {
        en: 'Trail running time prediction: route, weather, physiology and nutrition combined into one race report. Stopped in October 2026.',
        fr: 'Prédiction de temps en trail running : parcours, météo, physiologie et nutrition réunis dans un rapport de course. Arrêté en octobre 2026.',
      },
      subtitle: {
        en: 'Predicting a trail race time, and saying what the calculation does not know',
        fr: 'Prédire un temps de trail, et dire ce que le calcul ne sait pas',
      },
      sections: {
        context: {
          en: `TimePredict predicts a trail race time. From a race GPX, the start date and the runner's profile (weight, height, past races), it produces a report: pace per segment, checkpoints, expected weather, water and food needs, risks. Every figure in it is labelled by its origin (measurement, literature or qualitative estimate), and the time is given as a range rather than a single finish time.`,
          fr: `TimePredict prédit un temps de course en trail. À partir du GPX d'une course, de la date de départ et du profil du coureur (poids, taille, courses passées), il produit un rapport : allure par segment, points de passage, météo attendue, besoins en eau et en nourriture, risques. Chaque chiffre y est classé selon son origine (mesure, littérature ou estimation qualitative), et le temps est donné sous forme de fourchette plutôt que de chrono unique.`,
        },
        problem: {
          en: `The first version put together many small modules written separately. Once combined, they piled up invisible errors: a hard-coded pace-per-slope table that was off by 30 to 50%, and a weather module that failed silently (no thermal comfort calculation succeeded in six attempts). I started the project again from scratch, keeping only the calculations that held up, this time validated together on real data.`,
          fr: `La première version assemblait de nombreux petits modules écrits séparément. Une fois réunis, ils cumulaient des erreurs invisibles : une table allure-pente codée en dur, fausse de 30 à 50 %, et un module météo qui échouait en silence (aucun calcul de confort thermique réussi sur six tentatives). J'ai repris le projet à zéro en ne gardant que les calculs qui tenaient, cette fois validés ensemble sur des données réelles.`,
        },
        whatIBuilt: {
          en: `The pace-per-slope curve is fitted on 26,301 segments of 100 m taken from 275 real activities, with a confidence interval computed by bootstrap. The calculation engine is pure Python, exposed by a FastAPI API to a Next.js portal; the report comes out as a web page and as a PDF. The weather comes from Open-Meteo, at the expected passing time at each point, and the WBGT heat-stress index follows the reference formula of the Australian Bureau of Meteorology. The app went online in September 2026 on a VPS, with Docker Compose, Caddy and sign-up by email link. An analysis took about 0.1 s, and the load test held 10 simultaneous users without a failure.`,
          fr: `La courbe allure-pente est ajustée sur 26 301 segments de 100 m tirés de 275 activités réelles, avec un intervalle de confiance calculé par bootstrap. Le moteur de calcul est écrit en Python pur et exposé par une API FastAPI à un portail Next.js ; le rapport sort en page web et en PDF. La météo vient d'Open-Meteo, à l'heure de passage prévue en chaque point, et l'indice de stress thermique WBGT suit la formule de référence du Bureau of Meteorology australien. L'application a été mise en ligne en septembre 2026 sur un VPS, avec Docker Compose, Caddy et une inscription par lien e-mail. Une analyse prenait environ 0,1 s, et le test de charge tenait 10 utilisateurs simultanés sans échec.`,
        },
      },
      results: [
        { label: { en: 'GPS segments', fr: 'Segments GPS' }, value: '26 301', note: { en: 'of 100 m, from 275 real activities', fr: 'de 100 m, tirés de 275 activités réelles' } },
        { label: { en: 'Analysis of 10 races', fr: 'Analyse de 10 courses' }, value: '0.11', unit: 's', baseline: { value: '11.99 s', label: { en: 'previous version', fr: 'version précédente' } } },
        { label: { en: 'Simultaneous users', fr: 'Utilisateurs simultanés' }, value: '10', note: { en: 'load test on a 2 vCore, 4 GB VPS, 0 failures', fr: 'test de charge sur un VPS 2 vCores et 4 Go, 0 échec' } },
      ],
      limits: {
        en: `Development of TimePredict stopped in October 2026 and the app is no longer online. Some of the principles it used for fuelling and for checking elevation data were carried over to [Paceward](/en/projects/personal/paceward), which does not include trail time prediction.

The accuracy of the model could not be demonstrated before the project ended. On seven of my own races, each predicted only from the earlier ones, the mean error of the predicted time is 15%, and a simple Riegel formula does slightly better (13.9%). Eight races from a single runner were not enough to conclude, and data from other runners would have been needed. The announced range did cover all eight races, but it was too wide to set a pace.`,
        fr: `Le développement de TimePredict s'est arrêté en octobre 2026 et l'application n'est plus en ligne. Certains principes utilisés pour le ravitaillement et le contrôle du dénivelé ont été repris dans [Paceward](/fr/projects/personal/paceward), qui n'intègre pas la prédiction de temps en trail.

La précision du modèle n'a pas pu être démontrée avant l'arrêt du projet. Sur sept de mes propres courses, chacune prédite à partir des seules précédentes, l'erreur moyenne du temps prédit est de 15 %, et une simple formule de Riegel fait un peu mieux (13,9 %). Huit courses d'un seul coureur ne suffisaient pas à conclure, et il aurait fallu des données provenant d'autres coureurs. La fourchette annoncée couvrait bien les huit courses, mais elle était trop large pour guider une allure.`,
      },
      technologies: ['Python', 'uv', 'FastAPI', 'Next.js', 'SQLite', 'Rasterio', 'OSMnx', 'GeoPandas', 'pvlib', 'thermofeel', 'gpxpy', 'Docker'],
      keywords: ['trail running', 'weather', 'gpx', 'utci', 'python', 'forecast', 'thermal analysis'],
      category: 'personal',
      status: 'archived',
      period: '2025 - 2026',
      location: { en: 'Personal project', fr: 'Projet personnel' },
      image: '/images/timepredict.webp',
      imageAlt: {
        en: 'Chart of the measured cost-of-transport factor against slope, fitted on real GPS data with 95% confidence intervals, compared to the Minetti model and the old lookup table',
        fr: 'Graphique du facteur de coût mesuré en fonction de la pente, ajusté sur des données GPS réelles avec intervalles de confiance à 95 %, comparé au modèle de Minetti et à l\'ancienne table',
      },
      media: [
        {
          src: '/images/timepredict.webp',
          alt: { en: 'Chart of the measured cost-of-transport factor against slope, fitted on real GPS data with 95% confidence intervals, compared to the Minetti model and the old lookup table', fr: 'Graphique du facteur de coût mesuré en fonction de la pente, ajusté sur des données GPS réelles avec intervalles de confiance à 95 %, comparé au modèle de Minetti et à l\'ancienne table' },
          caption: { en: 'Measured cost factor against slope, fitted on 26,301 GPS segments (bars: 95% confidence intervals), compared with the Minetti model and the old V1 table.', fr: 'Facteur de coût mesuré selon la pente, ajusté sur 26 301 segments GPS (barres : intervalles de confiance à 95 %), comparé au modèle de Minetti et à l\'ancienne table V1.' },
          frame: 'figure',
          width: 1210,
          height: 770,
        },
      ],
      visible: true,
      dateCreated: '2025-11-27',
      periodStart: '2025-11',
    },
    'jellyux': {
      id: 'jellyux',
      title: { en: 'JellyUX', fr: 'JellyUX' },
      description: {
        en: 'A small family of open-source Jellyfin plugins I maintain: a home screen widget engine, a storage-triage voting tool, and an email notification service.',
        fr: 'Une petite famille de plugins Jellyfin open source que je maintiens : un moteur de widgets d\'accueil, un outil de vote pour trier le stockage, et un service de notifications par email.',
      },
      subtitle: {
        en: 'A Family of Jellyfin Plugins',
        fr: 'Une famille de plugins Jellyfin',
      },
      sections: {
        context: {
          en: `JellyUX is a small family of open-source plugins I maintain for Jellyfin, the self-hosted media server running on my home lab. Each plugin is self-contained, targets Jellyfin 10.11.x, injects its assets through the File Transformation plugin rather than patching Jellyfin itself, and can be removed without leaving anything behind.`,
          fr: `JellyUX est une petite famille de plugins open source que je maintiens pour Jellyfin, le serveur multimédia auto-hébergé qui tourne sur mon homelab. Chaque plugin est autonome, cible Jellyfin 10.11.x, injecte ses assets via le plugin File Transformation plutôt que de patcher Jellyfin lui-même, et se désinstalle sans rien laisser derrière lui.`,
        },
        whatIBuilt: {
          en: `### Homepage

The flagship plugin: it replaces Jellyfin's default home page with a fully configurable widget engine, 29 widgets across native, admin-curated, personalised and TMDb-connected categories (TMDb: The Movie Database, a public film database), with drag-and-drop layout from the admin dashboard. It stays out of the way on TV clients, where the native home screen still makes more sense. It has its own documentation site: see it on [GitHub](https://github.com/JellyUX/Homepage) or read the [docs](https://jellyux.github.io/Homepage/).

### Keep or Remove

A small, deliberately temporary plugin for when server storage runs low: users vote keep or remove on a title, the admin gets a plain aggregated table, and that's it. It never deletes, moves or modifies anything itself, and removing it leaves a single JSON file to clean up. On [GitHub](https://github.com/JellyUX/Keep_or_Remove).

### Easy Notif

An internal email notification service for Jellyfin: a new-media newsletter on a schedule the admin picks (weekly, monthly, every N days or daily), with cover art and links back to each title; a personal weekly recap for each user, with what they watched that week and their running total for the year; and one-off announcements written from the dashboard, in plain text or HTML. Each user picks which categories they receive and sets their own contact address, every email carries a one-click unsubscribe link, and the plugin only reads library and playback data. Mail goes out through Resend. On [GitHub](https://github.com/JellyUX/Easy_Notif).`,
          fr: `### Homepage

Le plugin phare : il remplace la page d'accueil par défaut de Jellyfin par un moteur de widgets entièrement configurable, 29 widgets répartis entre catégories natives, gérées par l'admin, personnalisées et connectées à TMDb (The Movie Database, une base publique de films), avec une disposition en glisser-déposer depuis le tableau de bord admin. Il reste discret sur les clients TV, où l'accueil natif garde plus de sens. Il a son propre site de documentation : disponible sur [GitHub](https://github.com/JellyUX/Homepage) ou dans la [documentation](https://jellyux.github.io/Homepage/).

### Keep or Remove

Un petit plugin volontairement temporaire pour les moments où le stockage du serveur se fait rare : les utilisateurs votent garder ou retirer sur un titre, l'admin obtient un tableau agrégé simple, et c'est tout. Il ne supprime, ne déplace ni ne modifie jamais rien lui-même, et le désinstaller ne laisse qu'un seul fichier JSON à nettoyer. Sur [GitHub](https://github.com/JellyUX/Keep_or_Remove).

### Easy Notif

Un service de notifications par email interne à Jellyfin : une newsletter des nouveautés au rythme choisi par l'admin (hebdomadaire, mensuelle, tous les N jours ou quotidienne), avec affiches et liens vers chaque titre ; un récapitulatif hebdomadaire personnel pour chaque utilisateur, avec ce qu'il a regardé dans la semaine et son total de l'année ; et des annonces ponctuelles rédigées depuis le tableau de bord, en texte brut ou en HTML. Chaque utilisateur choisit les catégories qu'il reçoit et sa propre adresse, chaque email porte un lien de désinscription en un clic, et le plugin ne fait que lire les données de bibliothèque et de lecture. L'envoi passe par Resend. Sur [GitHub](https://github.com/JellyUX/Easy_Notif).`,
        },
      },
      technologies: ['C#', '.NET', 'TypeScript', 'GitHub Actions', 'semantic-release'],
      keywords: ['jellyfin', 'plugin', 'homelab', 'self-hosted', 'csharp', 'dotnet'],
      category: 'personal',
      status: 'in-progress',
      period: { en: 'Since July 2026', fr: 'Depuis juillet 2026' },
      location: { en: 'Personal project', fr: 'Projet personnel' },
      image: '/images/jellyux.webp',
      imageAlt: {
        en: 'Screenshot of the JellyUX Homepage widget engine on a Jellyfin home page',
        fr: 'Capture d\'écran du moteur de widgets JellyUX Homepage sur une page d\'accueil Jellyfin',
      },
      media: [
        {
          src: '/images/jellyux.webp',
          alt: { en: 'Screenshot of the JellyUX Homepage widget engine on a Jellyfin home page', fr: 'Capture d\'écran du moteur de widgets JellyUX Homepage sur une page d\'accueil Jellyfin' },
          caption: { en: 'The JellyUX Homepage widget engine on the Jellyfin home page.', fr: 'Le moteur de widgets JellyUX Homepage sur la page d\'accueil de Jellyfin.' },
          frame: 'interface',
        },
      ],
      gitHubUrl: 'https://github.com/JellyUX',
      links: [{ type: 'docs', url: 'https://jellyux.github.io/Homepage/', label: { en: 'Homepage docs', fr: 'Documentation Homepage' } }],
      dateCreated: '2026-06-27',
      periodStart: '2026-07',
    },
    'delivr': {
      id: 'delivr',
      title: { en: 'Delivr', fr: 'Delivr' },
      description: {
        en: 'Android app that scans the morning delivery sheet, pulls the cottage numbers out by OCR, and guides me through the round cottage by cottage, built to speed up a temp job delivering breakfasts at a holiday camp.',
        fr: 'Application Android qui scanne la feuille de livraison du matin, en extrait les numéros de cottages par OCR, et guide la tournée cottage par cottage, développée pour accélérer un job d\'intérim de livraison de petits-déjeuners en centre de vacances.',
      },
      subtitle: {
        en: 'OCR-Guided Delivery Rounds',
        fr: 'Tournées de livraison guidées par OCR',
      },
      detailedDescription: {
        en: `I built Delivr for a temp job delivering breakfasts at a holiday camp: every morning a paper sheet lists which cottages get a delivery, and copying those cottage numbers by hand before each round was the tedious part. The app scans the sheet, runs offline OCR (optical character recognition) to pull the cottage numbers out of the right column, sorts them in ascending or descending order, as I choose, and lets me check the list before starting.

Once a round starts, the screen shows one thing: the current cottage number, in large type, with its position in the round underneath. Delivered or skipped, one tap moves to the next one, and everything saves continuously so closing the app by accident never loses the round in progress.

It runs entirely offline: no server, no cloud, no account. It is written in Kotlin with Jetpack Compose, Room for storage, and Google's ML Kit for document detection and text recognition, with a small CI pipeline that runs tests and lint and builds a signed release APK on every version bump.`,
        fr: `J'ai développé Delivr pour un job d'intérim de livraison de petits-déjeuners en centre de vacances : chaque matin, une feuille papier liste les cottages à livrer, et recopier ces numéros à la main avant chaque tournée était la partie fastidieuse. L'application scanne la feuille, extrait les numéros de cottages par OCR (reconnaissance optique de caractères) hors ligne dans la bonne colonne, les trie par ordre croissant ou décroissant, au choix, et permet de vérifier la liste avant de démarrer.

Une fois la tournée lancée, l'écran n'affiche qu'une chose : le numéro du cottage en cours, en grand, avec sa position dans la tournée en dessous. Livré ou passé, un tap suffit pour passer au suivant, et tout se sauvegarde en continu pour qu'une fermeture accidentelle de l'application ne fasse jamais perdre la tournée en cours.

L'application fonctionne entièrement hors ligne : aucun serveur, aucun cloud, aucun compte. L'application est écrite en Kotlin avec Jetpack Compose, Room pour le stockage, et le ML Kit de Google pour la détection de document et la reconnaissance de texte, avec une petite chaîne CI qui exécute les tests et le lint et construit une APK de release signée à chaque montée de version.`,
      },
      technologies: ['Kotlin', 'Jetpack Compose', 'Room', 'ML Kit', 'GitHub Actions'],
      keywords: ['android', 'kotlin', 'ocr', 'jetpack compose', 'offline-first'],
      category: 'personal',
      status: 'completed',
      period: { en: 'July - August 2026', fr: 'Juillet - août 2026' },
      location: { en: 'Personal project', fr: 'Projet personnel' },
      image: '/images/delivr.webp',
      imageAlt: {
        en: 'Home screen and delivery mode of the Delivr Android app, side by side',
        fr: 'Écran d\'accueil et mode livraison de l\'application Android Delivr, côte à côte',
      },
      media: [
        {
          src: '/images/delivr.webp',
          alt: { en: 'Home screen and delivery mode of the Delivr Android app, side by side', fr: 'Écran d\'accueil et mode livraison de l\'application Android Delivr, côte à côte' },
          caption: { en: 'Home screen and delivery mode of the Delivr Android app.', fr: 'Écran d\'accueil et mode livraison de l\'application Android Delivr.' },
          frame: 'interface',
        },
      ],
      gitHubUrl: 'https://github.com/Samuellct/Delivr',
      links: [{ type: 'release', url: 'https://github.com/Samuellct/Delivr/releases', label: { en: 'Releases (APK)', fr: 'Versions (APK)' } }],
      dateCreated: '2026-07-06',
      periodStart: '2026-07',
    },
    'paceward': {
      id: 'paceward',
      title: { en: 'Paceward', fr: 'Paceward' },
      description: {
        en: `Web and Android app that collects the data from a running watch, has it analysed by an AI and builds a training plan suited to the runner`,
        fr: `Application web et Android qui récupère les données d'une montre de sport, les fait analyser par une IA et construit un plan d'entraînement adapté au coureur`,
      },
      subtitle: {
        en: `Watch Data Analysis and Training Plans for Running`,
        fr: `Analyse des données de montre et plans d'entraînement pour la course à pied`,
      },
      sections: {
        context: {
          en: `I developed Paceward to make better use of the data recorded by my running watch, which covers training sessions as well as sleep, heart rate and recovery. The app gathers this data in a single interface and uses it to analyse my training, prepare my races and adapt the sessions to my current fitness.`,
          fr: `J'ai développé Paceward pour mieux exploiter les données enregistrées par ma montre de course à pied, qui portent aussi bien sur les séances que sur le sommeil, la fréquence cardiaque et la récupération. L'application rassemble ces données dans une seule interface et s'en sert pour analyser mon entraînement, préparer mes courses et adapter les séances à ma forme du moment.`,
        },
        approach: {
          en: `The project is built on an interface and a backend that process a continuous flow of data coming from the watch. The server retrieves new measurements every day and each time the app is opened, through the official COROS MCP server (Model Context Protocol, a standard that connects data sources to AI models) or through the Garmin API depending on the watch. It then stores them in an SQLite database and prepares them for display and analysis.

The analysis itself relies on Claude, Anthropic's AI model, which has been part of the project since its design. The server, which runs in a Docker container on my VPS, sends it a summary of the relevant data whenever a session has to be analysed, the advice of the day prepared, the week reviewed or a question answered. The figures quoted in its answers are inserted by the server from the recorded measurements, and each answer is checked before being displayed.`,
          fr: `Le projet repose sur une interface et un backend qui traitent un flux continu de données provenant de la montre. Le serveur récupère les nouvelles mesures chaque jour et à chaque ouverture de l'application, en passant par le serveur MCP officiel de COROS (Model Context Protocol, un standard qui relie des sources de données aux modèles d'IA) ou par l'API de Garmin selon la montre utilisée. Il les enregistre ensuite dans une base SQLite et les prépare pour l'affichage et l'analyse.

L'analyse s'appuie sur Claude, le modèle d'IA d'Anthropic, qui fait partie intégrante du projet depuis sa conception. Le serveur, installé dans un conteneur Docker sur mon VPS, lui transmet un résumé des données utiles lorsqu'il faut analyser une séance, préparer le conseil du jour, faire le bilan de la semaine ou répondre à une question. Les valeurs chiffrées citées dans ses réponses sont insérées par le serveur à partir des mesures enregistrées, et chaque réponse est contrôlée avant d'être affichée.`,
        },
        whatIBuilt: {
          en: `The web interface is developed with React and communicates with a TypeScript backend based on Hono. A native Android version, written in Kotlin with Jetpack Compose, uses the same server and displays the same information. Both give access to the morning report, the history of training sessions, long-term trends and the current training plan.

The plan is generated from the target race, the days available for training and the runner's history, by applying a set of training rules whose sources are documented in the project. It can be adjusted along the way in case of fatigue, pain or illness, and the upcoming sessions can be sent to the watch after a preview has been approved in the app. Some of the principles used for nutrition during a race and for checking elevation data come from [TimePredict](/en/projects/personal/time-predict), an earlier project that is now archived.`,
          fr: `L'interface web est développée avec React et communique avec un backend TypeScript basé sur Hono. Une version Android native, écrite en Kotlin avec Jetpack Compose, utilise le même serveur et affiche les mêmes informations. Les deux donnent accès au bilan du matin, à l'historique des séances, aux tendances sur le long terme et au plan d'entraînement en cours.

Le plan est généré à partir de la course visée, des jours disponibles pour s'entraîner et de l'historique du coureur, en appliquant un ensemble de règles d'entraînement dont les sources sont documentées dans le projet. Il peut être ajusté en cours de route en cas de fatigue, de douleur ou de maladie, et les prochaines séances peuvent être envoyées sur la montre après validation d'un aperçu dans l'application. Certains principes utilisés pour la nutrition pendant une course et le contrôle du dénivelé viennent de [TimePredict](/fr/projects/personal/time-predict), un projet antérieur aujourd'hui archivé.`,
        },
      },
      limits: {
        en: `To answer a question, the coach currently relies on a summary of the data prepared by the server, which limits its answers on older training sessions. The next step is to let it search the runner's full history by itself.

The plans are also better suited to long distances, from the half marathon upwards, because the first sessions I designed come from my own experience of these races. I plan to add sessions specific to the 5 km and the 10 km, with more work at race pace.`,
        fr: `Pour répondre à une question, le coach s'appuie aujourd'hui sur un résumé des données préparé par le serveur, ce qui limite ses réponses sur les séances plus anciennes. La prochaine étape est de lui permettre de chercher lui-même dans tout l'historique du coureur.

Les plans sont également plus adaptés aux longues distances, à partir du semi-marathon, car les premières séances que j'ai conçues viennent de mon expérience sur ces courses. Je prévois d'ajouter des séances propres au 5 km et au 10 km, avec davantage de travail à l'allure de course.`,
      },
      technologies: ['TypeScript', 'React', 'Vite', 'Hono', 'SQLite', 'Kotlin', 'Jetpack Compose', 'Claude API', 'Docker', 'GitHub Actions'],
      keywords: ['running', 'training plan', 'coros', 'garmin', 'ai coach', 'claude', 'mcp', 'pwa', 'android'],
      category: 'personal',
      status: 'in-progress',
      period: { en: 'Since November 2026', fr: 'Depuis novembre 2026' },
      location: { en: 'Personal project', fr: 'Projet personnel' },
      image: '/images/paceward.webp',
      imageAlt: {
        en: 'Three screens of the Paceward Android app: morning report, run details, and advice from the coach',
        fr: 'Trois écrans de l\'application Android Paceward : bilan du matin, détail d\'une course, et conseil du coach',
      },
      media: [
        {
          src: '/images/paceward.webp',
          alt: { en: 'Three screens of the Paceward Android app: morning report, run details, and advice from the coach', fr: 'Trois écrans de l\'application Android Paceward : bilan du matin, détail d\'une course, et conseil du coach' },
          caption: { en: 'Morning report, a session and the coach in Paceward, with made-up data.', fr: 'Bilan du matin, séance et coach dans Paceward, avec des données inventées.' },
          frame: 'interface',
        },
      ],
      links: [{ type: 'demo', url: 'https://paceward.samuel-lecomte.fr/', label: { en: 'Paceward website', fr: 'Site de Paceward' } }],
      dateCreated: '2026-11-11',
      periodStart: '2026-11',
    },
    'odalo': {
      id: 'odalo',
      title: { en: 'Odalo', fr: 'Odalo' },
      description: {
        en: `Android app for tracking a car's fill-ups, fuel consumption and expenses, with automatic recording of trips over Bluetooth`,
        fr: `Application Android pour suivre les pleins, la consommation et les dépenses d'une voiture, avec un enregistrement automatique des trajets par Bluetooth`,
      },
      subtitle: {
        en: `Fuel, Trip and Expense Tracking for a Car`,
        fr: `Suivi des pleins, des trajets et des dépenses d'une voiture`,
      },
      sections: {
        context: {
          en: `I developed Odalo to track the use and the real cost of my car. The app I had been using to log my fill-ups had many menus and settings that I did not need, and some of its features required payment. I therefore wanted a simpler tool, built around the three things I look at most, namely fuel, trips and all the expenses related to the car.`,
          fr: `J'ai développé Odalo pour suivre l'utilisation et le coût réel de ma voiture. L'application que j'utilisais pour noter mes pleins comportait beaucoup de menus et de réglages dont je n'avais pas besoin, et certaines de ses fonctions étaient payantes. J'ai donc voulu un outil plus simple, construit autour des trois informations que je consulte le plus, à savoir le carburant, les trajets et l'ensemble des dépenses liées à la voiture.`,
        },
        approach: {
          en: `The main idea was to reduce manual entry as much as possible. Trips are recorded without having to open the app, and each one can then be found in a list with its route on a map. For fill-ups, a photo of the receipt is enough to fill in most of the form, which only has to be checked before saving.

Expenses are grouped in one place, whether they concern insurance, maintenance, tolls or parking. They are added to the cost of fuel to give the real cost of the car, over a calendar year or an insurance year. Average consumption is calculated from one full tank to the next, so that partial fill-ups do not distort the result.`,
          fr: `L'idée principale était de réduire au maximum la saisie manuelle. Les trajets sont enregistrés sans avoir à ouvrir l'application, et chacun se retrouve ensuite dans une liste avec son itinéraire sur une carte. Pour les pleins, une photo du ticket suffit à remplir l'essentiel du formulaire, qu'il reste seulement à vérifier avant de l'enregistrer.

Les dépenses sont regroupées au même endroit, qu'il s'agisse de l'assurance, de l'entretien, des péages ou du stationnement. Elles s'ajoutent au carburant pour donner le coût réel de la voiture, sur une année civile ou sur une année d'assurance. La consommation moyenne est calculée d'un plein complet à l'autre, afin que les pleins partiels ne faussent pas le résultat.`,
        },
        whatIBuilt: {
          en: `The app is developed in Kotlin with Jetpack Compose for the interface and Room for local data storage. Trips are recorded automatically by a background service that starts when the phone connects to the car's Bluetooth and stops a short time after it disconnects, which keeps a brief connection loss from splitting a trip in two. The least accurate GPS points are filtered out, and the others are saved as they arrive so that the trip is kept if the app closes unexpectedly.

A fill-up can be entered by hand or pre-filled from a photo of the receipt, using on-device text recognition with Google's ML Kit. Trips are displayed on a map with MapLibre, which is the only feature that needs an internet connection. All the data can be saved in a ZIP archive or exported to CSV.`,
          fr: `L'application est développée en Kotlin avec Jetpack Compose pour l'interface et Room pour le stockage local des données. Les trajets sont enregistrés automatiquement par un service en arrière-plan, qui démarre lorsque le téléphone se connecte au Bluetooth de la voiture et s'arrête peu de temps après la déconnexion, ce qui évite qu'une brève perte de connexion ne coupe un trajet en deux. Les points GPS les moins précis sont filtrés, et les autres sont enregistrés au fur et à mesure pour conserver le trajet si l'application se ferme de manière inattendue.

Un plein peut être saisi à la main ou prérempli à partir d'une photo du ticket, grâce à la reconnaissance de texte du ML Kit de Google qui fonctionne directement sur le téléphone. Les trajets sont affichés sur une carte avec MapLibre, seule fonction qui nécessite une connexion internet. L'ensemble des données peut être sauvegardé dans une archive ZIP ou exporté au format CSV.`,
        },
      },
      limits: {
        en: `Consumption can only be calculated between two full tanks, so the app gives few results to drivers who often fill up partially. The next version will display an approximate consumption in this case, along with reminders for upcoming car deadlines.

Odalo is currently in internal testing on Google Play. Its public release depends on Google, which requires a test with at least 12 people over 14 days before reviewing the request.`,
        fr: `La consommation ne peut être calculée qu'entre deux pleins complets, ce qui donne peu de résultats lorsque l'on fait souvent des pleins partiels. La prochaine version affichera une consommation approchée dans ce cas, ainsi que des rappels pour les échéances de la voiture.

Odalo est actuellement en test interne sur Google Play. Sa publication dépend de Google, qui impose un test avec au moins 12 personnes pendant 14 jours avant d'examiner la demande.`,
      },
      technologies: ['Kotlin', 'Jetpack Compose', 'Room', 'ML Kit', 'MapLibre', 'GitHub Actions'],
      keywords: ['android', 'kotlin', 'jetpack compose', 'gps', 'bluetooth', 'ocr', 'offline-first', 'car'],
      category: 'personal',
      status: 'in-progress',
      period: { en: 'Since December 2026', fr: 'Depuis décembre 2026' },
      location: { en: 'Personal project', fr: 'Projet personnel' },
      image: '/images/odalo.webp',
      imageAlt: {
        en: 'Three screens of the Odalo Android app: average consumption and monthly costs, list of fill-ups, and a trip on a map',
        fr: 'Trois écrans de l\'application Android Odalo : consommation moyenne et coût par mois, liste des pleins, et un trajet sur une carte',
      },
      media: [
        {
          src: '/images/odalo.webp',
          alt: { en: 'Three screens of the Odalo Android app: average consumption and monthly costs, list of fill-ups, and a trip on a map', fr: 'Trois écrans de l\'application Android Odalo : consommation moyenne et coût par mois, liste des pleins, et un trajet sur une carte' },
          caption: { en: 'Dashboard, fill-ups and a recorded trip in Odalo, with made-up data.', fr: 'Accueil, pleins et trajet enregistré dans Odalo, avec des données inventées.' },
          frame: 'interface',
        },
      ],
      gitHubUrl: 'https://github.com/Samuellct/odalo',
      dateCreated: '2026-12-10',
      periodStart: '2026-12',
    },
  },
  academic: {
    'data-analysis': {
      id: 'data-analysis',
      title: {
        en: 'Introduction to Data Analysis in Physics',
        fr: 'Introduction à l\'analyse de données en physique',
      },
      description: {
        en: "Presentation of data filtering process applied to HL-LHC (High-Luminosity LHC) simulated data to estimate the presence of an \"X boson\".",
        fr: "Présentation du processus de filtrage de données appliqué aux données simulées du HL-LHC (LHC à haute luminosité) pour estimer la présence d'un \"boson X\".",
      },
      subtitle: {
        en: 'Searching for New Particles in Simulated LHC Data',
        fr: 'Recherche de nouvelles particules dans les données simulées du LHC',
      },
      sections: {
        context: {
          en: `During my third year of bachelor's degree, I worked in a pair on a particle physics analysis that simulated the search for a hypothetical X boson decaying into two photons. The simulated samples were provided by the teacher.`,
          fr: `Au cours de ma troisième année de licence, j'ai travaillé en binôme sur une analyse de physique des particules qui simulait la recherche d'un boson X hypothétique se désintégrant en deux photons. Les échantillons simulés étaient fournis par l'enseignant.`,
        },
        approach: {
          en: `While I was familiar with Python and libraries like Pandas or SciPy, applying them to physics analysis required a different approach. We needed to optimise selection cuts on variables like photon isolation (a variable that separates genuine photons from those produced in particle decays) and transverse momentum to separate the signal from Standard Model background noise. We kept a cut only if it raised the sensitivity, the signal divided by the square root of the background, even when it gave up part of the signal. After all the cuts, the background was divided by about 40 and the signal by 2, and the sensitivity went from 3.2 to about 10.

After establishing the selection criteria on simulated samples, we moved to statistical analysis. We fitted the invariant mass spectrum background with an exponential function to see if a local excess appeared, which would indicate a new particle. Our dataset of observed data showed no evidence of the X boson, with a significance of only $0.5~\\sigma$, consistent with statistical fluctuation.

Following the CLs method (a standard statistical method for setting exclusion limits), we determined that we could exclude signals of strength above $0.3736~\\mu$, corresponding to an effective cross-section ($\\sigma$) of approximately $2.017~\\text{pb}$ (picobarns, a unit of cross-section).`,
          fr: `Bien que je connaisse bien Python et des bibliothèques telles que Pandas ou SciPy, leur application à l'analyse en physique demandait une autre approche. Nous devions optimiser les critères de sélection sur des variables telles que la *photon isolation* (variable permettant de séparer les vrais photons de ceux étant des produits de désintégration) et *l'impulsion transverse* afin de séparer le signal du bruit de fond du modèle standard. Nous ne gardions une coupure que si elle augmentait la sensibilité, le signal divisé par la racine du bruit de fond, quitte à sacrifier une partie du signal. Au bout du compte, le bruit de fond était divisé par 40 environ et le signal par 2, et la sensibilité passait de 3,2 à environ 10.

Après avoir établi les critères de sélection sur des échantillons simulés, nous sommes passés à l'analyse statistique. Le fond du spectre de masse invariante a été ajusté par une fonction exponentielle afin de détecter un éventuel excès local, ce qui indiquerait une nouvelle particule. Notre ensemble de données observées n'a montré aucune preuve de l'existence du boson X, avec une signification de seulement $0{,}5~\\sigma$, ce qui correspond à une fluctuation statistique.

En suivant la méthode CLs (méthode statistique standard pour fixer des limites d'exclusion), nous avons déterminé que nous pouvions exclure les signaux d'une intensité supérieure à $0{,}3736~\\mu$, ce qui correspond à une section efficace ($\\sigma$) d'environ $2{,}017~\\text{pb}$ (picobarns, unité de section efficace).`,
        },
      },
      limits: {
        en: `The uncertainties are mostly statistical: systematic errors were described but not quantified. The background estimate from the fit also varied from one iteration to the next (about 3,580 ± 110 events on the simulated samples).`,
        fr: `Les incertitudes sont surtout statistiques : les erreurs systématiques ont été décrites, mais pas chiffrées. L'estimation du bruit de fond par l'ajustement variait aussi d'une itération à l'autre (environ 3 580 ± 110 événements sur les échantillons simulés).`,
      },
      results: [
        { label: { en: 'Background reduction', fr: 'Réduction du bruit de fond' }, value: '40×', note: { en: 'signal divided by 2', fr: 'signal divisé par 2' } },
        { label: { en: 'Observed significance', fr: 'Significance observée' }, value: '0.5', unit: 'σ', note: { en: 'no evidence of the X boson', fr: 'aucun signe du boson X' } },
        { label: { en: 'Cross-section upper limit', fr: 'Limite sur la section efficace' }, value: '2.017', unit: 'pb', note: { en: 'signal strength above 0.3736 excluded (CLs)', fr: 'intensité de signal au-delà de 0,3736 exclue (CLs)' } },
      ],
      technologies: ['Python', 'NumPy', 'Matplotlib', 'Pandas', 'SciPy'],
      keywords: ['physics', 'statistics', 'python', 'simulation'],
      category: 'academic',
      status: 'completed',
      period: { en: 'Bachelor (3rd year) - 2023', fr: 'L3 - 2023' },
      location: 'Université Clermont Auvergne',
      image: '/images/data_analysis_fit.webp',
      imageAlt: {
        en: 'Exponential fit of the diphoton invariant mass background in the sidebands, with statistical and systematic errors',
        fr: 'Ajustement exponentiel du bruit de fond de la masse invariante diphoton sur les bandes latérales, avec erreurs statistiques et systématiques',
      },
      media: [
        {
          src: '/images/data_analysis_fit.webp',
          alt: { en: 'Exponential fit of the diphoton invariant mass background in the sidebands, with statistical and systematic errors', fr: 'Ajustement exponentiel du bruit de fond de la masse invariante diphoton sur les bandes latérales, avec erreurs statistiques et systématiques' },
          caption: { en: 'Exponential fit of the diphoton invariant mass background in the sidebands, with statistical and systematic errors.', fr: 'Ajustement exponentiel du bruit de fond de la masse invariante diphoton dans les bandes latérales, avec erreurs statistiques et systématiques.' },
          frame: 'figure',
          width: 571,
          height: 432,
        },
      ],
      gitHubUrl: 'https://github.com/Samuellct/ATLAS-basic-particle-search-workflow',
      dateCreated: '2024-09-17',
      periodStart: '2023-11',
    },
    'ising-model': {
      id: 'ising-model',
      title: 'Ising Model',
      description: 'Study of the Ising model with a Python simulation of the two-dimensional case.',
      subtitle: 'Simulating Phase Transitions in Magnetic Systems',
      detailedDescription: 'This project explores the Ising model, a fundamental model in statistical mechanics for understanding phase transitions in magnetic systems. The simulation uses Monte Carlo methods to study the behavior of a 2D spin lattice.',
      technologies: ['Python', 'NumPy', 'Matplotlib', 'SciPy'],
      keywords: ['ising', 'monte carlo', 'phase transition'],
      category: 'academic',
      status: 'completed',
      period: { en: 'Master (1st year) - 2023', fr: 'M1 - 2023' },
      location: 'Université Clermont Auvergne',
      image: '/images/ising.webp',
      imageAlt: 'Animated visualization of Ising model spin lattice showing magnetic domain formation near critical temperature',
      imageCredit: 'Damian Owls',
      imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Ising_Criticality2.gif',
      gitHubUrl: 'https://github.com/Samuellct/2D-3D-python-Ising-model',
      visible: false,
      dateCreated: '2023-11-21',
    },
    'quantum-algorithms': {
      id: 'quantum-algorithms',
      title: {
        en: 'Quantum Algorithm Demo using Cirq',
        fr: 'Démonstration d\'un algorithme quantique avec Cirq',
      },
      description: {
        en: "Python simulation of Shor's algorithm using the Cirq library, limited to factoring small numbers, to show how it threatens RSA encryption.",
        fr: "Simulation Python de l'algorithme de Shor à l'aide de la bibliothèque Cirq, limitée à la factorisation de petits nombres, pour montrer la menace qu'il représente pour le chiffrement RSA.",
      },
      subtitle: {
        en: 'Principles of Quantum Computing and Application to Cryptographic Algorithms',
        fr: 'Principes de l\'informatique quantique et application aux algorithmes cryptographiques',
      },
      sections: {
        context: {
          en: `This project was carried out as part of my Quantum Mechanics course during my first year of Master's. Working alongside two classmates, we studied the principles of quantum computing and their implications for modern cryptography. Our goal was to understand how qubits, quantum gates, and quantum circuits work, and then apply this knowledge to the attack on RSA encryption (a widely used public-key encryption scheme): factoring a number with a simulation of Shor's algorithm. No quantum computer today is powerful enough to do it on real RSA keys.`,
          fr: `Ce projet a été réalisé dans le cadre du cours de mécanique quantique pendant ma première année de master. En collaboration avec deux camarades, nous avons étudié les principes de l'informatique quantique et leurs implications pour la cryptographie moderne. Notre objectif était de comprendre le fonctionnement des qubits, des portes quantiques et des circuits quantiques, puis d'appliquer ces connaissances à l'attaque du chiffrement RSA (un chiffrement à clé publique très répandu) : factoriser un nombre avec une simulation de l'algorithme de Shor. Aucun ordinateur quantique actuel n'est assez puissant pour le faire sur de vraies clés RSA.`,
        },
        approach: {
          en: `We started with the theory. We studied superposition, entanglement, and the Bloch sphere representation, then moved on to quantum gates like Hadamard, Pauli-X, and CNOT (controlled-NOT), as well as the Quantum Fourier Transform. Once we felt comfortable with the basics, we implemented RSA encryption in Python using both a simple version with SymPy and a standard implementation with the cryptography library. We wanted to see firsthand how asymmetric encryption works before attempting to crack it.`,
          fr: `Nous avons commencé par la théorie. Nous avons étudié la superposition, l'intrication et la représentation de la sphère de Bloch, puis nous sommes passés aux portes quantiques telles que Hadamard, Pauli-X et CNOT (NON contrôlé), ainsi qu'à la transformée de Fourier quantique. Une fois que nous nous sommes familiarisés avec les bases, nous avons implémenté le chiffrement RSA en Python en utilisant à la fois une version simple avec SymPy et une implémentation standard avec la bibliothèque *cryptography*. L'objectif était de voir concrètement le fonctionnement du chiffrement asymétrique avant de tenter de le casser.`,
        },
        whatIBuilt: {
          en: `Shor's algorithm for integer factorisation was the hardest part to implement. We started with IBM's Qiskit library, but several attempts failed. Switching to Google's Cirq library, we wrote code that factors a number both with a classical algorithm and with a simulation of Shor's algorithm.

We also learned why researchers are developing new encryption methods that could resist quantum attacks. These "post-quantum" algorithms rely on mathematical problems that even quantum computers would struggle with, like finding short vectors in high-dimensional lattices (the shortest vector problem, SVP).`,
          fr: `L'algorithme de Shor pour la factorisation des nombres entiers a été le plus difficile à mettre en œuvre. Nous avons commencé avec la bibliothèque Qiskit d'IBM, mais plusieurs tentatives n'ont pas abouti. En passant à la bibliothèque Cirq de Google, nous avons pu écrire un code qui factorise un nombre à la fois par un algorithme classique et par une simulation de l'algorithme de Shor.

Nous avons aussi compris pourquoi les chercheurs développent de nouvelles méthodes de chiffrement capables de résister aux attaques quantiques. Ces algorithmes *post-quantiques* s'appuient sur des problèmes mathématiques que même les ordinateurs quantiques auraient du mal à résoudre, comme la recherche de vecteurs courts dans des réseaux de grande dimension (problème du plus court vecteur, SVP).`,
        },
      },
      limits: {
        en: `The algorithm worked well for small numbers, but we quickly hit memory limitations for numbers larger than five digits. This makes sense because simulating n qubits requires storing $2^{n}$ complex numbers in memory, so the requirements explode exponentially.`,
        fr: `L'algorithme a bien fonctionné pour les petits nombres, mais nous avons rapidement atteint les limites de mémoire pour les nombres supérieurs à cinq chiffres. C'est logique, car la simulation de n qubits nécessite de stocker $2^{n}$ nombres complexes en mémoire, ce qui fait exploser les besoins de manière exponentielle.`,
      },
      technologies: ['Python', 'Cirq', 'SymPy', 'cryptography'],
      keywords: ['quantum computing', 'Shor algorithm', 'RSA', 'cryptography'],
      category: 'academic',
      status: 'completed',
      period: { en: 'Master (1st year) - 2023', fr: 'M1 - 2023' },
      location: 'Université Clermont Auvergne',
      image: '/images/quantum_cpu.webp',
      imageAlt: {
        en: 'Close-up of a quantum processor chip with superconducting qubits',
        fr: 'Gros plan d\'une puce de processeur quantique avec qubits supraconducteurs',
      },
      media: [
        {
          src: '/images/quantum_cpu.webp',
          alt: { en: 'Close-up of a quantum processor chip with superconducting qubits', fr: 'Gros plan d\'une puce de processeur quantique avec qubits supraconducteurs' },
          credit: { name: 'Google' },
          frame: 'photo',
        },
      ],
      imageCredit: 'Google',
      gitHubUrl: 'https://github.com/Samuellct/Cirq-Quantum-Cryptography-Demo',
      dateCreated: '2023-11-29',
      periodStart: '2023-11',
    },
    'weather-station': {
      id: 'weather-station',
      title: 'Arduino Weather Station',
      description: 'Design and implementation of a weather station using Arduino with sensor data visualization.',
      subtitle: 'Building a DIY Environmental Monitoring System',
      detailedDescription: 'A complete weather station built with Arduino, featuring multiple environmental sensors and a display for real-time data visualization.',
      technologies: ['Arduino', 'C++'],
      keywords: ['arduino', 'iot', 'sensors', 'weather'],
      category: 'academic',
      status: 'completed',
      period: { en: 'Master (1st year) - 2024', fr: 'M1 - 2024' },
      location: 'Université Clermont Auvergne',
      image: '/images/arduino_M1.webp',
      imageAlt: 'Arduino weather station setup with temperature and humidity sensors on breadboard',
      visible: false,
      dateCreated: '2025-01-22',
    },
    'labview': {
      id: 'labview',
      title: {
        en: 'LabVIEW control for a muon experiment',
        fr: 'Pilotage LabVIEW d\'une expérience sur les muons',
      },
      description: {
        en: 'LabVIEW interface for muon detector control and TAC (time-to-amplitude converter) calibration routines.',
        fr: 'Interface LabVIEW pour le contrôle du détecteur de muons et les routines de calibration du TAC (convertisseur temps-amplitude).',
      },
      subtitle: {
        en: 'TAC calibration and coil control for a muon g-factor measurement',
        fr: 'Étalonnage du TAC et pilotage des bobines d\'une mesure du facteur g du muon',
      },
      sections: {
        context: {
          en: `During a week-long project in March 2024, I worked with a team of two other students to develop additional LabVIEW functionality for an existing muon Landé g-factor measurement system. This project was primarily a practical introduction to instrument control and data acquisition programming, with the physics experiment serving as a context for learning LabVIEW development.`,
          fr: `Au cours d'un projet d'une semaine en mars 2024, j'ai travaillé avec une équipe de deux autres étudiants afin de développer des fonctionnalités LabVIEW supplémentaires pour un système existant de mesure du facteur de Landé des muons. Ce projet consistait principalement en une introduction pratique à la programmation du contrôle des instruments et de l'acquisition de données, l'expérience physique servant de contexte pour l'apprentissage du développement LabVIEW.`,
        },
        approach: {
          en: `The experiment measures the Landé g-factor of the muon. Cosmic muons stop in copper plates; in a magnetic field their spin precesses at the Larmor frequency $\omega_L = g(e/2m_\mu)B$, and this precession modulates the distribution of decay times. Four scintillators coupled to photomultipliers detect the arrival of the muon, then the positron from its decay. A time-to-amplitude converter (TAC) turns the interval between the two into a voltage, and two Helmholtz coils create the field.`,
          fr: `L'expérience mesure le facteur de Landé g du muon. Des muons cosmiques s'arrêtent dans des plaques de cuivre ; dans un champ magnétique, leur spin précesse à la fréquence de Larmor $\omega_L = g(e/2m_\mu)B$, et cette précession module la distribution des temps de désintégration. Quatre scintillateurs couplés à des photomultiplicateurs repèrent l'arrivée du muon, puis le positon de sa désintégration. Un convertisseur temps-amplitude (TAC) traduit l'intervalle entre les deux en tension, et deux bobines de Helmholtz créent le champ.`,
        },
        whatIBuilt: {
          en: `The project builds on the system left by previous student groups. Our goals were to calibrate the TAC and to drive the coil power supply from LabVIEW.

Our first overnight acquisition stopped on timeout errors in the communication between LabVIEW and the oscilloscope; once that setting was corrected, long acquisitions stayed stable.

For the calibration, we compared the intervals measured directly on the oscilloscope with the TAC outputs. On a 23-hour run (2,467 events after filtering), the linear fit gives a slope of 0.9964 ± 0.0002 and an intercept of 0.085 ± 0.001 µs. We wrote the filtering criteria in Python first, then carried them over to LabVIEW.

On the power supply side, the first versions made the current oscillate: we had to tune the voltage-to-current ratios, let the supply settle in temperature and zero the teslameter before each series. The final interface keeps only what is needed: field on and off, acquisition start, and a live display of the field.`,
          fr: `Le projet reprend le système laissé par les groupes précédents. Nos objectifs : étalonner le TAC et piloter l'alimentation des bobines depuis LabVIEW.

Notre première acquisition de nuit s'est arrêtée sur des erreurs de timeout dans la communication entre LabVIEW et l'oscilloscope ; après correction de ce réglage, les acquisitions longues sont restées stables.

Pour l'étalonnage, nous avons comparé les intervalles mesurés directement à l'oscilloscope aux sorties du TAC. Sur un relevé de 23 heures (2 467 événements après filtrage), l'ajustement linéaire donne une pente de 0,9964 ± 0,0002 et une ordonnée à l'origine de 0,085 ± 0,001 µs. Les critères de filtrage ont d'abord été écrits en Python, puis reportés dans LabVIEW.

Côté alimentation, les premières versions faisaient osciller le courant : il a fallu régler les rapports tension/courant, laisser l'alimentation se stabiliser en température et refaire le zéro du teslamètre avant chaque série. L'interface finale se limite à l'essentiel : marche et arrêt du champ, lancement de l'acquisition, affichage du champ en temps réel.`,
        },
      },
      limits: {
        en: `The week was not enough to measure g: the run we analysed was taken without a magnetic field, and the precession was not fitted. The calibration rests on a single run.`,
        fr: `La semaine n'a pas suffi à mesurer g : le relevé exploité a été pris sans champ magnétique, et la précession n'a pas été ajustée. L'étalonnage repose sur un seul relevé.`,
      },
      results: [
        { label: { en: 'TAC calibration slope', fr: 'Pente d\'étalonnage du TAC' }, value: '0.9964', uncertainty: '0.0002', note: { en: 'intercept 0.085 ± 0.001 µs, 23-hour run', fr: 'ordonnée à l\'origine 0,085 ± 0,001 µs, relevé de 23 h' } },
        { label: { en: 'Muon lifetime', fr: 'Durée de vie du muon' }, value: '2.26', uncertainty: '0.07', unit: 'µs', baseline: { value: '2.197 µs', label: { en: 'reference value', fr: 'valeur de référence' } }, note: { en: 'fit of the 2,467 filtered events', fr: 'ajustement des 2 467 événements filtrés' } },
      ],
      technologies: ['LabVIEW', 'Python'],
      keywords: ['labview', 'muons', 'data acquisition', 'instrument control', 'TAC calibration'],
      category: 'academic',
      status: 'completed',
      period: { en: 'Master (1st year) - 2024', fr: 'M1 - 2024' },
      location: 'Université Clermont Auvergne',
      image: '/images/LabVIEW.webp',
      imageAlt: {
        en: 'Example LabVIEW block diagram (illustration, not from this project)',
        fr: 'Exemple de diagramme de blocs LabVIEW (illustration, hors projet)',
      },
      media: [
        {
          src: '/images/LabVIEW.webp',
          alt: { en: 'Example LabVIEW block diagram (illustration, not from this project)', fr: 'Exemple de diagramme de blocs LabVIEW (illustration, hors projet)' },
          caption: { en: 'An example LabVIEW block diagram, not from this project: the graphical programming I used for the TAC calibration module.', fr: 'Un exemple de diagramme de blocs LabVIEW, hors projet : la programmation graphique que j\'ai utilisée pour le module d\'étalonnage du TAC.' },
          credit: { name: 'Aldhair.gsnt', url: 'https://commons.wikimedia.org/wiki/File:Labview_code_example.png' },
          frame: 'figure',
          width: 960,
          height: 416,
        },
      ],
      imageCredit: 'Aldhair.gsnt',
      imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Labview_code_example.png',
      dateCreated: '2024-04-15',
      periodStart: '2024-03',
    },
    'muon-lifetime': {
      id: 'muon-lifetime',
      title: 'Muon Lifetime Measurement',
      description: 'Data acquisition with a muon detector and analysis using ROOT to determine muon lifetime.',
      subtitle: 'Measuring Fundamental Particle Properties',
      detailedDescription: 'An experimental physics project measuring the lifetime of muons using scintillator detectors and ROOT-based analysis.',
      technologies: ['ROOT', 'C++'],
      keywords: ['muons', 'root', 'particle physics'],
      category: 'academic',
      status: 'completed',
      period: { en: 'Master (1st year) - 2024', fr: 'M1 - 2024' },
      location: 'Université Clermont Auvergne',
      image: '/images/muon_lifetime.webp',
      imageAlt: 'Feynman diagram illustrating muon decay into electron and neutrinos',
      imageCredit: 'Mrmw',
      imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Muon_Decay.svg',
      visible: false,
      dateCreated: '2024-02-15',
    },
    'saturn-rings': {
      id: 'saturn-rings',
      title: {
        en: "Stability of Saturn's Rings",
        fr: 'Stabilité des anneaux de Saturne',
      },
      description: {
        en: "Study of the dynamic stability and chaotic regime of Saturn's rings.",
        fr: 'Étude de la stabilité dynamique et du régime chaotique des anneaux de Saturne.',
      },
      subtitle: {
        en: 'Studying Orbital Dynamics and Chaos Theory',
        fr: 'Étude de la dynamique orbitale et de la théorie du chaos',
      },
      sections: {
        context: {
          en: `For a three-month project in the chaos theory course, we explored Saturn's rings as a complex dynamical system. We wanted to understand whether the massive ring systems are actually stable over hundreds of millions of years, or if they could eventually disperse.`,
          fr: `Dans le cadre d'un projet de trois mois dans le cours de théorie du chaos, nous avons étudié les anneaux de Saturne en tant que système dynamique complexe. L'objectif était de comprendre si ces systèmes d'anneaux sont réellement stables sur des centaines de millions d'années, ou s'ils pourraient finir par se disperser.`,
        },
        approach: {
          en: `We began by reviewing the historical theories on the composition and dynamics of the rings. Cassini thought they were made of colliding rocks, Laplace argued for solid structures, but Maxwell settled it in 1859 by proving mathematically that only systems of independent particles could remain stable. His work also revealed that these systems are inherently sensitive to initial conditions, which is a hint of chaos theory before Poincaré formalised the concept. We also learned about the Roche limit, which explains how tidal forces can tear apart a moon to create rings in the first place.`,
          fr: `Nous avons commencé par passer en revue les théories historiques sur la composition et la dynamique des anneaux. Cassini pensait qu'ils étaient constitués de roches en collision, Laplace défendait l'hypothèse de structures solides, mais Maxwell a tranché en 1859 en prouvant mathématiquement que seuls des systèmes de particules indépendantes pouvaient rester stables. Ses travaux ont également révélé que ces systèmes sont intrinsèquement sensibles aux conditions initiales, ce qui est un indice de la théorie du chaos avant que Poincaré ne formalise le concept. Nous avons également découvert la limite de Roche, qui explique comment les forces de marée peuvent disloquer une lune pour créer des anneaux.`,
        },
        whatIBuilt: {
          en: `Our computational work focused on modelling the rings as an N-body problem using Python. We implemented Newton's equations, treating the rings as collections of particles interacting with Saturn and its moons. We ran simulations tracking 20 particles over 10-year periods, visualising their trajectories in 2D and 3D. The results showed clear chaotic behaviour with high sensitivity to initial conditions.`,
          fr: `Le travail numérique s'est concentré sur la modélisation des anneaux en tant que problème à N corps à l'aide de Python. Nous avons mis en œuvre les équations de Newton, en traitant les anneaux comme des collections de particules interagissant avec Saturne et ses lunes. Nous avons effectué des simulations suivant 20 particules sur des périodes de 10 ans, en visualisant leurs trajectoires en 2D et 3D. Les résultats ont montré un comportement chaotique clair avec une grande sensibilité aux conditions initiales.`,
        },
      },
      limits: {
        en: `We did not manage to complete the Lyapunov exponent calculation (the code stayed non-functional), and the elements we chose made a bifurcation diagram impossible. The Lyapunov horizon, of the order of a few years, is therefore only an estimate taken from published results on the three-body problem.`,
        fr: `Nous n'avons pas réussi à mener à terme le calcul des exposants de Lyapunov (le code est resté non fonctionnel), et les éléments choisis ne permettaient pas de tracer un diagramme de bifurcation. L'horizon de Lyapunov, de l'ordre de quelques années, n'est donc qu'une estimation tirée de résultats publiés sur le problème à trois corps.`,
      },
      technologies: ['Python', 'NumPy', 'Matplotlib'],
      keywords: ['chaos theory', 'N-body problem', 'simulation', 'Lyapunov'],
      category: 'academic',
      status: 'completed',
      period: { en: 'Bachelor (3rd year) - 2022', fr: 'L3 - 2022' },
      location: 'Université Clermont Auvergne',
      image: '/images/saturn.webp',
      imageAlt: {
        en: 'Hubble Space Telescope image of Saturn showing its distinctive ring system',
        fr: 'Image du télescope spatial Hubble montrant Saturne et son système d\'anneaux caractéristique',
      },
      media: [
        {
          src: '/images/saturn.webp',
          alt: { en: 'Hubble Space Telescope image of Saturn showing its distinctive ring system', fr: 'Image du télescope spatial Hubble montrant Saturne et son système d\'anneaux caractéristique' },
          credit: { name: 'NASA, ESA, A. Simon, and M.H. Wong', url: 'https://esahubble.org/images/heic1917a/' },
          frame: 'photo',
        },
      ],
      imageCredit: 'NASA, ESA, A. Simon, and M.H. Wong',
      imageCreditUrl: 'https://esahubble.org/images/heic1917a/',
      gitHubUrl: "https://github.com/Samuellct/Stability-of-Saturns-rings",
      dateCreated: '2022-12-16',
      periodStart: '2022-12',
    },
    'arduino-anemometer': {
      id: 'arduino-anemometer',
      title: 'Arduino-Controlled Anemometer',
      description: 'Design and calibration of a wind-speed measurement system using Arduino.',
      subtitle: 'Designing Precision Wind Measurement Tools',
      detailedDescription: 'A precision wind speed measurement system built with Arduino, featuring sensor calibration and data logging capabilities.',
      technologies: ['Arduino', 'C++'],
      keywords: ['arduino', 'anemometer', 'sensors', 'wind measurement'],
      category: 'academic',
      status: 'completed',
      period: { en: 'Master (1st year) - 2024', fr: 'M1 - 2024' },
      location: 'Université Clermont Auvergne',
      image: '/images/arduino_M2.webp',
      imageAlt: 'Arduino-based anemometer circuit with wind speed sensor and LCD display',
      visible: false,
      dateCreated: '2024-03-10',
    },
  },
  internship: {
    'internship-m1': {
      id: 'internship-m1',
      title: {
        en: 'Master 1 Internship - LHCb Team',
        fr: 'Stage de Master 1 - Équipe LHCb',
      },
      description: {
        en: 'Study of a rare B meson decay mode at LHCb, one of the four large LHC experiments. Development of data analysis scripts with ROOT for Run 1.',
        fr: 'Étude d\'un mode de désintégration rare du méson B au LHCb, l\'une des quatre grandes expériences du LHC. Développement de scripts d\'analyse de données avec ROOT pour le Run 1.',
      },
      subtitle: {
        en: 'Data analysis of the rare B meson decay into kaon and photon',
        fr: 'Analyse de données de la désintégration rare du méson B en kaon et photon',
      },
      sections: {
        context: {
          en: `During my first year of master's degree, I spent two months at the Clermont Physics Laboratory as part of the LHCb team, working on a rare decay mode of the B meson. I studied B⁺ → K₁⁺γ, which is a process that could reveal physics beyond the Standard Model through the polarisation of the emitted photon.`,
          fr: `Au cours de ma première année de master, j'ai passé deux mois au Laboratoire de physique de Clermont au sein de l'équipe LHCb, où j'ai travaillé sur un mode de désintégration rare du méson B. J'ai étudié le processus B⁺ → K₁⁺γ, qui pourrait être un signe de physique au-delà du Modèle standard à travers la polarisation du photon émis.`,
        },
        approach: {
          en: `This internship was my first experience working with large-scale experimental data from LHC Run 1. I worked primarily with ROOT (CERN's data analysis framework) and C++ to filter through the collected events. The Run 1 samples are inclusive: they combine an energetic photon with three tracks and a π⁰, with no assumption on intermediate resonances, so they are huge. I had to bring them down to a workable size without losing the signal.

Most of my time went into building a preselection strategy using simulated data. I studied particle identification variables to distinguish signal from background. For charged particles, the RICH detectors (Cherenkov detectors that identify charged particles) of LHCb produce probability outputs like ProbNNk, which indicates how likely a track is to be a kaon rather than a pion or proton. For photons, I used gammaCL to assess the quality of electromagnetic showers in the calorimeters and reject background noise.`,
          fr: `Ce stage a été ma première expérience de travail avec des données expérimentales à grande échelle issues du Run 1 du LHC. J'ai principalement utilisé ROOT (l'environnement d'analyse de données du CERN) et C++ pour filtrer les événements collectés. Les échantillons du Run 1 sont inclusifs : ils associent un photon énergétique à trois traces et un π⁰, sans hypothèse sur les résonances intermédiaires, d'où leur très grande taille. Il fallait les ramener à un volume exploitable sans perdre le signal.

J'ai consacré la majeure partie de mon temps à élaborer une stratégie de présélection à partir de données simulées. J'ai étudié les variables d'identification des particules afin de distinguer le signal du bruit de fond. Pour les particules chargées, les détecteurs RICH (détecteurs Tcherenkov qui identifient les particules chargées) du LHCb produisent des sorties probabilistes telles que ProbNNk, qui indiquent la probabilité qu'une trace soit un kaon plutôt qu'un pion ou un proton. Pour les photons, j'ai utilisé gammaCL afin d'évaluer la qualité des gerbes électromagnétiques dans les calorimètres et de rejeter le bruit de fond.`,
        },
        whatIBuilt: {
          en: `On the real Run 1 data, the invariant mass cuts alone reduced the samples by a factor of about 30. With vetoes on two specific backgrounds and the rest of the preselection, the overall reduction is around 300, for a signal efficiency of 57% on simulation. That still leaves about 100,000 candidates for Run 1. Tighter cuts on the $\\omega$ and $K_{1}^{+}$ masses bring them down to about 2,600: a clear $\\omega$ peak shows up in the data, the $K_{1}^{+}$ does not.`,
          fr: `Sur les données réelles du Run 1, les coupures en masse invariante ont réduit à elles seules les échantillons d'un facteur 30 environ. Avec des vetos sur deux bruits de fond spécifiques et le reste de la présélection, la réduction totale atteint environ 300, pour une efficacité de 57 % sur le signal simulé. Il reste encore environ 100 000 candidats pour le Run 1. Des coupures plus strictes sur les masses du $\\omega$ et du $K_{1}^{+}$ les ramènent à environ 2 600 : un pic net du $\\omega$ apparaît dans les données, pas celui du $K_{1}^{+}$.`,
        },
      },
      limits: {
        en: `The $K_{1}^{+}$ signal was not observed, which is not surprising given the rarity of this decay and the limited Run 1 statistics. The fit of the B⁺ mass uses an ad hoc background shape, and its probability is poor; a proper study of partially reconstructed backgrounds would be needed.`,
        fr: `Le signal $K_{1}^{+}$ n'a pas été observé, ce qui n'est pas surprenant compte tenu de la rareté de cette désintégration et des statistiques limitées du Run 1. L'ajustement de la masse du B⁺ repose sur une forme de bruit de fond choisie à la main, et sa probabilité est mauvaise ; il faudrait étudier les bruits de fond partiellement reconstruits.`,
      },
      results: [
        { label: { en: 'Data reduction', fr: 'Réduction des données' }, value: '300×', note: { en: 'about, full preselection on Run 1 data', fr: 'environ, présélection complète sur les données du Run 1' } },
        { label: { en: 'Signal efficiency', fr: 'Efficacité du signal' }, value: '57', unit: '%', note: { en: 'on simulated signal', fr: 'sur le signal simulé' } },
        { label: { en: 'Candidates left', fr: 'Candidats restants' }, value: '2 600', note: { en: 'about, after the ω and K₁⁺ mass cuts', fr: 'environ, après les coupures sur les masses du ω et du K₁⁺' } },
      ],
      research: {
        lab: { en: 'Clermont Physics Laboratory (LPC)', fr: 'Laboratoire de Physique de Clermont (LPC)' },
        collaboration: 'LHCb',
      },
      technologies: ['ROOT', 'C++'],
      keywords: ['lhcb', 'particle physics', 'root', 'data analysis', 'B meson', 'rare decay'],
      category: 'internship',
      status: 'completed',
      period: { en: 'April - June 2024', fr: 'Avril - juin 2024' },
      location: { en: 'Clermont Physics Laboratory (LPC)', fr: 'Laboratoire de Physique de Clermont (LPC)' },
      image: '/images/m1Internship.webp',
      imageAlt: {
        en: 'Attempt to fit the B meson mass',
        fr: 'Tentative d\'ajustement de la masse du méson B',
      },
      media: [
        {
          src: '/images/m1Internship.webp',
          alt: { en: 'Attempt to fit the B meson mass', fr: 'Tentative d\'ajustement de la masse du méson B' },
          caption: { en: 'Fit of the B meson mass (χ²/ndf = 47/24): the K₁⁺ signal was not observed.', fr: 'Ajustement de la masse du méson B (χ²/ndf = 47/24) : le signal K₁⁺ n\'a pas été observé.' },
          frame: 'figure',
          width: 752,
          height: 541,
        },
      ],
      gitHubUrl: "https://github.com/Samuellct/Internship-M1-B-meson-decay",
      dateCreated: '2024-07-05',
      periodStart: '2024-04',
    },
    'internship-m2': {
      id: 'internship-m2',
      title: {
        en: 'Master 2 Internship - ATLAS Team',
        fr: 'Stage de Master 2 - Équipe ATLAS',
      },
      description: {
        en: 'Generation and analysis of simulated events to evaluate the feasibility of searches for LLPs at the HL-LHC.',
        fr: 'Génération et analyse d\'événements simulés pour évaluer la faisabilité des recherches de LLP au HL-LHC.',
      },
      subtitle: {
        en: 'Feasibility study of long-lived particle (LLP) detection at the HL-LHC',
        fr: 'Étude de faisabilité de la détection de particules à longue durée de vie (LLP) au HL-LHC',
      },
      sections: {
        context: {
          en: `During my final master's degree year, I spent five months in the ATLAS team at the Clermont Physics Laboratory. I worked on simulating Long-Lived Particles, a class of particles predicted by several extensions of the Standard Model. Unlike ordinary particles that decay almost instantly near the collision point, LLPs can travel centimetres or even metres through the detector before breaking apart into observable products.`,
          fr: `Au cours de ma dernière année de master, j'ai passé cinq mois au sein de l'équipe ATLAS au Laboratoire de physique de Clermont. J'ai travaillé sur la simulation de particules à longue durée de vie (LLP), une classe de particules prédite par plusieurs extensions du Modèle standard. Contrairement aux particules ordinaires qui se désintègrent presque instantanément près du point de collision, les LLP peuvent parcourir plusieurs centimètres, voire plusieurs mètres, à travers le détecteur avant de se désintégrer en produits observables.`,
        },
        problem: {
          en: `ATLAS wasn't originally designed to catch these delayed signatures: standard reconstruction algorithms expect particles to decay close to the interaction point, so LLP events often get missed or classified as background noise.`,
          fr: `ATLAS n'a pas été conçu à l'origine pour détecter ces signatures retardées : les algorithmes de reconstruction standard s'attendent à ce que les particules se désintègrent près du point d'interaction, si bien que les événements LLP sont souvent manqués ou classés comme bruit de fond.`,
        },
        approach: {
          en: `I simulated proton-proton collisions at 13.6 TeV, the Run 3 energy, with a chain automated by scripts: MadGraph5 generates the collisions, Pythia 8 the particle showers and hadronisation, and Rivet reconstructs the jets. The simulations covered two production mechanisms: *gluon fusion*, which has the highest Higgs boson production rate, and *associated production with W or Z bosons*, which provides cleaner experimental signatures. I tested three LLP masses (10, 30 and 55 GeV) to see how the kinematics change across this range.`,
          fr: `J'ai simulé des collisions proton-proton à 13,6 TeV, l'énergie du Run 3, avec une chaîne automatisée par scripts : MadGraph5 génère les collisions, Pythia 8 les gerbes de particules et l'hadronisation, et Rivet reconstruit les jets. Les simulations couvraient deux mécanismes de production : la *fusion de gluons*, qui présente le taux le plus élevé de production de boson de Higgs, et la *production associée à des bosons W ou Z*, qui fournit des signatures expérimentales plus nettes. J'ai testé trois masses de LLP (10, 30 et 55 GeV) afin de voir comment la cinématique évolue dans cette gamme.`,
        },
        whatIBuilt: {
          en: `The analysis looks at the most energetic jet of each event (a narrow shower of particles). A 60 GeV cut on its transverse momentum keeps about 61% of the signal events, which is the efficiency of the cut on the signal, and lets only 7% of the QCD background through, so the signal-to-background ratio goes up by a factor of almost 9. For the high-luminosity phase, the new inner tracker (ITk) will follow tracks up to a pseudorapidity |η| of 4, against 2.5 today. Pseudorapidity gives the angle of a particle relative to the beam: it is 0 at right angles and grows as the particle leaves closer to the axis. The HGTD timing detector will cover the same forward region. About 16% of the signal falls between 2.5 and 4: that is extra data for the upgraded ATLAS.`,
          fr: `L'analyse porte sur le jet le plus énergétique de chaque événement (une gerbe étroite de particules). Une coupure à 60 GeV sur son impulsion transverse garde environ 61 % des événements de signal, c'est l'efficacité de la coupure sur le signal, et ne laisse passer que 7 % du bruit de fond QCD : le rapport signal sur bruit est multiplié par près de 9. Pour la phase à haute luminosité, le nouveau trajectographe interne (ITk) suivra les traces jusqu'à une pseudo-rapidité |η| de 4, contre 2,5 aujourd'hui. La pseudo-rapidité repère l'angle d'une particule par rapport au faisceau : elle vaut 0 à angle droit et grandit à mesure que la particule part près de l'axe. Le détecteur de temps HGTD couvrira cette même région avant. Environ 16 % du signal tombe entre 2,5 et 4 : ce sont des données en plus pour ATLAS rénové.`,
        },
      },
      limits: {
        en: `The study stays at generator level: no detector simulation, and the decay distance was not yet a parameter of the scripts. Only two production modes were simulated (VBF and ttH were still to be added), with two cuts. So it does not yet say what share of LLPs the upgraded ATLAS will actually see.`,
        fr: `L'étude reste au niveau des générateurs : aucune simulation du détecteur, et la distance de désintégration n'était pas encore un paramètre des scripts. Deux modes de production seulement ont été simulés (VBF et ttH restaient à ajouter), et deux coupures appliquées. Elle ne dit donc pas encore quelle part des LLP ATLAS rénové verra vraiment.`,
      },
      results: [
        { label: { en: 'Signal efficiency', fr: 'Efficacité du signal' }, value: '61', unit: '%', note: { en: '60 GeV transverse momentum cut (10 GeV LLP)', fr: 'coupure à 60 GeV en impulsion transverse (LLP de 10 GeV)' } },
        { label: { en: 'QCD background remaining', fr: 'Bruit de fond QCD restant' }, value: '7', unit: '%', note: { en: 'same cut; signal-to-background ratio × 8.7', fr: 'même coupure ; rapport signal sur bruit × 8,7' } },
        { label: { en: 'Signal in the forward region', fr: 'Signal dans la zone avant' }, value: '16', unit: '%', note: { en: 'at 2.5 < |η| < 4, covered by the upgraded ATLAS (55 GeV LLP)', fr: 'à 2,5 < |η| < 4, couverte par ATLAS rénové (LLP de 55 GeV)' } },
      ],
      research: {
        lab: { en: 'Clermont Physics Laboratory (LPC)', fr: 'Laboratoire de Physique de Clermont (LPC)' },
        collaboration: 'ATLAS',
      },
      technologies: ['MadGraph5', 'Pythia8', 'Rivet', 'Docker', 'C++', 'Bash'],
      keywords: ['atlas', 'long-lived particles', 'hl-lhc', 'simulation', 'bsm physics'],
      category: 'internship',
      status: 'completed',
      period: { en: 'February - July 2025', fr: 'Février - juillet 2025' },
      location: { en: 'Clermont Physics Laboratory (LPC)', fr: 'Laboratoire de Physique de Clermont (LPC)' },
      gitHubUrl: "https://github.com/Samuellct/Internship-M2-LLP-in-ATLAS",
      image: '/images/m2Internship.webp',
      imageAlt: {
        en: 'Types of LLPs signatures in LHC detectors',
        fr: 'Types de signatures de LLP dans les détecteurs du LHC',
      },
      media: [
        {
          src: '/images/m2_eta_cut.webp',
          alt: { en: 'Pseudorapidity distribution of the leading jet, kept only between 2.5 and 4 in absolute value, for WH and ZH production of a 55 GeV LLP', fr: 'Distribution en pseudo-rapidité du jet de tête, gardé seulement entre 2,5 et 4 en valeur absolue, pour les productions WH et ZH d\'un LLP de 55 GeV' },
          caption: { en: 'Pseudorapidity of the leading jet kept in the 2.5 < |η| < 4 regions, for a 55 GeV LLP produced with a W (red) or Z (blue) boson.', fr: 'Pseudo-rapidité du jet de tête gardé dans les régions 2,5 < |η| < 4, pour un LLP de 55 GeV produit avec un boson W (rouge) ou Z (bleu).' },
          frame: 'figure',
          width: 1600,
          height: 1442,
        },
      ],
      imageCredit: 'H. Russell',
      imageCreditUrl: 'https://indico.cern.ch/event/607314/contributions/2542309/attachments/1447873/2231444/20170424_LLPs.pdf',
      dateCreated: '2025-09-17',
      periodStart: '2025-02',
    },
  },
}

export const getProjectById = (categoryId: string, projectId: string): ProjectData | null => {
  return projectsData[categoryId]?.[projectId] || null
}

export const getProjectsByCategory = (categoryId: string): ProjectData[] => {
  const categoryProjects = projectsData[categoryId]
  if (!categoryProjects) return []
  return Object.values(categoryProjects).filter((project) => project.visible !== false)
}

export const getAllProjects = (): ProjectData[] => {
  const allProjects: ProjectData[] = []
  Object.keys(projectsData).forEach((categoryId) => {
    Object.values(projectsData[categoryId]).forEach((project) => {
      // Only include projects that are visible
      if (project.visible !== false) {
        allProjects.push(project)
      }
    })
  })
  return allProjects
}

// The four projects of the hero, in slot order (P15-D5). The slots stay automatic:
// a hidden or missing id is skipped.
const FEATURED_PROJECT_IDS = ['alpine-route', 'paceward', 'jellyux', 'internship-m2']

export const getFeaturedProjects = (): ProjectData[] => {
  const all = getAllProjects()
  return FEATURED_PROJECT_IDS.flatMap((id) => all.filter((project) => project.id === id))
}

// The listing's chronological order (AUDIT-009), the single source for what
// "previous / next" means on a project detail page (AUDIT-019).
// Most recent period first (CONS-03); projects starting the same month fall back to dateCreated.
const periodStartOf = (p: ProjectData) => p.periodStart ?? p.dateCreated.slice(0, 7)

export const getProjectsSortedByDate = (): ProjectData[] => {
  return [...getAllProjects()].sort(
    (a, b) => periodStartOf(b).localeCompare(periodStartOf(a)) || b.dateCreated.localeCompare(a.dateCreated)
  )
}

// Up to `max` related projects for the "connexes" block on a project detail
// page (AUDIT-019): same category first, then most shared technologies,
// ties broken by most recent. Excludes the project itself.
export const getRelatedProjects = (
  project: ProjectData,
  max: number = 3,
  exclude: ProjectData[] = []
): ProjectData[] => {
  const skip = [project, ...exclude]
  return getAllProjects()
    .filter((p) => !skip.some((s) => s.category === p.category && s.id === p.id))
    .map((p) => ({
      project: p,
      sameCategory: p.category === project.category,
      sharedTechCount: p.technologies.filter((tech) => project.technologies.includes(tech)).length,
    }))
    .filter((entry) => entry.sameCategory || entry.sharedTechCount > 0)
    .sort((a, b) => {
      if (a.sameCategory !== b.sameCategory) return a.sameCategory ? -1 : 1
      if (b.sharedTechCount !== a.sharedTechCount) return b.sharedTechCount - a.sharedTechCount
      return b.project.dateCreated.localeCompare(a.project.dateCreated)
    })
    .slice(0, max)
    .map((entry) => entry.project)
}

export const getAllProjectParams = () => {
  const params: { category: string; id: string }[] = []
  Object.keys(projectsData).forEach((categoryId) => {
    Object.keys(projectsData[categoryId]).forEach((projectId) => {
      const project = projectsData[categoryId][projectId]
      if (project.visible !== false) {
        params.push({ category: categoryId, id: projectId })
      }
    })
  })
  return params
}

export const toProjectSummary = ({
  id, category, title, subtitle, period, description, image, imageAlt, status, technologies, keywords,
}: ProjectData): ProjectSummary => ({
  id, category, title, subtitle, period, description, image, imageAlt, status, technologies, keywords,
})
