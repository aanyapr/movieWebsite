// let a = "jack";
// console.log(typeof a);
// let age = 22;
// if (age < 18) {
//   console.log("You are not eligible");
// } else {
//   console.log("You are eleigible");
// }
// function checkWeather(checkWeather) {
//   // let checkWeather = "rainy";
//   switch (checkWeather) {
//     case "sunny":
//       console.log("do not forget to wear sunscreen");
//       break;
//     case "rainy":
//       console.log("remember to carry umbrella");
//       break;
//     default:
//       console.log("Just another day");
//       break;
//   }
// }
// checkWeather(rainy);
// checkWeather(sunny);

// function sum(a, b, c) {
//   let sum = a + b + c;
//   console.log(sum);
// }
// sum(1, 2, 3);
// sum(5, 6, 7);
// const sum = (a, b, c) => {
//   let result = a + b + c;
//   return result;
// };
// console.log(sum(1, 2, 3));

// for (let i = 100; i <= 100; i++) {
//   if (i % 2 == 1) {
//     console.log(i);
//   }
// }

// let i=1;
// while(i<=100){
//   if (i % 2 == 1) {
//     console.log(i);
//   }
//   i++;
// }
// let i=1;
// do{
//   if (i %2==1){
//     console.log(i);
//   }
//   i++
// }while(i<=100);
// let names=["mariya","anya","mahii","aliya"];
// for (let i=0;i<names.length;i++){
//   console.log(names[1],i);
// }
// let i = 0;
// let names = ["mariya", "anya", "mahii", "aliya"];
// while (i < names.length) {
//   console.log(names[i], i);
//   i++;
// }
// for (let name of names){
//   console.log(names);
// }
// const person = {
//   age: 19,
//   name: "anya",
//   weight: 52,
//   eat: function () {
//     console.log("anya is eating");
//   },
//   scold: function () {
//     console.log("anya is scolding");
//   },
//   attendance: ["A", "P", "P", "P", "P", "P"],
//   colorcode: [
//     (sunday = "green"),
//     (monday = "white"),
//     (tuesday = "yellow"),
//     (wednesday = "pink"),
//     (thursday = "black"),
//     (friday = "brown"),
//   ],
// };
// console.log(`${person.name} was`, person.attendance[0], "on Sunday");
// console.log("jack was", person.colorcode[5], "on friday");

// const numbers = [2, 4, 6, 8, 10, 12];
// const doubled = numbers.map((item, index) => {
//   return item * 2;
// });
// console.log(doubled);

// let colours = ["red", "orange", "purple", "black"];
// // let r = "red";
// // console.log(r.toLowerCase());

// const UpperCaseWords = colours.map(function (item) {
//   return item.toUpperCase();
//   //   return item.toLocalLowerCase();
// });

// let scores = [56, 78, 65, 62];
// scores.filter(function (a, b, c) {
//   if (a >= 40) {
//     console.log(a);
//   }
// });
// const passedStudents = scores.filter(function (a, b, c) {
//   return a >= 40; //for pass students
//   return a<40;//for fail students
// });
// console.log(passedStudents);

// let names = ["anya", "sarina", "aliya", "mariya", "rin"];
// let wordsMoreThanFive = words.filter(function( word)=>{
//  return word.length>=5;
// });
// console.log(wordsMoreThanFive);

// const numbers = [1, 3, 5, 7, 9, 11, 13];
// const sum=numbers.reduce(function (val, item) {
//   return val + item;
// }, 0);
// console.log(sum);

// const users = [
//   { age: 19, name: "anya" },
//   { age: 45, name: "sarina" },
//   { age: 23, name: "aashustosh" },
//   { age: 7, name: "aliya" },
// ];
// const totalAgeOfUsers = users.reduce((currentAge, val) => {
//   return currentAge + val.age;
//   // console.log(currentAge+val.age);
// });
// console.log(totalAgeOfUsers);

// let names = ["anya", "sarina", "aliya", "mariya", "rin"];
// names.forEach((item,index) => {
//   console.log(item,index);
// });
//  console.log(arrayOfNames);
const users = [
  { age: 19, name: "anya" },
  { age: 45, name: "sarina" },
  { age: 23, name: "aashustosh" },
  { age: 7, name: "aliya" },
];
const adults = users
  .filter((item) => {
    return item.age > 18;
  })
  .map((a) => {
    return a.name;
  });
console.log(adults);

const todos = [
  { task: "build a website", status: false },
  { task: "Buy Grocery", status: true },
  { task: "Study for exam", status: false },
];
const pendingTask = todos
  .filter((item) => {
    return pend.status === false;
  })
  .map((task) => {
    return a.task;
  });
console.log(pendingTask);
