// Contenu synchronisé avec les 17 diapositives principales du PPT MATLAB.
const siteContent = {
  "pageTitle": "RS6 Thermal Studio | Trinôme 04",
  "brand": "RS6",
  "brandAccent": "THERMAL STUDIO",
  "institution": "FSTM / TRINÔME 04 / SUJET 03",
  "eyebrow": "MINI-PROJET 03 / THERMIQUE",
  "headline": "Du freinage",
  "headlineAccent": "à la chaleur.",
  "intro": "Équation de la chaleur dans une plaque 2D. Suivez les étapes de notre étude pendant la soutenance.",
  "coverImage": "",
  "coverAlt": "Illustration technique générique d’un frein à disque",
  "coverCaption": "01 / FREINAGE AUTOMOBILE",
  "coverNote": "Illustration technique",
  "team": "AMKADOU Youssef · AAYAT Aymen · ELBASNAOUI Halima",
  "supervisor": "Encadrant : Pr. Mohamed JANANE ALLAH · LST Génie mécanique · Université Hassan II de Casablanca / FSTM",
  "video": {
    "src": "media/rs6-transition.mp4",
    "poster": "media/rs6-poster.jpg",
    "caption": "Transition RS6 · 15 s. Les cartes thermiques et équations de la vidéo sont illustratives ; elles ne constituent pas des résultats MATLAB du projet."
  },
  "photos": [
    {
      "id": "rs6",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Audi_RS6_Avant_C8_IMG_0344.jpg/960px-Audi_RS6_Avant_C8_IMG_0344.jpg",
      "page": "https://commons.wikimedia.org/wiki/File:Audi_RS6_Avant_C8_IMG_0344.jpg",
      "author": "Alexander Migl",
      "license": "CC BY-SA 4.0",
      "lic": "https://creativecommons.org/licenses/by-sa/4.0/",
      "caption": "Audi RS6 Avant C8",
      "alt": "Audi RS6 grise, vue de trois quarts avant"
    },
    {
      "id": "daytona",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Audi_RS_6_Avant_C8_Daytona_Grey_Pearl_%286%29.jpg/960px-Audi_RS_6_Avant_C8_Daytona_Grey_Pearl_%286%29.jpg",
      "page": "https://commons.wikimedia.org/wiki/File:Audi_RS_6_Avant_C8_Daytona_Grey_Pearl_(6).jpg",
      "author": "Damian B Oh",
      "license": "CC BY-SA 4.0",
      "lic": "https://creativecommons.org/licenses/by-sa/4.0/",
      "caption": "Audi RS6 · Gris Daytona",
      "alt": "Audi RS6 gris Daytona, vue latérale"
    },
    {
      "id": "wheel",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Disc_brakes.jpg/960px-Disc_brakes.jpg",
      "page": "https://commons.wikimedia.org/wiki/File:Disc_brakes.jpg",
      "author": "Envy fstop",
      "license": "CC BY-SA 4.0",
      "lic": "https://creativecommons.org/licenses/by-sa/4.0/",
      "caption": "Roue, disque et étrier — exemple automobile (Nissan)",
      "alt": "Gros plan d’une roue montrant le disque et l’étrier Nissan"
    },
    {
      "id": "cad",
      "url": "https://upload.wikimedia.org/wikipedia/commons/1/17/CAD_Model_of_Disc_Brake.jpg",
      "page": "https://commons.wikimedia.org/wiki/File:CAD_Model_of_Disc_Brake.jpg",
      "author": "Atharv Chandel",
      "license": "CC BY 4.0",
      "lic": "https://creativecommons.org/licenses/by/4.0/",
      "caption": "Modèle CAO générique du frein à disque",
      "alt": "Modèle CAO d’un disque ventilé et de son étrier"
    }
  ],
  "chapters": [
    [
      "00",
      "Accueil",
      0
    ],
    [
      "00",
      "Modèle réel",
      3
    ],
    [
      "01",
      "Modèle physique",
      4
    ],
    [
      "02",
      "Modèle mathématique",
      7
    ],
    [
      "03",
      "Modèle numérique",
      10
    ],
    [
      "04",
      "Modèle informatique",
      12
    ],
    [
      "05",
      "Résultats",
      13
    ],
    [
      "06",
      "Conclusion",
      16
    ]
  ],
  "slides": [
    {
      "number": 1,
      "section": "Accueil",
      "title": "Bienvenue",
      "summary": "Ce compagnon de présentation vous permet de suivre le projet en quelques mots, sur votre téléphone.",
      "photos": [],
      "images": [],
      "video": false,
      "visual": {
        "type": "chips",
        "items": [
          "17 diapositives principales",
          "6 chapitres",
          "1 application"
        ]
      },
      "points": [
        "Scannez le QR code de la présentation. Si le direct est actif, votre écran suit les diapositives. Vous pouvez aussi explorer librement."
      ],
      "takeaway": "Un problème réel, une démarche scientifique."
    },
    {
      "number": 2,
      "section": "Introduction",
      "title": "Équation de la chaleur dans une plaque 2D",
      "summary": "Nous étudions la diffusion thermique et les gradients de température à partir du phénomène de freinage automobile.",
      "photos": [
        "rs6",
        "daytona"
      ],
      "images": [],
      "video": false,
      "visual": {
        "type": "equation",
        "text": "T = T(x, y, t)"
      },
      "points": [
        "Comment la conductivité variable influence-t-elle la température et les gradients ?",
        "Le disque de frein est une application illustrative."
      ],
      "takeaway": "Notre objectif est de comprendre le transfert de chaleur, pas de reproduire intégralement le frein RS6."
    },
    {
      "number": 3,
      "section": "Introduction",
      "title": "Plan de la présentation",
      "summary": "Du modèle réel aux résultats thermiques.",
      "photos": [],
      "images": [],
      "video": false,
      "visual": {
        "type": "chips",
        "items": [
          "00 Réel",
          "01 Physique",
          "02 Mathématique",
          "03 Numérique",
          "04 Informatique",
          "05 Résultats"
        ]
      },
      "points": [
        "Les cinq étapes suivent le fascicule du professeur."
      ],
      "takeaway": "Chaque étape transforme le problème, sans perdre son sens physique."
    },
    {
      "number": 4,
      "section": "Modèle réel",
      "title": "Du freinage à l’échauffement",
      "summary": "Les plaquettes exercent un effort sur le disque en rotation. Une partie de l’énergie cinétique se dissipe sous forme de chaleur.",
      "photos": [
        "wheel",
        "cad"
      ],
      "images": [],
      "video": true,
      "visual": {
        "type": "chips",
        "items": [
          "Frottement →",
          "Chaleur →",
          "Gradients"
        ]
      },
      "points": [
        "Le disque chauffe de façon non uniforme.",
        "Les écarts de température peuvent créer des contraintes thermiques."
      ],
      "takeaway": "Le freinage est le point de départ du projet."
    },
    {
      "number": 5,
      "section": "01 · Physique",
      "title": "Une plaque mince en aluminium",
      "summary": "Plaque de 20 cm de côté, initialement à 20 °C. Un bord est maintenu à 200 °C et les trois autres à 20 °C.",
      "photos": [],
      "images": [],
      "video": false,
      "visual": {
        "type": "plate"
      },
      "points": [
        "Faces isolées ; conduction dans le plan x,y.",
        "k₀ = 170 W/(m·K), ρ = 2700 kg/m³, c = 900 J/(kg·K).",
        "Variante : convection h = 25 W/(m²·K)."
      ],
      "takeaway": "Les hypothèses définissent le domaine et les échanges thermiques."
    },
    {
      "section": "01 · Physique",
      "title": "Une conductivité variable",
      "summary": "Origine de la non-linéarité.",
      "visual": {
        "type": "equation",
        "text": "k(T) = k₀[1 + β(T − T₀)]"
      },
      "points": [
        "β = 0 : conductivité constante.",
        "β = ±0,001 et ±0,003 K⁻¹ : conductivité variable.",
        "ε = βΔT."
      ],
      "takeaway": "Le cas variable est présenté théoriquement.",
      "photos": [],
      "images": [],
      "video": false,
      "number": 6
    },
    {
      "section": "01 · Physique",
      "title": "Du phénomène au bilan",
      "summary": "Comment déterminer T en chaque point et à chaque instant ?",
      "visual": {
        "type": "chips",
        "items": [
          "Énergie stockée",
          "Conduction",
          "Variation temporelle"
        ]
      },
      "points": [
        "Le freinage produit de la chaleur.",
        "Le modèle simplifié étudie sa propagation."
      ],
      "takeaway": "Passons à l’équation de la chaleur.",
      "photos": [],
      "images": [],
      "video": false,
      "number": 7
    },
    {
      "number": 8,
      "section": "02 · Mathématique",
      "title": "Le bilan énergétique",
      "summary": "La conservation de l’énergie et la loi de Fourier conduisent à l’équation de la chaleur.",
      "photos": [],
      "images": [],
      "video": false,
      "visual": {
        "type": "equation",
        "text": "ρc ∂T/∂t = ∇ · [k(T) ∇T]"
      },
      "points": [
        "Flux thermique : q = −k(T)∇T.",
        "Condition initiale : T(x,y,0) = 20 °C.",
        "Conditions aux limites : températures imposées aux bords."
      ],
      "takeaway": "La chaleur se diffuse suivant les gradients de température."
    },
    {
      "number": 9,
      "section": "02 · Mathématique",
      "title": "Linéaire ou non linéaire ?",
      "summary": "La conductivité thermique dépend éventuellement de la température.",
      "photos": [],
      "images": [],
      "video": false,
      "visual": {
        "type": "equation",
        "text": "k(T) = k₀[1 + β(T − T₀)]"
      },
      "points": [
        "β = 0 : conductivité constante, cas linéaire.",
        "β = ±0,001 ou ±0,003 K⁻¹ : cas non linéaire.",
        "Références permanentes : Fourier et transformation de Kirchhoff."
      ],
      "takeaway": "La température modifie la conductivité, qui modifie à son tour la diffusion."
    },
    {
      "section": "02 · Mathématique",
      "title": "Conditions et adimensionnement",
      "summary": "Dirichlet : bord inférieur chaud, trois bords froids.",
      "visual": {
        "type": "equation",
        "text": "∂θ/∂τ = ∇*·[(1 + εθ)∇*θ]"
      },
      "points": [
        "T₀ = 20 °C ; T₁ = 200 °C.",
        "D₀ = 6,996 × 10⁻⁵ m²/s ; temps caractéristique = 571,76 s.",
        "Convection : variante théorique."
      ],
      "takeaway": "θ = (T − T₀)/(T₁ − T₀).",
      "photos": [],
      "images": [],
      "video": false,
      "number": 10
    },
    {
      "number": 11,
      "section": "03 · Numérique",
      "title": "Du continu au discret",
      "summary": "Découper la plaque, approximer les dérivées, avancer dans le temps.",
      "photos": [],
      "images": [],
      "video": false,
      "visual": {
        "type": "mesh"
      },
      "points": [
        "N = 20 ; h = 0,01 m ; 441 nœuds dont 361 inconnues.",
        "Laplacien : (TN + TS + TE + TW − 4TP)/h².",
        "Euler implicite utilisé : Δt = 0,1 s, 100 pas. Crank–Nicolson présenté comme alternative."
      ],
      "takeaway": "Le maillage convertit une équation continue en calculs algébriques."
    },
    {
      "number": 12,
      "section": "03 · Numérique",
      "title": "Deux systèmes à résoudre",
      "summary": "À chaque pas de temps, on construit un système d’équations pour les températures inconnues.",
      "photos": [],
      "images": [],
      "video": false,
      "visual": {
        "type": "equation",
        "text": "AT = b   /   F(T) = 0"
      },
      "points": [
        "Jacobi : anciennes valeurs ; Gauss–Seidel : nouvelles valeurs ; SOR : relaxation ω = 1,5.",
        "Newton : correction par la jacobienne ; gradient : minimisation du résidu.",
        "Le code fourni traite le cas linéaire. Le cas non linéaire nécessite un assemblage adapté."
      ],
      "takeaway": "Le choix de la méthode dépend notamment de la non-linéarité."
    },
    {
      "number": 13,
      "section": "04 · Informatique",
      "title": "Architecture MATLAB",
      "summary": "Un script principal organise les données, les calculs et les figures.",
      "photos": [],
      "images": [],
      "video": false,
      "visual": {
        "type": "chips",
        "items": [
          "Entrées →",
          "Assemblage →",
          "Solveurs →",
          "Sorties"
        ]
      },
      "points": [
        "entrees.m : paramètres, maillage et vecteur initial.",
        "assemblage.m : L = kron(I,D) + kron(D,I), A = I − rL, b = u + rg.",
        "solveurs.m : 100 pas temporels, cinq méthodes, tolérance 10⁻⁶.",
        "sorties.m : reshape, gradient, loi de Fourier et carte thermique.",
        "main.m : pilote toutes les fonctions."
      ],
      "takeaway": "Un seul lancement doit reproduire les résultats du projet."
    },
    {
      "number": 14,
      "section": "05 · Résultats",
      "title": "Visualiser la chaleur",
      "summary": "Aperçu numérique du calcul linéaire à 10 s, à valider sous MATLAB.",
      "photos": [],
      "images": [],
      "video": false,
      "visual": {
        "type": "plate"
      },
      "points": [
        "Tmin = 20 °C ; Tmax = 200 °C ; centre ≈ 21,58 °C (aperçu du PPT).",
        "Flux q = −k∇T.",
        "Les cartes ne sont pas des captures MATLAB authentiques."
      ],
      "takeaway": "Le schéma affiché est illustratif : aucun résultat numérique n’est inventé."
    },
    {
      "number": 15,
      "section": "05 · Résultats",
      "title": "Comparer les méthodes",
      "summary": "La comparaison ne repose pas uniquement sur le nombre d’itérations.",
      "photos": [],
      "images": [],
      "video": false,
      "visual": {
        "type": "chips",
        "items": [
          "Résidu",
          "Temps",
          "Erreur",
          "Maillage"
        ]
      },
      "points": [
        "Aperçu du PPT : Jacobi 10, GS 7, SOR 23, Newton 1, gradient 27 itérations.",
        "Erreur RMS : 0,701 → 0,035 °C ; référence 161 × 161.",
        "Valeurs à valider sous MATLAB ; ne pas confondre coût et nombre d’itérations."
      ],
      "takeaway": "Le coût par itération est différent selon la méthode."
    },
    {
      "number": 16,
      "section": "05 · Résultats",
      "title": "Interpréter scientifiquement",
      "summary": "Cinq axes structurent l’analyse, conformément au guide du professeur.",
      "photos": [],
      "images": [],
      "video": false,
      "visual": {
        "type": "chips",
        "items": [
          "Convergence",
          "Maillage",
          "Non-linéarité",
          "CL",
          "CI / temps"
        ]
      },
      "points": [
        "Gradient maximal aux coins et gradient au centre.",
        "Effet de β et conditions de Robin ; gradation du matériau.",
        "Euler / Crank–Nicolson et temps à 95 % du flux permanent."
      ],
      "takeaway": "Les coins à températures discontinues nécessitent une attention particulière."
    },
    {
      "number": 17,
      "section": "Conclusion",
      "title": "Du réel au modèle",
      "summary": "Le mini-projet permet d’étudier la diffusion thermique avec une démarche de modélisation complète.",
      "photos": [],
      "images": [],
      "video": false,
      "visual": {
        "type": "chips",
        "items": [
          "Physique",
          "Mathématiques",
          "Numérique",
          "MATLAB"
        ]
      },
      "points": [
        "Les résultats numériques présentés restent à valider sous MATLAB.",
        "Limites : géométrie et matériau du frein réel non reproduits.",
        "Perspective : modèle thermique plus réaliste du disque."
      ],
      "takeaway": "Merci pour votre attention."
    }
  ]
};
