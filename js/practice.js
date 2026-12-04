const results = document.querySelector("#practiceResults");

// Add one line to the results list.
function show(text) {
  const line = document.createElement("li");
  line.textContent = text;
  results.appendChild(line);
}

// Task 1: Use variables and display them in a sentence.
const studentName = "Roya";
const city = "Toronto";
let visits = 0;

visits += 1;
show(`Hello, ${studentName} from ${city}. Visits: ${visits}.`);

// Task 2: Return the ticket category for an age.
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  }

  if (age < 65) {
    return "Adult";
  }

  return "Senior";
}

show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// Task 3: Display the number of places, the last place, and all five places.
const places = ["Toronto", "Mississauga", "Ottawa", "Montreal", "Vancouver"];

show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);

for (const place of places) {
  show(place);
}

// Task 4: Display the title and price of each item.
const practiceItems = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Muffin", category: "Snacks", price: 3 },
  { title: "Wrap", category: "Meals", price: 8 },
  { title: "Tea", category: "Drinks", price: 2 }
];

for (const item of practiceItems) {
  show(`${item.title}: $${item.price}`);
}

// Task 5: Add up the prices and return the total.
function totalPrice(items) {
  let total = 0;

  for (const item of items) {
    total += item.price;
  }

  return total;
}

show(`Total: $${totalPrice(practiceItems)}`);