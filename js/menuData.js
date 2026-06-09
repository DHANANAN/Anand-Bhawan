// ============================================================
//  Anand Bhawan — menu data
//  `model` maps to a builder in dishModels.js
// ============================================================

export const CATEGORIES = ['All', 'Tiffins', 'Dosas', 'Rice', 'Milkshakes', 'Beverages'];

export const MENU = [
  // ---- Tiffins ----
  { id:'idli',      name:'Idli',            cat:'Tiffins',   price:60,  emoji:'🍥',
    desc:'Steamed rice-and-lentil cakes, soft as clouds.', tag:'Steamed · 2 pcs', model:'idli' },
  { id:'vada',      name:'Medu Vada',       cat:'Tiffins',   price:70,  emoji:'🍩',
    desc:'Crisp golden lentil donuts, fluffy inside.', tag:'Fried · 2 pcs', model:'vada' },
  { id:'idlivada',  name:'Idli Vada Combo', cat:'Tiffins',   price:95,  emoji:'🍱',
    desc:'The classic pairing with sambar & chutney.', tag:'Combo', model:'idli' },
  { id:'pongal',    name:'Ven Pongal',      cat:'Tiffins',   price:85,  emoji:'🍚',
    desc:'Creamy rice-moong dal with pepper & ghee.', tag:'Comfort', model:'sambar' },
  { id:'upma',      name:'Rava Upma',       cat:'Tiffins',   price:75,  emoji:'🥣',
    desc:'Tempered semolina with cashews & curry leaf.', tag:'Light', model:'sambar' },

  // ---- Dosas ----
  { id:'plaindosa', name:'Plain Dosa',      cat:'Dosas',     price:80,  emoji:'🫓',
    desc:'Thin, lacy & crisp — straight off the tava.', tag:'Crisp', model:'dosa' },
  { id:'masala',    name:'Masala Dosa',     cat:'Dosas',     price:110, emoji:'🌯',
    desc:'Golden dosa wrapped around spiced potato.', tag:'Bestseller', model:'dosa' },
  { id:'ghee',      name:'Ghee Roast Dosa', cat:'Dosas',     price:130, emoji:'🧈',
    desc:'Extra-crisp dosa roasted in pure ghee.', tag:'Rich', model:'dosa' },
  { id:'uttapam',   name:'Onion Uttapam',   cat:'Dosas',     price:100, emoji:'🍕',
    desc:'Thick pancake topped with onion & chilli.', tag:'Fluffy', model:'uttapam' },
  { id:'paperdosa', name:'Paper Dosa',      cat:'Dosas',     price:120, emoji:'📜',
    desc:'A crackly, two-foot-long showstopper.', tag:'XL', model:'dosa' },

  // ---- Rice / Sides ----
  { id:'sambar',    name:'Sambar Bowl',     cat:'Rice',      price:50,  emoji:'🍲',
    desc:'Slow-simmered lentils, veg & tamarind.', tag:'Side', model:'sambar' },
  { id:'currybowl', name:'Bisi Bele Bath',  cat:'Rice',      price:120, emoji:'🍛',
    desc:'Spiced rice-lentil one-pot, Karnataka style.', tag:'Hearty', model:'sambar' },
  { id:'curd',      name:'Curd Rice',       cat:'Rice',      price:90,  emoji:'🍚',
    desc:'Cooling yoghurt rice with a crackling tempering.', tag:'Cooling', model:'idli' },

  // ---- Milkshakes ----
  { id:'mango',     name:'Mango Milkshake', cat:'Milkshakes',price:120, emoji:'🥭',
    desc:'Thick Alphonso shake, crowned with cream.', tag:'Seasonal', model:'shake_mango' },
  { id:'choco',     name:'Chocolate Shake', cat:'Milkshakes',price:130, emoji:'🍫',
    desc:'Rich cocoa shake with chocolate drizzle.', tag:'Indulgent', model:'shake_choco' },
  { id:'straw',     name:'Strawberry Shake',cat:'Milkshakes',price:130, emoji:'🍓',
    desc:'Fresh strawberries blended creamy & pink.', tag:'Fruity', model:'shake_straw' },
  { id:'rose',      name:'Rose Falooda',    cat:'Milkshakes',price:140, emoji:'🌹',
    desc:'Rose milk, vermicelli, basil seeds & jelly.', tag:'Classic', model:'shake_rose' },

  // ---- Beverages ----
  { id:'filter',    name:'Filter Coffee',   cat:'Beverages', price:40,  emoji:'☕',
    desc:'Decoction-brewed & frothed in a steel tumbler.', tag:'Hot', model:'coffee' },
  { id:'masalatea', name:'Masala Chai',     cat:'Beverages', price:35,  emoji:'🫖',
    desc:'Spiced milk tea, brewed strong.', tag:'Hot', model:'coffee' },
  { id:'buttermilk',name:'Spiced Buttermilk',cat:'Beverages',price:45, emoji:'🥛',
    desc:'Chilled chaas with ginger, chilli & curry leaf.', tag:'Cooling', model:'shake_straw' },
];
