// 1. Comparison Ops.

// Loose Equality (==) -> Compares Value only
console.log(10 == "10");  // true
console.log(10 == "8");   // false

// Strict Equality (===) -> Compares Value and Type (Best to be used always)
console.log(10 === "10"); // false
console.log(10 === 10);   // true

// Inequality (!==)
console.log(5 !== 3);     // true
console.log(5 !== 5);     // false

// Greater than (>)
console.log(20 > 10);     // true
console.log(20 > 30);     // false

// Less than (<)
console.log(2 < 5);        // true
console.log(8 < 5);        // false

// Greater or equal than (>=)
console.log(8 >= 5);        // true
console.log(12 >= 15);      // false

// Less or equal than (<=)
console.log(15 <= 15);    // true
console.log(16 <= 15);    // false

// 2. Logical Ops

let age = 28;

// AND (&&) -> Both need to be true 
console.log(age>=18 && age<=25);       // false
console.log(age <= 30 && age >= 25);   // true

// OR (||) -> At least one has to be true 
console.log(age>=18 || age<=25);       // true
console.log(age<=18 || age<=25);       // false

// NOT (!) -> Invierte el booleano
console.log(!(age >= 20));                 // false
console.log(!((2>=10||3<9)&& 5==="5"));    // true

// 3. Conditionals (if, else if, else)

let pass = 'plmojn';
if (pass === 'plmojn1'){
    console.log('Welcome!');
} else {console.log('Try again.');}   // Try again.

let balance = 8000;
let withdraw = 5000;
if (withdraw <= balance){
    console.log('Approved');
} else {
    console.log('Insufficient Funds');
}                                       // Approved

let cart = 120
if (cart < 100){
    console.log('No discount and shipping fee');
} else if (cart >=100 && cart <=200){
    console.log('Free shipping and 20% off!');
} else {
    console.log('30% off!');
}                              // Free shipping and 20% off!

let score = 89;
if (score >= 95){
    console.log('Grade: A+');
} else if (score >=90) {
    console.log('Grade: A');
} else if (score >= 80) {
    console.log('Grade: B');
} else if (score >= 70) {
    console.log('Grade: C');
} else if (score >= 60) {
    console.log('Grade: D');
} else if (score >= 50) {
    console.log('Grade: F');
} else {
    console.log('Grade: F-');
}                               // Grade: B

// 4. Arrays 

// Creation
let users = ['Ana', 'Jose', 'David', 'Rosa'];

// Access (by index)
console.log(users[2]);   // David

// Push() -> Adds to the end
users.push('Carl');
console.log(users);     // [ 'Ana', 'Jose', 'David', 'Rosa', 'Carl' ]

// Pop() -> Removes from the end
users.pop();
console.log(users);    // [ 'Ana', 'Jose', 'David', 'Rosa' ]

//unshift() -> adds to beginning (index 0)
users.unshift('Carl');
console.log(users);    // [ 'Carl', 'Ana', 'Jose', 'David', 'Rosa' ]

//shift() -> Removes from beginning 
users.shift();
console.log(users);   // [ 'Ana', 'Jose', 'David', 'Rosa' ]

// 5. Loops 

// FOR (Definite)
for (let i = 1; i <= 5; i++){
    console.log(i);
}                        // 1
                         // 2
                         // 3
                         // 4
                         // 5

for (let i = 0; i < users.length; i++){
    console.log('Hi ' + users[i] + '! Nice to see you here :3');
}                        // Hi Ana! Nice to see you here :3
                         // Hi Jose! Nice to see you here :3
                         // Hi David! Nice to see you here :3
                         // Hi Rosa! Nice to see you here :3

// WHILE (Indefinite)
let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}

let diceRoll = 0;
while (diceRoll !== 6) {
  diceRoll = Math.floor(Math.random() * 6) + 1;
  console.log("Rolled a: " + diceRoll);
}

console.log("We got a 6! Loop finished.");