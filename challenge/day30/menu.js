/*
  Umami22 — the menu ("La carta")
  ------------------------------------------------------------
  Edit this file to change what the menu shows. Nothing else needs touching.

  • price: a number in euros (e.g. 9.5). The site formats it: "9,50 €" in Spanish, "€9.50" in English.
  • from: true            → shows "from" / "desde" before the price
  • tags: ["v","vg","gf"] → vegetarian, vegan, gluten-free (shown as small badges)
  • desc is optional.
  • sample: true          → shows a small "Sample menu" note. Set to false once the real menu and prices are in.
*/
window.U22_MENU = {
  sample: true,
  categories: [
    {
      id: "coffee", en: "Coffee", es: "Café",
      items: [
        { en: "Espresso", es: "Espresso", price: 1.6 },
        { en: "Cortado", es: "Cortado", price: 1.8 },
        { en: "Americano", es: "Americano", price: 1.9 },
        { en: "Café con leche", es: "Café con leche", price: 2.0 },
        { en: "Cappuccino", es: "Capuchino", price: 2.6 },
        { en: "Flat white", es: "Flat white", price: 2.9, desc: { en: "Double shot, silky milk.", es: "Doble shot, leche sedosa." } },
        { en: "Iced latte", es: "Latte con hielo", price: 3.4 },
        { en: "Iced ube latte", es: "Ube latte con hielo", price: 4.5, tags: ["v"], desc: { en: "Purple, creamy, over ice.", es: "Morado, cremoso y con hielo." } },
        { en: "Matcha latte", es: "Matcha latte", price: 4.2, tags: ["v"] },
        { en: "Chai latte", es: "Chai latte", price: 3.8, tags: ["v"] },
        { en: "Plant milk", es: "Bebida vegetal", price: 0.4, extra: true },
        { en: "Extra shot", es: "Shot extra", price: 0.8, extra: true }
      ]
    },
    {
      id: "cold", en: "Cold drinks", es: "Bebidas frías",
      items: [
        { en: "Frozen strawberry", es: "Fresa granizada", price: 4.8, tags: ["vg"], desc: { en: "Crushed red fruit over ice.", es: "Fruta roja triturada con hielo." } },
        { en: "Smoothie of the day", es: "Smoothie del día", price: 5.5, tags: ["v"] },
        { en: "Fresh orange juice", es: "Zumo de naranja natural", price: 3.5, tags: ["vg","gf"] },
        { en: "Homemade lemonade", es: "Limonada casera", price: 3.8, tags: ["vg","gf"] },
        { en: "Iced tea", es: "Té helado", price: 3.2, tags: ["vg","gf"] },
        { en: "Water", es: "Agua", price: 1.8 }
      ]
    },
    {
      id: "brunch", en: "Brunch", es: "Brunch",
      items: [
        { en: "Avocado toast", es: "Tosta de aguacate", price: 9.5, tags: ["vg"], desc: { en: "Homemade bread, whipped avocado, ribboned veg, sprouts, pomegranate.", es: "Pan casero, aguacate batido, cintas de verdura, brotes y granada." } },
        { en: "Eggs Benedict", es: "Huevos Benedict", price: 11.5, desc: { en: "Poached eggs, ham, hollandaise, homemade brioche.", es: "Huevos poché, jamón, holandesa y brioche casero." } },
        { en: "Royale", es: "Royale", price: 12.9, desc: { en: "Benedict with smoked salmon.", es: "Benedict con salmón ahumado." } },
        { en: "Berry pancakes", es: "Tortitas con frutos rojos", price: 9.0, tags: ["v"], desc: { en: "Maple, mascarpone, berries.", es: "Sirope de arce, mascarpone y frutos rojos." } },
        { en: "Granola bowl", es: "Bowl de granola", price: 7.5, tags: ["v"], desc: { en: "Greek yoghurt, house granola, seasonal fruit.", es: "Yogur griego, granola casera y fruta de temporada." } },
        { en: "Toast with tomato", es: "Tostada con tomate", price: 3.5, tags: ["vg"], desc: { en: "Homemade bread, grated tomato, olive oil.", es: "Pan casero, tomate rallado y AOVE." } }
      ]
    },
    {
      id: "lunch", en: "Bowls & burgers", es: "Bowls y burgers",
      items: [
        { en: "Umami burger", es: "Umami burger", price: 13.5, desc: { en: "Beef, aged cheddar, caramelised onion, house sauce, fries.", es: "Ternera, cheddar curado, cebolla caramelizada, salsa de la casa y patatas." } },
        { en: "Veggie burger", es: "Burger vegetal", price: 12.5, tags: ["v"], desc: { en: "Plant-based patty, avocado, pickles, fries.", es: "Hamburguesa vegetal, aguacate, encurtidos y patatas." } },
        { en: "Buddha bowl", es: "Buddha bowl", price: 12.5, tags: ["vg","gf"], desc: { en: "Quinoa, roast veg, hummus, greens, seeds.", es: "Quinoa, verduras asadas, hummus, brotes y semillas." } },
        { en: "Salmon poke bowl", es: "Poke de salmón", price: 13.9, tags: ["gf"], desc: { en: "Rice, salmon, edamame, mango, sesame.", es: "Arroz, salmón, edamame, mango y sésamo." } },
        { en: "Chicken caesar wrap", es: "Wrap césar de pollo", price: 10.5, desc: { en: "Grilled chicken, cos, parmesan, caesar dressing.", es: "Pollo a la plancha, romana, parmesano y salsa césar." } },
        { en: "Seasonal salad", es: "Ensalada de temporada", price: 10.0, tags: ["v","gf"] }
      ]
    },
    {
      id: "pastry", en: "Pastry", es: "Pastelería",
      items: [
        { en: "Homemade cheesecake", es: "Tarta de queso casera", price: 5.5, tags: ["v"], desc: { en: "The one we're known for.", es: "La que nos hizo famosos." } },
        { en: "Chocolate crunch doughnut", es: "Dónut de chocolate crujiente", price: 3.8, tags: ["v"] },
        { en: "Pistachio & raspberry cookie", es: "Cookie de pistacho y frambuesa", price: 3.5, tags: ["v"] },
        { en: "Red berry pavlova", es: "Pavlova de frutos rojos", price: 6.5, tags: ["v","gf"] },
        { en: "Chocolate dome", es: "Esfera de chocolate", price: 6.9, tags: ["v"], desc: { en: "Mango coulis, raspberry, redcurrant.", es: "Coulis de mango, frambuesa y grosella." } }
      ]
    }
  ]
};
