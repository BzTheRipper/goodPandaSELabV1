// sampleData.js
// Made-up data for the Orders and Performance pages. The backend has no orders API yet,
// so these pages show this sample data. Nothing here is saved to the database.
// (The Menu page uses real data from the menu API.)

// status goes: pending -> preparing -> ready -> delivered (or cancelled)
export const sampleOrders = [
  { _id: "ord-1", code: "GP-1042", customer: "Rahim Uddin", address: "House 12, Road 5, Dhanmondi", items: [{ name: "Chicken Pizza", qty: 1, price: 650 }, { name: "Lemonade", qty: 2, price: 120 }], status: "pending", minutesAgo: 2 },
  { _id: "ord-2", code: "GP-1041", customer: "Nusrat Jahan", address: "Flat 4B, Gulshan Avenue", items: [{ name: "Chicken Burger", qty: 2, price: 320 }], status: "pending", minutesAgo: 5 },
  { _id: "ord-3", code: "GP-1040", customer: "Tanvir Ahmed", address: "Block C, Bashundhara R/A", items: [{ name: "Creamy Truffle Fettuccine", qty: 1, price: 720 }], status: "pending", minutesAgo: 7 },
  { _id: "ord-4", code: "GP-1039", customer: "Farhana Akter", address: "Road 27, Banani", items: [{ name: "Sakura Robata Box", qty: 1, price: 590 }, { name: "Lemonade", qty: 1, price: 120 }], status: "preparing", minutesAgo: 14 },
  { _id: "ord-5", code: "GP-1038", customer: "Sakib Hasan", address: "Sector 7, Uttara", items: [{ name: "Chicken Pizza", qty: 2, price: 650 }], status: "ready", minutesAgo: 22 },
  { _id: "ord-6", code: "GP-1037", customer: "Mim Chowdhury", address: "Mirpur DOHS", items: [{ name: "Chicken Burger", qty: 1, price: 320 }], status: "delivered", minutesAgo: 48 },
];

// Last 7 days, used by the Performance page.
export const sampleWeek = [
  { day: "Mon", orders: 18, revenue: 9400 },
  { day: "Tue", orders: 22, revenue: 11800 },
  { day: "Wed", orders: 15, revenue: 7900 },
  { day: "Thu", orders: 27, revenue: 14600 },
  { day: "Fri", orders: 34, revenue: 19200 },
  { day: "Sat", orders: 31, revenue: 17100 },
  { day: "Sun", orders: 24, revenue: 12500 },
];

export const sampleTopDishes = [
  { name: "Chicken Pizza", sold: 64 },
  { name: "Chicken Burger", sold: 51 },
  { name: "Creamy Truffle Fettuccine", sold: 38 },
  { name: "Sakura Robata Box", sold: 29 },
  { name: "Lemonade", sold: 72 },
];

export const sampleReviews = [
  { _id: "rev-1", customer: "Nusrat Jahan", rating: 5, text: "Pizza arrived hot and fast. Loved it!", daysAgo: 1 },
  { _id: "rev-2", customer: "Tanvir Ahmed", rating: 4, text: "Pasta was great, just a little too salty for me.", daysAgo: 2 },
  { _id: "rev-3", customer: "Mim Chowdhury", rating: 3, text: "Burger was good but delivery took a while.", daysAgo: 4 },
];

// Shows a price like ৳1,250
export const taka = (amount) => `৳${amount.toLocaleString("en-IN")}`;
