// old way of doing concat of string variable with other
let user1 = "Lakhan Gomawat";
console.log("Hello " + user1 + " Welcome to 2026");

// concatination using template string
let user2 = "Ranveer Gomawat";
console.log(`Hello ${user2} welcome to 2026`);
// document.write(`Hello ${user2} welcome to 2026`);


// we can use even multiple variable
let user3 = "Sameer";
let marks = 350;
// console.log(`Hello ${user3} your marks is ${marks}`);



// mein console ki statement ko variable me bhi dal ke print kar sakta hu
// const answer = `Hello ${user3} your marks is ${marks}`;
// console.log(answer);


// if mein user ke name ko double qotes mein dikhana chahta hu
// const answer = `Hello "${user3}" your marks is ${marks}`;
// console.log(answer);


// if mein user ke name and marks, dono ko double qotes mein dikhana chahta hu
const answer = `Hello "${user3}" your marks is "${marks}"`;
console.log(answer);