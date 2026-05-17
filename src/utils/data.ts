export const DEFAULT_DATA = {
  name: "KALETA",
  tagline: "Derrière le masque, une expérience.",
  whatsapp: "22890000000",
  address: "Quartier Administratif, Lomé, Togo",
  hours: {
    "Lundi": "Fermé",
    "Mardi": "19:00 - 00:00",
    "Mercredi": "19:00 - 00:00",
    "Jeudi": "19:00 - 00:00",
    "Vendredi": "19:00 - 02:00",
    "Samedi": "19:00 - 02:00",
    "Dimanche": "19:00 - 00:00"
  },
  instagram: "https://instagram.com/kaletalome",
  tiktok: "https://tiktok.com/@kaletalome",
  categories: ["Grillades", "Spécialités", "Poissons", "Accompagnements", "Boissons", "Cocktails", "Desserts"],
  items: [
    { id: "1", name: "Poulet braisé Kaleta", category: "Grillades", description: "Marinade secrète, braise lente, fumée visible", price: 4500, available: true, popular: true, spicy: false, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800" },
    { id: "2", name: "Côtes de porc grillées", category: "Grillades", description: "Fondantes, sauce piquante maison", price: 5500, available: true, popular: true, spicy: true, image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800" },
    { id: "3", name: "Poisson braisé entier", category: "Poissons", description: "Tilapia ou capitaine du jour, accompagnements", price: 6000, available: true, popular: false, spicy: false, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800" },
    { id: "4", name: "Cocktail Masque", category: "Cocktails", description: "Signature Kaleta, bronze et épices", price: 2500, available: true, popular: true, spicy: false, image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800" },
    { id: "5", name: "Frites maison", category: "Accompagnements", description: "Croustillantes, sel rose", price: 1500, available: true, popular: false, spicy: false, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=800" },
    { id: "6", name: "Jus de gingembre frais", category: "Boissons", description: "Maison, piquant naturel", price: 1200, available: true, popular: true, spicy: false, image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800" }
  ]
};


export function getRestaurantData() {
  const data = localStorage.getItem("kaleta_restaurant_data");
  if (data) {
    try {
      const parsed = JSON.parse(data);
      let needsSave = false;
      
      // Ensure categories exist
      if (!parsed.categories || parsed.categories.length === 0) {
        parsed.categories = DEFAULT_DATA.categories;
        needsSave = true;
      }
      
      // Ensure items exist and repair their images
      if (!parsed.items || parsed.items.length === 0) {
        parsed.items = DEFAULT_DATA.items;
        needsSave = true;
      } else {
        parsed.items = parsed.items.map((item: any) => {
          const defaultItem = DEFAULT_DATA.items.find(d => String(d.id) === String(item.id) || d.name === item.name);
          const isBrokenUrl = item.image && (
                               item.image.includes('photo-1544025162-8315ea07f440') ||
                               item.image.includes('photo-1576107232684-1279f3908594') ||
                               item.image.includes('photo-1622597467836-f38240662f55')
                             );
          const isDummyUrl = !item.image || 
                             item.image.includes('[URL') || 
                             item.image.includes('unsplash.com/photo-placeholder') ||
                             item.image.trim() === '' ||
                             item.image === '[URL]' ||
                             item.image === '[URL Unsplash]' ||
                             isBrokenUrl;
          
          if (isDummyUrl) {
            needsSave = true;
            if (defaultItem) {
              item.image = defaultItem.image;
            } else {
              // Generic high-quality food image fallback
              item.image = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800";
            }
          }
          return item;
        });
      }
      
      if (needsSave) {
        localStorage.setItem("kaleta_restaurant_data", JSON.stringify(parsed));
      }
      return parsed;
    } catch (e) {
      console.error("Error parsing restaurant data, resetting to default:", e);
      localStorage.setItem("kaleta_restaurant_data", JSON.stringify(DEFAULT_DATA));
      return DEFAULT_DATA;
    }
  }
  
  // Initialize localStorage if it's empty
  localStorage.setItem("kaleta_restaurant_data", JSON.stringify(DEFAULT_DATA));
  return DEFAULT_DATA;
}

export function saveRestaurantData(data: any) {
  localStorage.setItem("kaleta_restaurant_data", JSON.stringify(data));
}

