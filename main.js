// =====================================================
// VALUES, DATA TYPES, AND OPERATIONS
// =====================================================

// Step 1: Store information about a sale
// Step 2: Add numbers together to calculate distance
let saleName = "Estate Sale";
let distance = 8;
let extraMiles = 2;
let totalDistance = distance + extraMiles;

console.log(saleName);
console.log(totalDistance);


// =====================================================
// STRINGING CHARACTERS TOGETHER
// =====================================================

// Step 1: Store sale type and address
// Step 2: Combine them into one message
let saleType = "Garage Sale";
let address = "123 Main Street";
let message = saleType + " at " + address;

console.log(message);


// =====================================================
// CONTROL STRUCTURES AND LOGIC
// =====================================================

// Step 1: IF the distance is 15 miles or less
// Step 2: THEN show the sale, ELSE do not show it
let distanceCheck = 10;

if (distanceCheck <= 15) {
   console.log("Show this sale to the user.");
} else {
   console.log("Do not show this sale.");
}


// =====================================================
// BUILDING ARRAYS
// =====================================================

// Step 1: Create a list of sales
// Step 2: Store multiple values in one variable
let sales = ["Estate Sale", "Garage Sale", "Flea Market"];
console.log(sales);


// =====================================================
// USING ARRAYS
// =====================================================

// Step 1: FOR each sale in the list
// Step 2: PRINT each sale to the console
for (let i = 0; i < sales.length; i++) {
   console.log(sales[i]);
}


// =====================================================
// CREATING AND USING OBJECTS
// =====================================================

// Step 1: Create an object to store sale details
// Step 2: Access each property of the object
let sale = {
   type: "Estate Sale",
   location: "456 Oak Street",
   day: "Saturday"
};

console.log(sale.type);
console.log(sale.location);
console.log(sale.day);