const product = ["Nike Shoes", 4500, "Black", "Available"];

// Array Destructuring
const [productName, price, color, availability] = product;

// Display Product Details
console.log("Product Name:", productName);
console.log("Price:", price);
console.log("Color:", color);
console.log("Availability:", availability);

const order = ["Ali", "Pizza", 2, 1500, "Cash"];

// Extract customer name and food item
const [customerName, foodItem, ...remainingOrder] = order;

// Destructure remaining information
const [quantity, prize, paymentMethod] = remainingOrder;

// Display Complete Order Summary
console.log("Customer Name:", customerName);
console.log("Food Item:", foodItem);
console.log("Quantity:", quantity);
console.log("Prize:", prize);
console.log("Payment Method:", paymentMethod);

const weather = ["Karachi", 32, "Sunny", 65];

const [city] = weather;
let [, temperature, condition, humidity] = weather;

console.log("City:", city);
console.log("Temperature:", temperature);
console.log("Condition:", condition);
console.log("Humidity:", humidity);

// Swap without third variable
[temperature, humidity] = [humidity, temperature];

console.log("After Swapping:");
console.log("Temperature:", temperature);
console.log("Humidity:", humidity);

// Default value
const cityWeather = ["Karachi"];

const [cityName, missingTemperature = "Not Available"] = cityWeather;

console.log("City Name:", cityName);
console.log("Missing Temperature:", missingTemperature);


const user = {
    name: "Ayesha",
    email: "ayesha@example.com",
    age: 24,
    city: "Karachi",
    profession: "Frontend Developer"
};

// Object Destructuring
const {
    name,
    email,
    profession: jobTitle
} = user;

// Display User Profile
console.log("Name:", name);
console.log("Email:", email);
console.log("Job Title:", jobTitle);

const customer = {
    name: "Ahmed",
    address: {
        city: "Karachi",
        area: "Gulshan",
        postalCode: 75300
    },
    payment: {
        method: "Cash on Delivery",
        status: "Pending"
    }
};

// Nested Object Destructuring
const {
    naame,
    address: { cty, area, postalCode },
    payment: { method, status }
} = customer;

// Display Checkout Summary
console.log("Customer Naame:", name);
console.log("City:", city);
console.log("Area:", area);
console.log("Postal Code:", postalCode);
console.log("Payment Method:", method);
console.log("Payment Status:", status);

const employee = {
    employeeName: "Sara",
    designation: "UI Designer",
    salary: 80000
};

// Object Destructuring
const {
    employeeName: Naame,
    designation: job_Title,
    salary,
} = employee;

// Display Employee Profile
console.log("Employee Name:", name);
console.log("Job Title:", jobTitle);
console.log("Salary:", salary);

//callback Functions
//food delivery application
function placeOrder(foodName, callback) {
    console.log("Your order is being placed...");

    callback(foodName);
}

function orderConfirmation(food) {
    console.log(`Your ${food} order has been placed successfully!`);
}

placeOrder("Pizza", orderConfirmation);


function processPayment(amount, callback) {

    if (amount > 0) {
        callback("Payment Successful!");
    } 
    else {
        callback("Payment Failed! Invalid Amount.");
    }
}
//payment processing system
function paymentResult(message) {
    console.log(message);
}

processPayment(5000, paymentResult);
processPayment(0, paymentResult);

//student result management system
function calculateResult(name, marks, callback) {

    if (marks >= 50) {
        callback(`${name}, Congratulations! You have Passed.`);
    } 
    else {
        callback(`${name}, Sorry! You have Failed.`);
    }
}

function displayResult(message) {
    console.log(message);
}

calculateResult("Rimsha", 85, displayResult);

calculateResult("Ali", 35, displayResult);

//E-Commerce Discount System (map)

const prices = [1000, 2500, 4000, 5000, 8000];

// Apply 10% discount using map()
const discountedPrices = prices.map((price) => {
    return price - (price * 10 / 100);
});

console.log("Original Prices:", prices);
console.log("Discounted Prices:", discountedPrices);

//Job Portal – Filter Eligible Candidates (filter)

const candidates = [
    { name: "Ali", experience: 1 },
    { name: "Sara", experience: 3 },
    { name: "Ahmed", experience: 5 },
    { name: "Zara", experience: 2 },
    { name: "Usman", experience: 4 }
];

// Filter eligible candidates
const eligibleCandidates = candidates.filter((candidate) => {
    return candidate.experience >= 3;
});

console.log("Shortlisted Candidates:", eligibleCandidates);

console.log("Total Shortlisted Candidates:", eligibleCandidates.length);

//Shopping Cart Total Calculator (map + reduce)

const cart = [
    { product: "Shoes", price: 3000, quantity: 2 },
    { product: "Shirt", price: 1500, quantity: 3 },
    { product: "Watch", price: 5000, quantity: 1 }
];

// Calculate subtotal using map()
const subtotals = cart.map((item) => {
    return item.price * item.quantity;
});

console.log("Product Subtotals:", subtotals);

// Calculate final bill using reduce()
const totalBill = subtotals.reduce((total, subtotal) => {
    return total + subtotal;
}, 0);

console.log("Final Cart Bill:", totalBill);
