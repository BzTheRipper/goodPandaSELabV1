// Made-up data copied from the Figma customer screens. Nothing here comes from the backend.

const home = "/figma/home";
const list = "/figma/list";
const rest = "/figma/restaurant";
const cart = "/figma/cart";

// Home page: category buttons and "Popular Meals" cards.
export const categories = [
  { name: "Pizza", emoji: "🍕" },
  { name: "Burger", emoji: "🍔" },
  { name: "Drinks", emoji: "🥤" },
  { name: "Sushi", emoji: "🍣" },
  { name: "Chicken", emoji: "🍗" },
];

export const popularMeals = [
  { id: "meal-chicken-pizza", name: "Chicken Pizza", price: 13.99, time: "20-30 min", rating: "4.5", image: `${home}/chicken-pizza.png`, favorite: false, desc: "Med 12\", Hand-tossed, Jalapeños" },
  { id: "meal-chicken-burger", name: "Chicken Burger", price: 8.5, time: "15-20 min", rating: "4.0", image: `${home}/chicken-burger.png`, favorite: true, desc: "Crispy chicken, house sauce" },
  { id: "meal-lemonade", name: "Lemonade / Drinks", price: 4.2, time: "10 min", rating: "4.5", image: `${home}/lemonade.png`, favorite: true, desc: "Fresh mint lemonade" },
  { id: "meal-veg-burger", name: "Vegetable Burger", price: 7.8, time: "15-20 min", rating: "3.0", image: `${home}/vegetable-burger.png`, favorite: true, desc: "Grilled veg patty, greens" },
];

// Restaurant list: filter chips and the six restaurant cards.
export const filterChips = [
  { name: "All", icon: `${list}/chip-all.svg`, w: 10, h: 13.333 },
  { name: "Pizza & Italian", icon: `${list}/chip-pizza.svg`, w: 13.333, h: 12.667 },
  { name: "Burgers & Grill", icon: `${list}/chip-burgers.svg`, w: 13.333, h: 12 },
  { name: "Asian", icon: `${list}/chip-asian.svg`, w: 13.333, h: 13.333 },
  { name: "Healthy & Bowls", icon: `${list}/chip-healthy.svg`, w: 11.33, h: 11.328 },
  { name: "Dessert", icon: `${list}/chip-dessert.svg`, w: 14.667, h: 9.333 },
];

export const restaurants = [
  { id: "artisan-pizza-lab", name: "Artisan Pizza Lab", tags: "Pizza & Italian • Woodfired Specialists", chip: "Pizza & Italian", image: `${list}/artisan-pizza-lab.png`, badge: { text: "Free Delivery over $25", color: "#006948" }, time: "20–30 min", rating: "4.8 (420+)", fee: "$1.99 delivery fee", price: "$$ • Popular" },
  { id: "burger-foundry", name: "Burger Foundry & Co.", tags: "Gourmet Burgers & Fries • Handcrafted Sauces", chip: "Burgers & Grill", image: `${list}/burger-foundry.png`, badge: { text: "Staff Pick", color: "#825100" }, time: "15–25 min", rating: "4.9 (850+)", fee: "$0.99 delivery fee", price: "$$ • Trending" },
  { id: "tokyo-robata", name: "Tokyo Robata & Bowls", tags: "Japanese & Asian • Yakitori • Rice Bowls", chip: "Asian", image: `${list}/tokyo-robata.png`, badge: { text: "Authentic Asian", color: "#565e74" }, time: "25–35 min", rating: "4.7 (310+)", fee: "$2.49 delivery fee", price: "$$$ • Robata", tallImage: true },
  { id: "pastificio-bella", name: "Pastificio Bella", tags: "Fresh Italian Pasta • Handmade daily • Risotto", chip: "Pizza & Italian", image: `${list}/pastificio-bella.png`, time: "20–30 min", rating: "4.8 (190+)", fee: "$1.49 delivery fee", price: "$$ • Artisanal", tallImage: true },
  { id: "green-bowl-kitchen", name: "Green Bowl Kitchen", tags: "Organic Salads & Bowls • Vegan Friendly • Smoothies", chip: "Healthy & Bowls", image: `${list}/green-bowl-kitchen.png`, badge: { text: "Free Delivery", color: "#00855d" }, time: "15–20 min", rating: "4.9 (640+)", fee: "Free delivery", freeDelivery: true, price: "$ • Healthy" },
  { id: "crispy-wing-station", name: "Crispy Wing Station", tags: "Wings & Sides • 12 Signature House Glazes", chip: "Burgers & Grill", image: `${list}/crispy-wing-station.png`, time: "20–30 min", rating: "4.6 (510+)", fee: "$1.99 delivery fee", price: "$$ • Late Night" },
];

// Restaurant page: menu tabs and dishes (only Artisan Pizza Lab is designed in Figma).
export const menuTabs = ["Popular Items", "Pizzas", "Pastas & Sides", "Beverages"];

export const menu = [
  { id: "pepperoni-pizza", name: "Artisanal Pepperoni Pizza", desc: "Hand-crushed San Marzano tomatoes, fresh buffalo mozzarella, aged spicy beef pepperoni, fresh sweet basil.", price: 18.5, image: `${rest}/pepperoni-pizza.png`, tab: "Pizzas", badge: "Chef's Pick" },
  { id: "chicken-pizza", name: "Chicken Pizza", desc: "Med 12\", Hand-tossed, Jalapeños", extra: "+ Extra Cheese", price: 18.74, image: `${rest}/chicken-pizza.png`, tab: "Pizzas", tallImage: true },
  { id: "truffle-fettuccine", name: "Creamy Truffle Fettuccine", desc: "Fresh extruded tagliatelle, aromatic white truffle cream reduction, aged 24-month shaved parmigiano.", price: 16, image: `${rest}/truffle-fettuccine.png`, tab: "Pastas & Sides" },
  { id: "french-fries", name: "Golden Crisp French Fries", desc: "Double-cooked russet potatoes, toasted rosemary sea salt, house-made creamy garlic truffle aioli dip.", price: 5.5, image: `${rest}/french-fries.png`, tab: "Pastas & Sides", tallImage: true },
  { id: "san-pellegrino", name: "San Pellegrino Sparkling", desc: "Imported sparkling citrus beverage. Choice of Sicilian Aranciata or sun-ripened Blood Orange.", price: 3.5, tab: "Beverages", drink: true },
];

// Cart page: the item the Figma cart starts with, and the "Popular Recommendations".
export const startingCart = [
  { id: "cart-chicken-pizza", name: "Chicken pizza", desc: "Wood-Fired Crust • Truffle Drizzle • Chilled 4°C Cryo Pod • 420g Payload", price: 16.5, image: `${cart}/chicken-pizza.png`, qty: 1 },
];

export const recommendations = [
  { id: "rec-chicken-burger", name: "Chickent Berger", type: "HOT-PAYLOAD", station: "ROBATA", line: "Robata Grill • Heated 65°C Pod", price: 28.5, temp: "65°C", cold: false, image: `${cart}/chicken-burger.png`, feature: "Thermal Seal", featureIcon: `${cart}/flame.svg`, iw: 10, ih: 11.875 },
  { id: "rec-chicken-pizza", name: "Chicken pizza", type: "CHILLED-BAY", station: "SUSHI BAR", line: "Sushi Bar • Chilled 4°C Pod", price: 16.5, temp: "4°C", cold: true, image: `${cart}/chicken-pizza-small.png`, feature: "Cryo Pack", featureIcon: `${cart}/snowflake.svg`, iw: 12.5, ih: 12.5 },
  { id: "rec-ramen", name: "Truffle Tonkotsu Ramen", type: "SEAL-LOCK", station: "NOODLES", line: "Noodle Line • Spill-Safe Pod", price: 19, temp: "82°C", cold: false, image: `${cart}/tonkotsu-ramen.png`, feature: "Gimbal Stabilized", featureIcon: `${cart}/gimbal.svg`, iw: 12.5, ih: 8.844, wideImage: true },
  { id: "rec-robata-box", name: "Sakura Robata Box", type: "HOT-PAYLOAD", station: "STATION A", line: "Station A • Heated Pod", price: 24, temp: "60°C", cold: false, image: `${cart}/sakura-robata-box.png`, feature: "Thermal Seal", featureIcon: `${cart}/flame.svg`, iw: 10, ih: 11.875, wideImage: true },
];

// Checkout page: the three delivery speeds.
export const deliverySpeeds = [
  { id: "lightning", label: "LIGHTNING", time: "15 mins", note: "Fastest direct drop", fee: 2.99 },
  { id: "priority", label: "PRIORITY", time: "20 mins", note: "Recommended speed", fee: 1.99 },
  { id: "standard", label: "STANDARD", time: "25 mins", note: "Eco-friendly dispatch", fee: 0 },
];

// Shows a number as a dollar price, like the design: 18.5 -> "$18.50".
export function money(amount) {
  return `$${amount.toFixed(2)}`;
}
