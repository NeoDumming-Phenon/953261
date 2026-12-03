// 953261 Lab 2 — Kad Café data functions
// Rules for this file:
//   • Use array methods (map, filter, find, reduce, some, ...). No for / while loops.
//   • Never change (mutate) the arrays or objects you are given — return new ones.
//   • Each function must RETURN its result. Run `npm test` after every task.
// Task 1 — map
// Return an array of item names, in menu order.
// menuNames(menu) → ["Thai Iced Tea", "Americano", ...]
export function menuNames(menu) {
  // TODO
  return menu.map(item => item.name);
}

// Task 2 — filter
// Return only the items whose `available` is true.
export function availableItems(menu) {
  // TODO
  return menu.filter(item => item.available);
}

// Task 3 — find
// Return the item with this id, or undefined if there is none.
// findItem(menu, "F01") → { id: "F01", name: "Khao Soi", ... }
export function findItem(menu, id) {
  // TODO
  return menu.find(item => item.id === id);
}

// Task 4 — filter + map
// Return the NAMES of the available items in one category.
// availableIn(menu, "dessert") → ["Mango Sticky Rice", "Coconut Ice Cream"]
export function availableIn(menu, category) {
  // TODO
  return menu.filter(item => item.category === category && item.available).map(item => item.name);
}

// Task 5 — template literal + destructuring
// Return one line of text for the menu board:
//   "Thai Iced Tea — 45 THB"
//   "Butterfly Pea Soda — 50 THB (sold out)"     ← when available is false
// Hint: start with  const { name, price, available } = item;
export function menuLine(item) {
  // TODO
  const {name, price, available} = item;
  return `${name} — ${price} THB${available ? "" : " (sold out)"}`;
}

// Task 6 — spread
// Return a NEW item with the price reduced by `percent`, rounded to a whole baht.
// The original item must not change.
// withDiscount({ ..., price: 45 }, 10) → { ..., price: 41 }   (45 × 0.9 = 40.5 → 41)
export function withDiscount(item, percent) {
  const {price} = item;
  const discountedPrice = Math.round(price * (1 - percent / 100));
  return {...item, price: discountedPrice};
}


// Task 7 — reduce + find
// Return the total price of one order in baht.
// Each line costs  (price of that menu item) × qty.
// orderTotal(orders[0], menu) → 160   (2 × 45 + 1 × 70)
export function orderTotal(order, menu) {
  // TODO
  return order.items.reduce((total, line) => {
    // const item = menu.find(item => item.id === line.menuId);
    const item = findItem(menu, line.menuId)
    return total + (item ? item.price * line.qty : 0);
  }, 0);
}

// Task 8 — map + reduce   (this is quiz Q10 again!)
// Return the average order total, rounded to 2 decimal places.
// Return 0 when there are no orders.
export function averageOrder(orders, menu) {
  // TODO
  const total = orders.reduce((sum, order) => sum + orderTotal(order, menu), 0);
  return orders.length > 0 ? Math.round((total / orders.length) * 100) / 100 : 0;
  
}

// Return the names of menu items that have the requested tag.
export function itemsWithTag(menu, tag) {
  return menu
    .filter(item => item.tags.includes(tag))
    .map(item => item.name);
}

// ───────────── Stretch (optional) ─────────────

// Task 9 — return the NAME of the item with the highest total quantity sold.
export function bestSeller(orders, menu) {
  // TODO

  let totals = {};

  orders.forEach(order => {
    order.items.forEach(item => {
      if(totals[item.menuId] === undefined){
        totals[item.menuId] = [];
      }
      totals[item.menuId] += item.qty;
    })
  });

  let maxQty = -1;
  let bestItemId = "";
  for(let id in totals){
     if(totals[id] > maxQty){
     maxQty = totals[id];
     bestItemId = id;
     }
  }

  const bestSellerItem = menu.find(item => item.id === bestItemId);
  return bestSellerItem.name;
}

// Task 10 — group item names by category:
// { drink: ["Thai Iced Tea", ...], food: [...], dessert: [...] }
export function namesByCategory(menu) {
  // TODO
  return menu.reduce((groups, item) => {
    const {category, name } = item;
  
    if(!groups[category]){
      groups[category] = [];
    }
    groups[category].push(name);
    return groups;
  }, {})
}
