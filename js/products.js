// Collection de démonstration : modèles disponibles par catégorie.
// Remplacez les photos dans images/products/ en gardant les noms indiqués.
const defaultProducts = [
  {
    "id": 1,
    "name": "Fergani doré",
    "category": "Fergani",
    "salePrice": 42000,
    "rentPrice": 8000,
    "mode": "both",
    "stock": 2,
    "image": "images/products/fergani-1.jpg",
    "description": "Une création inspirée du patrimoine constantinois, avec des finitions raffinées."
  },
  {
    "id": 2,
    "name": "Fergani bordeaux",
    "category": "Fergani",
    "salePrice": 43500,
    "rentPrice": 8500,
    "mode": "both",
    "stock": 1,
    "image": "images/products/fergani-2.jpg",
    "description": "Une création inspirée du patrimoine constantinois, avec des finitions raffinées."
  },
  {
    "id": 3,
    "name": "Fergani émeraude",
    "category": "Fergani",
    "salePrice": 45000,
    "rentPrice": 9000,
    "mode": "both",
    "stock": 2,
    "image": "images/products/fergani-3.jpg",
    "description": "Une création inspirée du patrimoine constantinois, avec des finitions raffinées."
  },
  {
    "id": 4,
    "name": "Fergani ivoire",
    "category": "Fergani",
    "salePrice": 46500,
    "rentPrice": 9500,
    "mode": "both",
    "stock": 1,
    "image": "images/products/fergani-4.jpg",
    "description": "Une création inspirée du patrimoine constantinois, avec des finitions raffinées."
  },
  {
    "id": 5,
    "name": "Fergani moderne",
    "category": "Fergani",
    "salePrice": 48000,
    "rentPrice": 10000,
    "mode": "both",
    "stock": 2,
    "image": "images/products/fergani-5.jpg",
    "description": "Une création inspirée du patrimoine constantinois, avec des finitions raffinées."
  },
  {
    "id": 6,
    "name": "Karakou noir et or",
    "category": "Karakou",
    "salePrice": 30000,
    "rentPrice": 6500,
    "mode": "both",
    "stock": 2,
    "image": "images/products/karakou-1.jpg",
    "description": "Un modèle élégant avec broderies délicates pour vos plus belles occasions."
  },
  {
    "id": 7,
    "name": "Karakou bordeaux",
    "category": "Karakou",
    "salePrice": 31500,
    "rentPrice": 7000,
    "mode": "both",
    "stock": 1,
    "image": "images/products/karakou-2.jpg",
    "description": "Un modèle élégant avec broderies délicates pour vos plus belles occasions."
  },
  {
    "id": 8,
    "name": "Karakou bleu nuit",
    "category": "Karakou",
    "salePrice": 33000,
    "rentPrice": 7500,
    "mode": "both",
    "stock": 2,
    "image": "images/products/karakou-3.jpg",
    "description": "Un modèle élégant avec broderies délicates pour vos plus belles occasions."
  },
  {
    "id": 9,
    "name": "Karakou vert émeraude",
    "category": "Karakou",
    "salePrice": 34500,
    "rentPrice": 8000,
    "mode": "both",
    "stock": 1,
    "image": "images/products/karakou-4.jpg",
    "description": "Un modèle élégant avec broderies délicates pour vos plus belles occasions."
  },
  {
    "id": 10,
    "name": "Karakou champagne",
    "category": "Karakou",
    "salePrice": 36000,
    "rentPrice": 8500,
    "mode": "both",
    "stock": 2,
    "image": "images/products/karakou-5.jpg",
    "description": "Un modèle élégant avec broderies délicates pour vos plus belles occasions."
  },
  {
    "id": 11,
    "name": "Caftan ivoire",
    "category": "Caftan",
    "salePrice": 48000,
    "rentPrice": 9000,
    "mode": "both",
    "stock": 2,
    "image": "images/products/caftan-1.jpg",
    "description": "Une pièce majestueuse pour une allure lumineuse et distinguée."
  },
  {
    "id": 12,
    "name": "Caftan royal",
    "category": "Caftan",
    "salePrice": 49500,
    "rentPrice": 9500,
    "mode": "both",
    "stock": 1,
    "image": "images/products/caftan-2.jpg",
    "description": "Une pièce majestueuse pour une allure lumineuse et distinguée."
  },
  {
    "id": 13,
    "name": "Caftan rose poudré",
    "category": "Caftan",
    "salePrice": 51000,
    "rentPrice": 10000,
    "mode": "both",
    "stock": 2,
    "image": "images/products/caftan-3.jpg",
    "description": "Une pièce majestueuse pour une allure lumineuse et distinguée."
  },
  {
    "id": 14,
    "name": "Caftan bleu",
    "category": "Caftan",
    "salePrice": 52500,
    "rentPrice": 10500,
    "mode": "both",
    "stock": 1,
    "image": "images/products/caftan-4.jpg",
    "description": "Une pièce majestueuse pour une allure lumineuse et distinguée."
  },
  {
    "id": 15,
    "name": "Caftan vert",
    "category": "Caftan",
    "salePrice": 54000,
    "rentPrice": 11000,
    "mode": "both",
    "stock": 2,
    "image": "images/products/caftan-5.jpg",
    "description": "Une pièce majestueuse pour une allure lumineuse et distinguée."
  },
  {
    "id": 16,
    "name": "Tenue chaouie rouge",
    "category": "Chaoui",
    "salePrice": 38000,
    "rentPrice": 7500,
    "mode": "both",
    "stock": 2,
    "image": "images/products/chaoui-1.jpg",
    "description": "Une tenue qui célèbre les couleurs et les motifs du patrimoine chaoui."
  },
  {
    "id": 17,
    "name": "Tenue chaouie noire",
    "category": "Chaoui",
    "salePrice": 39500,
    "rentPrice": 8000,
    "mode": "both",
    "stock": 1,
    "image": "images/products/chaoui-2.jpg",
    "description": "Une tenue qui célèbre les couleurs et les motifs du patrimoine chaoui."
  },
  {
    "id": 21,
    "name": "Robe kabyle rouge",
    "category": "Kabyle",
    "salePrice": 25000,
    "rentPrice": 5500,
    "mode": "both",
    "stock": 2,
    "image": "images/products/kabyle-1.jpg",
    "description": "Une robe festive inspirée de la tradition et de ses couleurs."
  },
  {
    "id": 22,
    "name": "Robe kabyle jaune",
    "category": "Kabyle",
    "salePrice": 26500,
    "rentPrice": 6000,
    "mode": "both",
    "stock": 1,
    "image": "images/products/kabyle-2.jpg",
    "description": "Une robe festive inspirée de la tradition et de ses couleurs."
  },
  {
    "id": 26,
    "name": "Mansouria élégante",
    "category": "Mansouria",
    "salePrice": 34000,
    "rentPrice": 7000,
    "mode": "both",
    "stock": 2,
    "image": "images/products/mansouria-1.jpg",
    "description": "Une tenue traditionnelle au style noble et intemporel."
  },
  {
    "id": 27,
    "name": "Mansouria dorée",
    "category": "Mansouria",
    "salePrice": 35500,
    "rentPrice": 7500,
    "mode": "both",
    "stock": 1,
    "image": "images/products/mansouria-2.jpg",
    "description": "Une tenue traditionnelle au style noble et intemporel."
  },
  {
    "id": 31,
    "name": "Blouza traditionnelle",
    "category": "Blouza",
    "salePrice": 20000,
    "rentPrice": 4500,
    "mode": "both",
    "stock": 2,
    "image": "images/products/blouza-1.jpg",
    "description": "Une tenue délicate, idéale pour vos fêtes et cérémonies."
  },
  {
    "id": 32,
    "name": "Blouza oranaise",
    "category": "Blouza",
    "salePrice": 21500,
    "rentPrice": 5000,
    "mode": "both",
    "stock": 1,
    "image": "images/products/blouza-2.jpg",
    "description": "Une tenue délicate, idéale pour vos fêtes et cérémonies."
  }
];
