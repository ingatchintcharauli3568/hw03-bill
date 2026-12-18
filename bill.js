// bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

// Convert string to number
const bill = Number(billText);

// Calculate leftover and each friend's share
const leftover = bill % friends;
const eachShare = (bill - leftover) / friends;

// Check if the number of friends is even
const isEven = friends % 2 === 0;

// Check if there is enough money
const canPay = wallet >= eachShare && bill > 0;

// Print the results
console.log(`--- BILL SPLITTER ---`);
console.log(`Total bill: ${bill} GEL`);
console.log(`Friends: ${friends}`);
console.log(`Each share: ${eachShare} GEL`);
console.log(`Leftover: ${leftover} GEL`);
console.log(`Wallet: ${wallet} GEL`);
console.log(`Even number of friends: ${isEven}`);
console.log(`Can pay: ${canPay}`);

// Number("ten") returns NaN because "ten" is not a numeric string
console.log(Number("ten"));
