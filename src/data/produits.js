
const produits = [
  // =========================
  // FEMME - ROBES
  // =========================
 {
  id: 1,
  nom: "Robe Élégante",
  categorie: "Femme",
  sousCategorie: "Robes",
  prix: 299,

  image:  "https://i.ibb.co/W49FxxM1/Capture-d-cran-2026-12-08-224414.png",

  couleurs: ["Brune", "vert"],

  imagesCouleurs: {
    Brune:[
          "https://i.ibb.co/W49FxxM1/Capture-d-cran-2026-12-08-224414.png",
          "https://i.ibb.co/vxdbB1n3/Capture-d-cran-2026-12-08-224438.png",
          "https://i.ibb.co/XrCdfSn1/Capture-d-cran-2026-12-08-224504.png",
],
    vert: [
        "https://i.ibb.co/TMWwcr4V/Capture-d-cran-2026-12-08-224901.png",
        "https://i.ibb.co/39zR86fG/Capture-d-cran-2026-12-08-224755.png",
        "https://i.ibb.co/TDGQx5Y9/Capture-d-cran-2026-12-08-224821.png",
        ],
   
  },

  tailles: ["S", "M", "L", "XL"],

  description: "Robe élégante et moderne pour femme.",

  commentaires: [
    {
      nom: "Sara",
      note: 5,
      texte: "Très belle robe."
    },
    {
      nom: "Salma",
      note: 4,
      texte: "Très bon rapport qualité-prix."
    }
  ]
},
{
    id: 14,
    nom: "Robe Casual",
    prix: 229,
    categorie: "Femme",
    sousCategorie: "Robes",
    image: "https://i.ibb.co/G3vPyJ4w/Capture-d-cran-2026-12-09-011049.png",
    description: "Robe simple et confortable pour un look quotidien.",
    couleurs: ["Rouge"],

     imagesCouleurs: {
    Rouge:[
        "https://i.ibb.co/G3vPyJ4w/Capture-d-cran-2026-12-09-011049.png",
        "https://i.ibb.co/LdxMrX9K/Capture-d-cran-2026-12-09-011128.png",
        "https://i.ibb.co/xKL0QHMW/Capture-d-cran-2026-12-09-011141.png",

        ],
       },
    tailles: ["S", "M", "L", "XL"],
    commentaires: [
      { nom: "Nour", note: 5, texte: "Très jolie pour tous les jours." }
      
    ]
  },

 {
    id: 13,
    nom: "Robe de Soirée",
    prix: 499,
    categorie: "Femme",
    sousCategorie: "Robes",
    image: "https://i.ibb.co/FvfhsF1/Capture-d-cran-2026-12-08-225012.png",
    description: "Une magnifique robe pour les soirées et les occasions spéciales.",
    couleurs: ["Blanc", "Rose", "Noir"],

    imagesCouleurs: {
    Blanc:[
          "https://i.ibb.co/FvfhsF1/Capture-d-cran-2026-12-08-225012.png",
          "https://i.ibb.co/z1phxdw/Capture-d-cran-2026-12-08-225034.png",
          "https://i.ibb.co/WWZgPRXX/Capture-d-cran-2026-12-08-225102.png",
          
],
   Rose:[
          "https://i.ibb.co/39b3VQTs/Capture-d-cran-2026-12-08-225958.png",
          "https://i.ibb.co/Q3PGMZXm/Capture-d-cran-2026-12-08-230019.png",
          "https://i.ibb.co/WWZgPRXX/Capture-d-cran-2026-12-08-225102.png",
          
],
Noir:[
    "https://i.ibb.co/1G2PkPdc/Capture-d-cran-2026-12-08-230207.png",
    "https://i.ibb.co/7x70f4gP/Capture-d-cran-2026-12-08-230220.png",
    "https://i.ibb.co/tT29WVhd/Capture-d-cran-2026-12-08-230237.png",

]
 },
    tailles: ["XS", "S", "M", "L", "XL"],
    commentaires: [ 
      { nom: "Meryem", note: 5, texte: "Magnifique robe pour les soirées." }
      
    ]
  },
  
  
  // =========================
  // FEMME - TOPS ET PANTALONS
  // =========================
  {
    id: 2,
    nom: "Top Casual",
    prix: 149,
    categorie: "Femme",
    sousCategorie: "Tops",
    image: "https://i.ibb.co/5XpbXt5h/Capture-d-cran-2026-12-09-222418.png",
    description: "Top moderne pour un look quotidien.",
    couleurs: ["Blanc", "Beige"],
    imagesCouleurs:{
        Blanc:[
            "https://i.ibb.co/5XpbXt5h/Capture-d-cran-2026-12-09-222418.png",
            "https://i.ibb.co/bRRmssT0/Capture-d-cran-2026-12-09-222711.png",
        ], 
        Beige :[
            "https://i.ibb.co/CpsJv2Yz/Capture-d-cran-2026-12-10-001257.png",
            "https://i.ibb.co/7tG7QZd2/Capture-d-cran-2026-12-10-001312.png",
        ]
        },

    tailles: ["XS", "S", "M", "L"],
    commentaires: [
      { nom: "Salma", note: 5, texte: "Simple et très joli." }
    ]
  },
  {
    id: 15,
    nom: "Pantalon Chic",
    prix: 249,
    categorie: "Femme",
    sousCategorie: "Pantalons",
    image: "https://i.ibb.co/DDRppSnr/Capture-d-cran-2026-12-09-013201.png",
    description: "Pantalon élégant pour un style moderne.",
    couleurs: ["Gris", "Noir", "Bleu" ,"Rouge"],

    imagesCouleurs: {
    Gris:[
        "https://i.ibb.co/DDRppSnr/Capture-d-cran-2026-12-09-013201.png",
        "https://i.ibb.co/39r41jp3/Capture-d-cran-2026-12-09-013224.png",
        "https://i.ibb.co/xSP4B1cH/Capture-d-cran-2026-12-09-013239.png",
        "https://i.ibb.co/FkwKmxV1/Capture-d-cran-2026-12-09-013259.png",

        ],
        Noir:[
        "https://i.ibb.co/BVJk3D31/Capture-d-cran-2026-12-09-014313.png",
        "https://i.ibb.co/jvv6bY0G/Capture-d-cran-2026-12-09-014347.png",
        "https://i.ibb.co/pvynwYZ0/Capture-d-cran-2026-12-09-014401.png",
        "https://i.ibb.co/3YP2ftyv/Capture-d-cran-2026-12-09-014414.png",

        ],
        Bleu:[
        "https://i.ibb.co/gM8t1h8s/Capture-d-cran-2026-12-09-015038.png",
        "https://i.ibb.co/NdHZDm3p/Capture-d-cran-2026-12-09-015551.png",
        "https://i.ibb.co/84Nx3f2s/Capture-d-cran-2026-12-09-015118.png",
        "https://i.ibb.co/nN5MdSyH/Capture-d-cran-2026-12-09-221902.png",
        ],
        Rouge:[
            "https://i.ibb.co/gM4tPNL8/Capture-d-cran-2026-12-10-001611.png",
            "https://i.ibb.co/rWjd3RN/Capture-d-cran-2026-12-10-002308.png",
            "https://i.ibb.co/n88MBsdm/Capture-d-cran-2026-12-10-002255.png",
            "https://i.ibb.co/WWhtWjTX/Capture-d-cran-2026-12-10-001644.png",
        ]
       },
    tailles: ["XS", "S", "M", "L", "XL"],
    commentaires: [
      { nom: "Aya", note: 4, texte: "Très beau pantalon." }
    ]
  },

  // =========================
  // FEMME - SACS
  // =========================
  {
    id: 3,
    nom: "Sac à Main",
    prix: 249,
    categorie: "Femme",
    sousCategorie: "Sacs",
    image: "https://i.ibb.co/mCKQLZjM/Capture-d-cran-2026-12-09-145230.png",
    description: "Sac à main élégant et pratique.",
    couleurs: [ "Marron"],
    imagesCouleurs:{
      Marron:[
        "https://i.ibb.co/mCKQLZjM/Capture-d-cran-2026-12-09-145230.png",
        "https://i.ibb.co/r268W6s9/Capture-d-cran-2026-12-09-145255.png",
        "https://i.ibb.co/dszXXMTp/Capture-d-cran-2026-12-09-145311.png",
      ],
    },
    tailles: [],
    commentaires: [
      { nom: "Imane", note: 5, texte: "Sac magnifique et pratique." }
    ]
  },
  {
    id: 16,
    nom: "Sac Bandoulière",
    prix: 329,
    categorie: "Femme",
    sousCategorie: "Sacs",
    image: "https://i.ibb.co/S4qpX1Nx/Capture-d-cran-2026-12-09-150139.png",
    description: "Sac bandoulière chic pour accompagner vos tenues.",
    couleurs: ["Marron"],
    imagesCouleurs:{
        Marron:[
         "https://i.ibb.co/S4qpX1Nx/Capture-d-cran-2026-12-09-150139.png",
         "https://i.ibb.co/DPj0WWTm/Capture-d-cran-2026-12-09-150157.png",
         "https://i.ibb.co/bMPRxVxT/Capture-d-cran-2026-12-09-150215.png",
        ],

    },
    tailles: [],
    commentaires: [
      { nom: "Hiba", note: 5, texte: "Très beau sac, exactement comme sur la photo." }
    ]
  },

  // =========================
  // FEMME - CHAUSSURES
  // =========================
  {
    id: 4,
    nom: "Sneakers Femme",
    prix: 350,
    categorie: "Femme",
    sousCategorie: "Chaussures",
    image: "https://i.ibb.co/dJ69ptZ6/Capture-d-cran-2026-12-09-141845.png",
    description: "Chaussures confortables et modernes.",
    couleurs: ["Blanc"],

     imagesCouleurs: {  
        Blanc:[
         "https://i.ibb.co/dJ69ptZ6/Capture-d-cran-2026-12-09-141845.png",
         "https://i.ibb.co/kVD9JV1J/Capture-d-cran-2026-12-09-141916.png",
         "https://i.ibb.co/7JfTGxhP/Capture-d-cran-2026-12-09-141928.png",      
          ],
        },
    tailles: ["36", "37", "38", "39", "40", "41"],
    commentaires: [
      { nom: "Sara", note: 5, texte: "Très confortables." }
    ]
  },
  {
    id: 17,
    nom: "Talons Élégants",
    prix: 449,
    categorie: "Femme",
    sousCategorie: "Talons",
    image: "https://i.ibb.co/BHYzyKX0/Capture-d-cran-2026-12-09-151156.png",
    description: "Talons élégants pour vos soirées et événements.",
    couleurs: ["Rouge", "Kaki", "Noir"],

    imagesCouleurs: {
      Rouge  :[
        "https://i.ibb.co/BHYzyKX0/Capture-d-cran-2026-12-09-151156.png",
        "https://i.ibb.co/CK2dF10F/Capture-d-cran-2026-12-09-151212.png", 
      ],
      Kaki :[
        "https://i.ibb.co/QjCdxSPJ/Capture-d-cran-2026-12-09-151335.png",
        "https://i.ibb.co/99tY1q4x/Capture-d-cran-2026-12-09-151351.png",
      ],
      Noir:[
       "https://i.ibb.co/5gXBWjMQ/Capture-d-cran-2026-12-09-151715.png",
       "https://i.ibb.co/XZdZrbDW/Capture-d-cran-2026-12-09-151740.png",
      ],
        

    },
    tailles: ["36", "37", "38", "39", "40"],
    commentaires: [
      { nom: "Meryem", note: 5, texte: "Très élégants et magnifiques." }
    ]
  },
  {
    id: 18,
    nom: "Sandales Femme",
    prix: 279,
    categorie: "Femme",
    sousCategorie: "Sandales",
    image: "https://i.ibb.co/bRQCgcdh/Capture-d-cran-2026-12-10-153148.png",
    description: "Sandales légères et confortables pour l'été.",
    couleurs: [ "Beige","Blanc", "Noir"],
    imagesCouleurs:{
    Beige:[
        "https://i.ibb.co/bRQCgcdh/Capture-d-cran-2026-12-10-153148.png",
        "https://i.ibb.co/zhy73rw5/Capture-d-cran-2026-12-10-153212.png"
    ],
     Blanc:[  
    "https://i.ibb.co/whJqCN6p/Capture-d-cran-2026-12-10-153743.png",
    "https://i.ibb.co/F4FrDwWT/Capture-d-cran-2026-12-10-153803.png",
    ],
    Noir:[
        "https://i.ibb.co/tpQpc3qX/Capture-d-cran-2026-12-10-153847.png",
        "https://i.ibb.co/L2tXGhW/Capture-d-cran-2026-12-10-153904.png",
    ],
    },
    tailles: ["36", "37", "38", "39", "40"],
    commentaires: [
      { nom: "Nour", note: 4, texte: "Très jolies sandales." }
    ]
  },
  {
    id: 19,
    nom: "Bottines Femme",
    prix: 499,
    categorie: "Femme",
    sousCategorie: "Bottines",
    image: "https://i.ibb.co/23KmD7ny/Capture-d-cran-2026-12-10-143607.png",
    description: "Bottines modernes pour un look tendance.",
    couleurs: ["Blanc"],
    imagesCouleurs:{
     Blanc:[
       "https://i.ibb.co/23KmD7ny/Capture-d-cran-2026-12-10-143607.png",
       "https://i.ibb.co/d0PKkqx0/Capture-d-cran-2026-12-10-143620.png",
       "https://i.ibb.co/bjKFM6ZC/Capture-d-cran-2026-12-10-143636.png",
     ]
    },
    tailles: ["36", "37", "38", "39", "40"],
    commentaires: [
      { nom: "Lina", note: 5, texte: "Très belles bottines." }
    ]
  },

  // =========================
  // FEMME - ACCESSOIRES ET BIJOUX
  // =========================
  {
    id: 20,
    nom: "Lunettes de Soleil",
    prix: 179,
    categorie: "Femme",
    sousCategorie: "Accessoires",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    description: "Lunettes de soleil pour compléter votre style.",
    couleurs: ["Noir", "Marron", "Doré"],
    tailles: [],
    commentaires: [
      { nom: "Aya", note: 5, texte: "Très jolies lunettes." }
    ]
  },
  {
    id: 21,
    nom: "Bijoux Élégants",
    prix: 149,
    categorie: "Femme",
    sousCategorie: "Bijoux",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600",
    description: "Accessoires élégants pour une touche raffinée.",
    couleurs: ["Doré", "Argenté", "Rose Gold"],
    tailles: [],
    commentaires: [
      { nom: "Salma", note: 5, texte: "Très beaux accessoires." }
    ]
  },

  // =========================
  // HOMME
  // =========================
  {
    id: 5,
    nom: "T-shirt Homme",
    prix: 129,
    categorie: "Homme",
    sousCategorie: "T-shirts",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    description: "T-shirt simple et confortable.",
    couleurs: ["Noir", "Blanc", "Gris", "Bleu"],
    tailles: ["S", "M", "L", "XL", "XXL"],
    commentaires: [
      { nom: "Yassine", note: 5, texte: "Bonne qualité." }
    ]
  },
  {
    id: 6,
    nom: "Chemise Homme",
    prix: 229,
    categorie: "Homme",
    sousCategorie: "Chemises",
    image: "https://i.ibb.co/Hfsy94tM/Capture-d-cran-2026-12-10-230442.png",
    description: "Chemise élégante pour homme.",
    couleurs: ["Rouge", "Gris", "Blanc"],
    imagesCouleurs:{
       Rouge:[
        "https://i.ibb.co/Hfsy94tM/Capture-d-cran-2026-12-10-230442.png",
        "https://i.ibb.co/FbQGSsHP/Capture-d-cran-2026-12-10-230457.png",
       ],
       Gris:[
        "https://i.ibb.co/9m7T5T9b/Capture-d-cran-2026-12-10-230846.png",
        "https://i.ibb.co/HLWChcsW/Capture-d-cran-2026-12-10-231809.png",
       ],
       Blanc :[
        "https://i.ibb.co/6RTt253Y/Capture-d-cran-2026-12-10-231044.png",
        "https://i.ibb.co/Y4DZ47P6/Capture-d-cran-2026-12-10-231539.png",
       ],
    },
    tailles: ["S", "M", "L", "XL"],
    commentaires: [
      { nom: "Adam", note: 5, texte: "Très belle chemise." }
    ]
  },
  {
    id: 7,
    nom: "Veste Homme",
    prix: 499,
    categorie: "Homme",
    sousCategorie: "Vestes",
    image: "https://i.ibb.co/0RY87QVf/Capture-d-cran-2026-12-10-160707.png",
    description: "Veste moderne pour homme.",
    couleurs: ["Marron"],
    imagesCouleures:{
      Marron:[
        "https://i.ibb.co/0RY87QVf/Capture-d-cran-2026-12-10-160707.png",
      ],
    },
    tailles: ["M", "L", "XL", "XXL"],
    commentaires: [
      { nom: "Omar", note: 4, texte: "Très bonne veste." }
    ]
  },
  {
    id: 8,
    nom: "Sneakers Homme",
    prix: 449,
    categorie: "Homme",
    sousCategorie: "Chaussures",
    image: "https://i.ibb.co/WpxY9Knk/Capture-d-cran-2026-12-10-155520.png",
    description: "Sneakers pour un style sportif.",
    couleurs: ["Noir"],
    imagesCouleures:{
        Noir:[
     "https://i.ibb.co/WpxY9Knk/Capture-d-cran-2026-12-10-155520.png",
     ],
    },
    tailles: ["40", "41", "42", "43", "44"],
    commentaires: [
      { nom: "Amine", note: 5, texte: "Très confortables." }
    ]
  },
  {
    id: 9,
    nom: "Sneakers Homme",
    prix: 399,
    categorie: "Homme",
    sousCategorie: "Chaussures",
    image: "https://i.ibb.co/1JY8S5St/Capture-d-cran-2026-12-10-160213.png",
    description: "Sneakers pour un style sportif.",
    couleurs: [" Marron"],
    imagesCouleures:{
     Marron :[
        "https://i.ibb.co/1JY8S5St/Capture-d-cran-2026-12-10-160213.png"
     ]
    },
    tailles: ["40", "41", "42", "43", "44"],
    commentaires: [
      { nom: "Amine", note: 5, texte: "Très confortables." }
    ]
  },

  // =========================
  // ELECTRONIQUE
  // =========================
  {
    id: 9,
    nom: "Smartphone",
    prix: 2499,
    categorie: "Électronique",
    sousCategorie: "Téléphones",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
    description: "Smartphone moderne et performant.",
    couleurs: ["Noir", "Blanc", "Bleu"],
    tailles: [],
    commentaires: [
      { nom: "Mehdi", note: 5, texte: "Très bon téléphone." }
    ]
  },
  {
    id: 10,
    nom: "Casque Bluetooth",
    prix: 399,
    categorie: "Électronique",
    sousCategorie: "Écouteurs",
    image: "https://i.ibb.co/NdT446dP/Capture-d-cran-2026-12-10-003552.png",
    description: "Casque audio sans fil.",
    couleurs: ["Noir", "Blanc", "Gris"],
    tailles: [],
    commentaires: [
      { nom: "Adam", note: 4, texte: "Son de bonne qualité." }
    ]
  },
  {
    id: 11,
    nom: "Montre Connectée",
    prix: 599,
    categorie: "Électronique",
    sousCategorie: "Montres",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    description: "Montre connectée avec plusieurs fonctionnalités.",
    couleurs: ["Noir", "Argenté", "Rose"],
    tailles: [],
    commentaires: [
      { nom: "Sara", note: 5, texte: "Très pratique et jolie." }
    ]
  },
  {
    id: 12,
    nom: "Ordinateur Portable",
    prix: 6499,
    categorie: "Électronique",
    sousCategorie: "Ordinateurs",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
    description: "Ordinateur portable pour le travail et les études.",
    couleurs: ["Gris"],
    imagesCouleurs:{
     Gris:[
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
     ]

    },
    tailles: [],
    commentaires: [
      { nom: "Youssef", note: 5, texte: "Très bon ordinateur." }
    ]
  }
];

export default produits;
