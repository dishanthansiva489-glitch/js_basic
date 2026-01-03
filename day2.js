// Numbers & Strings


// (1) Write a program to round a floating number to 2 decimals and display it with a currency symbol using template literals.
// let price = 155.245;  
//let roundprice = price.toFixed(2);
 //console.log(`Price: LKR ${roundprice}`);

// (2) Get a user’s full name and display it in uppercase without extra spaces.
//let fullname = prompt("Enter your full name:");
//let name = (fullname.trim());
//let endname = (name.toUpperCase());
//console.log(`Your name: ${endname}`);
// trim() → removes spaces before and after the name
// toUpperCase() → converts all letters to uppercase.

// // (3)Format a receipt like:Item: Keyboard Price: Rs 250.00 (padEnd() for alignment.)
 //let item = "Keyboard";
//let priceText = "Rs 250.00";
// console.log(`Item: ${item.padEnd(15)} Price: ${priceText}`);


// // (4)Convert "123abc" safely to a number and handle NaN using Number.isNaN()
 //let value = "123abc"; 
//let numvalue =Number(value);
 //console.log(Number.isNaN(numvalue));
//console.log(typeof(numvalue))

// // (5)Create a function that takes a list of product prices and returns the total with commas (e.g., 1,234.56).
 //function calculateTotal(prices) {
  // Step 1: Calculate total using reduce
  //let total = prices.reduce((sum, price) => sum + price, 0);
//   // Step 2: Format the total with commas and two decimal places
  //return total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
//}
// Example usage:
//let productPrices = [199.99, 499.5, 320.25, 1500];
//console.log(calculateTotal(productPrices));

// // (6)Clean unwanted characters from a text input like "hello@@world@@!".
 //let text = "hello@@world@@!";
//let newtext = text.replace(/[@!]/g, " ");
//console.log(newtext);




// // OBJECTS

 // 1.How do you create an empty JavaScript object?
 let person = {};
 console.log(person);   


// // 2. Create an Object with Properties and Methods
let boy = {
  name: "dishanth",
  age: 21,
  IntroduceYou: function() {     console.log(`Hi, I am ${boy.name} and I am ${boy.age} years old.`);
  }
 };
 boy.IntroduceYou();


// // 3. Create a Method that Greets Students
// let man = {
//   name: "dishanth",
//   age: 21,
//   greetStudent: function(student) {
//     console.log(`Hello ${student.name}, Welcome to the Uki Coding School!`);
//   }
// };
// let student = { name: "Kapi" };
// man.greetStudent(student);


// // 4. Access Object Properties
// let person1 = {
//   name: "dishanth",
//   age: 22
// };
// // Dot notation
// console.log(person1.name);
// // Bracket notation
// console.log(person1["age"]);


// // 5. Add a New Property
// let person2 = {
//   name: "dishanth",
//   age: 22
// };
// person2.email = "dishan@example.com";
// console.log(person2);


// // 6. Remove a Property
// let student1 = {
//   name: "kapi",
//   age: 20,
//   email: "kapi@example.com"
// };
// delete student1.email;
// console.log(student1);


// // 7. Check Property Existence
// let person3 = {
//   name: "Ravi",
//   age: 52
// };
// // Using 'in' operator
// console.log("name" in person3);


// // 8. Merge Two Objects
// let student4 = { name: "dishanth", age: 21 };
// let course = { courseName: "JavaScript", duration: "3 months" };
// let studentCourse = { ...student4, ...course };  // Using Spread Operator
// console.log(studentCourse);
// let studentCourse2 = Object.assign({}, student4, course);  // Using Object.assign()
// console.log(studentCourse2);





