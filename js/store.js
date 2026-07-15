const STORAGE_KEY = "royalPerfumeProducts";

const defaultProducts = [
  {
    id: 1,
    name: "مسك عود",
    category: "unisex",
    price: 35,
    desc: "A warm blend of oud, amber and soft musk.",
    image: "https://images.pexels.com/photos/12402366/pexels-photo-12402366.jpeg"
  },
  {
    id: 2,
    name: "Miss Dior",
    category: "women",
    price: 120,
    desc: "A blush of pink peony wrapped in soft rose petals.",
    image: "https://images.pexels.com/photos/13662407/pexels-photo-13662407.jpeg"
  },
  {
    id: 3,
    name: "Sauvage Dior",
    category: "men",
    price: 135,
    desc: "A fresh burst of bergamot with bold woody depth.",
    image: "https://images.pexels.com/photos/33376721/pexels-photo-33376721.jpeg"
  },
  {
    id: 4,
    name: "YSL",
    category: "women",
    price: 110,
    desc: "A sleek blend of black orchid and warm vanilla musk.",
    image: "https://images.pexels.com/photos/29899586/pexels-photo-29899586.jpeg"
  },
  {
    id: 5,
    name: "Strong With You",
    category: "men",
    price: 150,
    desc: "Coffee, lavender and cedarwood in a bold statement.",
    image: "https://images.pexels.com/photos/7472986/pexels-photo-7472986.jpeg"
  },
  {
    id: 6,
    name: "Prada",
    category: "women",
    price: 115,
    desc: "Iris petals layered over soft powdery amber.",
    image: "https://images.pexels.com/photos/28786299/pexels-photo-28786299.jpeg"
  },
  {
    id: 7,
    name: "Sandalwood Reserve",
    category: "men",
    price: 140,
    desc: "Creamy sandalwood layered with dry spice.",
    image: "https://images.unsplash.com/photo-1739190940453-20900e9d18fb?auto=format&fit=crop&w=600&q=80&sat=-20"
  },
  {
    id: 8,
    name: "مجموعة شانيل",
    category: "gift",
    price: 180,
    desc: "A curated pairing of Chanel's most iconic signature scents.",
    image: "https://images.pexels.com/photos/20899863/pexels-photo-20899863.jpeg"
  }
];

const categoryLabels = {
  men: "Men",
  women: "Women",
  unisex: "Unisex",
  gift: "Gift Set"
};

function getCategoryLabel(category) {
  return categoryLabels[category] || category;
}

function getProducts() {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProducts));
    return [...defaultProducts];
  }

  return JSON.parse(stored);
}

function saveProducts(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

function getNextProductId(products) {
  return products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
}
