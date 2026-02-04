// Assignment no 6

//==============================
//🟢 Exercise 1: Price After Discount
//==============================
function applyDiscount(price, discount) {
    let result = price - discount;
    return result
}
console.log(applyDiscount(1000, 200)); // 800
console.log(applyDiscount(500, 50));   // 450
console.log("----------------------------")

//==============================
//🟢 Exercise 2: Student Passed or Failed
//==============================
function checkResult(num) {
    let result = num >= 70 ? "Pass" : num < 70 ? "Fail" : "Invalid input";
    return result;
}

console.log(checkResult(70)); // Pass
console.log(checkResult(40)); // Fail
console.log("----------------------------")


//==============================
//🟡 Exercise 3: Callback – Order Processing
//==============================
function placeOrder(a) {
    console.log("Order is placed")
    console.log(a());
}
function orderReady() {
    return "Order is Ready!"
}
placeOrder(orderReady);
console.log("----------------------------");

//==============================
// 🟡 Exercise 4: Callback with Data
//==============================
function sendOTP(cb, OTP) {
    cb()
    console.log(`OTP recieved: ${OTP}`);
}
function cbFunction() {
    console.log("Sending OTP...");
}
sendOTP(cbFunction, 1234)
console.log("----------------------------");

//=================================
// 🟡 Exercise 5: Call by Value – Wallet Balance
//=================================
let originalBalance = 0;
function addMoney(balance) {
    let newBalance = originalBalance + balance
    return newBalance
}
console.log(`Original Balance: ${originalBalance}\n New Balance: ${addMoney(500)}`)
console.log("----------------------------");

//=================================
// 🔵 Exercise 6: Call by Reference – Shopping Cart
//=================================
let arr = ["cloths", "socks"]

function addItem(cart) {
    arr.push(cart)
    return arr
}
console.log(addItem("shoes"));// "shoes is pushed and original array also affected"
console.log(arr);// both have same output

console.log("----------------------------");

//=================================
// 🔵 Exercise 7: Update Object (Call by Reference)
//=================================
let user = { name: "Ali" };
function updateName(x){
    user.name = x // for updating name of user not return nor console
}
updateName("Ahmed");
console.log(user);

console.log("----------------------------");

//=================================
// 🔥 Bonus Exercise: Callback + Calculation
//=================================
function addNumbers(x , y){
    return x + y
}
function calculate(cb, a, b) {
    return cb(a, b)
}
console.log("Result: ", calculate(addNumbers, 5, 10))


 