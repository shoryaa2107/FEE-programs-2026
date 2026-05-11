// console.log("Welcome back to my world");
// let name ="Shoryaa";
// let subject ="Javascript";
// console.log("Student Name:",name);
// console.log("Subject:",subject);

// let marks = 100;
// let percentage = 100;
// console.log("Marks:",marks);
// console.log("Percentage:",percentage)

// let isPassed = true;
// console.log("Is Student Passed?",isPassed);

// let result;
// console.log("Result:",result);

// let attendence = null;
// console.log("Attendence:",attendence);

// let student = {
//     name : "Shoryaa",
//     rollno : 2510990007,
//     course : "Btech",
//     isPresent : true
// };
// console.log(student)
// console.log("Student Name:",student.name);

// let subjects = ["Maths","Physics","JavaScript"];
// console.log(subjects);
// console.log("First subject:",subjects[0]);

// let id = Symbol("studentId");
// console.log(id);

// let bigNumber = 1234567891234567899123456789022345788990n;
// console.log(bigNumber);

// let value = 10;
// console.log(typeof id);

// sum(10,20);
// let a = 10;
// console.log(a);
// function sum(x,y)
// {
//     console.log(x+y);
// }
// sum(10,20)

// const gfg=()=>{
//     console.log("hi");
// }
// gfg();


// function foo(){
//     let b =1;
//     function inner(){
//         return b;
//     }
//     return inner;
// }
// let get_func_inner=foo();
// console.log(get_func_inner());
// console.log(get_func_inner());
// console.log(get_func_inner());


// function greet()
// {
//     console.log("Hello");
// }
// const greetExp = function() {
//     console.log("Hello from expression");
// };
// greet();
// greetExp();


// let numbers =[1,2,3,4,5];
// let squares=numbers.map(num=>num*num); 
// console.log(squares)

// let names=["shoryaa","shrivtas","shubham"];
// let upperNames=names.map(name=>name.toUpperCase());
// console.log(upperNames)

// let numbers =[1,2,3,4,5];
// let evenNumbers=numbers.filter(num=>num%2===0);
// console.log(evenNumbers);

// let marks=[10,50,60,80,90];
// let passed= marks.filter(mark=>mark>=40);
// console.log(passed);

// let students = [{name:"Shoryaa",marks:85},{name :"Shrivats",marks:35},{name:"Shubham",marks:75}];
// let topStudents=students.filter(student=>student.marks>70);
// console.log(topStudents);

// setTimeout(function(){
//     console.log("Hello after 3 seconds");
// },3000);

// setTimeout(()=>{
//     console.log("Welcome Shoryaa!");
// },2000);

// let numbers =[1,2,3,4,5,6];
// let sum = numbers.reduce(function(total,num){
//     return total+num;
// },0);
// console.log(sum);


// let numbers=[1,2,3,4,5,6];
// let product=numbers.reduce(function(total,num){
//     return total*num;
// },1);
// console.log(product);

// let numbers =[10,5,25,8];
// let max = numbers.reduce(function(a,b){
//     return a>b ? a:b;
// });
// console.log(max);

// let fruits =["apple","banana","apple","orange","banana"];
// let count = fruits.reduce(function(acc,fruit){
//     acc[fruit]=(acc[fruit]||0)+1;
//     return acc;
// },{});
// console.log(count);

// let numbers =[10,20,30];
// numbers.forEach(function(num){
//     console.log(num);
// });


// let fruits =["apple","banana","orange"];
// fruits.forEach(function(fruit,index){
//     console.log(index+":"+fruit);
// });

// let numbers=[1,2,3,4];
// let sum=0;
// numbers.forEach(function(num){
//     sum+=num;

// });
// console.log(sum);


// function checkVariables() {
//     var x = 10;
//     let y = 20;
//     const z = 30;

//     console.log("Before Block:");
//     console.log("x =", x, ", y =", y, ", z =", z);

//     if (true) {
//         var x = 100;   // var → function-scoped (changes outer value)
//         let y = 200;   // let → block-scoped (new variable inside block)
//         const z = 300; // const → block-scoped (new variable inside block)

//         console.log("Inside Block:");
//         console.log("x =", x, ", y =", y, ", z =", z);
//     }

//     console.log("After Block:");
//     console.log("x =", x, ", y =", y, ", z =", z);
// }

// checkVariables();


// // Number
// let age = 18;

// // String
// let name = "Shoryaa";


// let isStudent = true;

// // Undefined
// let address;

// // Null
// let phone = null;

// // BigInt
// let bigNumber = 1234567890123456789012345678901234567890n;

// // Symbol
// let uniqueId = Symbol("id");

// // Using typeof operator to check data types
// console.log("Value:", age, "| Type:", typeof age);
// console.log("Value:", name, "| Type:", typeof name);
// console.log("Value:", isStudent, "| Type:", typeof isStudent);
// console.log("Value:", address, "| Type:", typeof address);
// console.log("Value:", phone, "| Type:", typeof phone);
// console.log("Value:", bigNumber, "| Type:", typeof bigNumber);
// console.log("Value:", uniqueId.toString(), "| Type:", typeof uniqueId);


// Implementing Comparison, Logical and Ternary Operators

// let a = 10;
// let b = 20;
// let age = 18;

// // Comparison Operators
// console.log("a == b :", a == b);
// console.log("a != b :", a != b);
// console.log("a > b :", a > b);
// console.log("a < b :", a < b);
// console.log("a >= 10 :", a >= 10);
// console.log("b <= 20 :", b <= 20);

// // Logical Operators
// console.log("Logical AND (a < b && age >= 18):", a < b && age >= 18);
// console.log("Logical OR (a > b || age >= 18):", a > b || age >= 18);
// console.log("Logical NOT !(a > b):", !(a > b));

// // Ternary Operator
// let result = (age >= 18) ? "Eligible to vote" : "Not eligible to vote";
// console.log("Ternary Result:", result);


// Demonstration of different loops in JavaScript

// 1. For Loop
// console.log("For Loop:");
// for (let i = 1; i <= 5; i++) {
//     console.log(i);
// }

// // 2. While Loop
// console.log("While Loop:");
// let j = 1;
// while (j <= 5) {
//     console.log(j);
//     j++;
// }

// // 3. Do...While Loop
// console.log("Do...While Loop:");
// let k = 1;
// do {
//     console.log(k);
//     k++;
// } while (k <= 5);


// // Creating an object
// let student = {
//     name: "Shoryaa",
//     age: 18,
//     course: "BE"
// };

// // Accessing properties using dot notation
// console.log("Name:", student.name);

// // Accessing properties using bracket notation
// console.log("Age:", student["age"]);

// // Adding a new property dynamically
// student.city = "Madhya Pradesh";
// console.log("City added:", student.city);

// // Modifying an existing property
// student.age = 18;
// console.log("Updated Age:", student.age);

// // Adding property using bracket notation
// student["grade"] = "A";
// console.log("Grade:", student.grade);

// // Deleting a property
// delete student.course;

// // Displaying final object
// console.log("Final Student Object:", student);

// let numbers =[1,2,3,4];
// let sum =numbers.reduce(function(total,num){
//     return total+num;
// },0);
// console.log(sum);

// let numbers=[2,3,4];
// let product = numbers.reduce(function(total,num){
//     return total*num;
// },1);
// console.log(product);

// let numbers=[10,5,25,8];
// let max = numbers.reduce(function(a,b){
//     return a>b?a:b;

// });
// console.log(max);

// let fruits =["apple","banana","apple","orange","banana"];
// let count=fruits.reduce(function(acc,fruit){
//     acc[fruit]=(acc[fruit]||0)+1;
//     return acc;

// },{});
// console.log(count);

// let numbers =[10,20,30];
// numbers.forEach(function(num){
//     console.log(num);
// });

// let fruits =["apple","banana","orange"];
// fruits.forEach(function(fruit,index){
//     console.log(index+":"+fruit);
// });

// let numbers =[1,2,3,4];
// let sum = 0;
// numbers.forEach(function(num){
//     sum+=num;
// })
// console.log(sum);

// let numbers=[10,15,25,5];
// let result = numbers.some(function(num){
//     return num>20;
// });
// console.log(result);

// let marks =[55,60,35,70];
// let hasFailed=marks.some(function(mark){
//     return mark<40;
// });
// console.log(hasFailed);

// let numbers =[10,20,30];
// let result =numbers.some(num=>num>50);
// console.log(result);

// let numbers =[10,20,30,40];
// let result = numbers.every(num=>num>0);
// console.log(result);

// let numbers =[10,-5,30];
// let result =numbers.every(num=>num>0);
// console.log(result);

// let numbers =[1,3,5,8,10];
// let result=numbers.find(num=>num%2==0);
// console.log(result);

// let numbers  =[1,3,5];
// let result=numbers.find(num=>num%2==0);
// console.log(result);

// let students =[
//     {name:"Shoryaa",marks:100},
//     {name:"Shrivats",marks:90},
//     {name:"Arshi",marks:80},
// ];
// let topper=students.find(student=>student.marks>75);
// console.log(topper);

// let numbers =[1,3,5,8,10];
// let index=numbers.findIndex(num=>num%2==0);
// console.log(index);

// let numbers = [1,3,5];
// let index=numbers.findIndex(num=>num%2==0);
// console.log(index);

// let student={
//     name:"Shoryaa",
//     age:25
// };
// console.log(student["name"]);

// let key="age";
// console.log(student[key]);

// let person={
//     "full name":"Shoryaa"
// };
// console.log(person["full name"]);
// console.log(student["marks"]=90);
// student["age"]=26;


// let student={};
// let prop="age";
// student[prop]=22;

// console.log(student);

// let keyname="marks";
// let student={
//     name:"Shoryaa",
//     [keyname]:90
// };
// console.log(student);

// let students=[
//     {name:"Shoryaa",marks:90},
//     {name:"Shrivats",marks:80},
//     {name:"Arshi",marks:70}
// ];
// console.log(students[0].name);
// students[1].marks=85;
// students[2].grade="A";
// delete students[0].marks;
// console.log(students);

// let numbers =[10,20,30];
// let [a,b,c]=numbers;
// console.log(a);
// console.log(b);
// console.log(c);


// let[x,z]=[1,2,3];
// console.log(x);
// console.log(z);
// let numbers=[10,20,30];
// let{[0]:x,[1]:y}= numbers;
// console.log(x);
// console.log(y);

// const numbers=[10,20,30,40,50,60,70,80];
// const[a,b,...rest]=numbers
// console.log(a);
// console.log(b);
// console.log(rest);

// let firstName="Alan";
// let lastName="Turing";
// [firstName,lastName]=[lastName,firstName];


// let person={name:"Shoryaa",age:25,city:"Madhya Pradesh"};
// let {name,age}=person;
// console.log(name);
// console.log(age);

// let student={
//     name:"Shoryaa",
//     marks:100
// };
// let{name:studentName,marks:score}=
// student;
// console.log(studentName);
// console.log(score);


// let student={
//     name:"Shoryaa"

// };
// let{name,marks=60}=student;
// console.log(name);
// console.log(marks);

// const marks ={
//     section1:{alpha:15,beta:16},
//     section2:{aplha:-31,beta:19}
// };
// const{section1:{alpha:alpha1,beta:beta1}}=marks;
// console.log(alpha1,beta1);


// let student={
//     name:"Shoryaa",
//     address:{
//         city:"Madhya Pradesh",
//         pincode:465001
//     }
// };
// let{address:{city,pincode}}=student;
// console.log(city);
// console.log(pincode);

// let student={
//     name:"Shoryaa",
//     marks:100,
//     age:18
// };
// let{name,...rest}=student;
// console.log(name);
// console.log(rest);


// let obj = {name:"shoryaa",age:30};
// let jsonString = JSON.stringify(obj);
// console.log(jsonString);

// let jsonData='{"name":"Shoryaa","age":30}';
// let obj=JSON.parse(jsonData);
// console.log(obj.name);
// console.log(obj.age);

// let arr =[10,20,30];
// console.log(arr.length);

// let arr =[1,2,3];
// console.log(arr.toString());


// let arr=[10,20,30];
// console.log(arr.at(1));
// console.log(arr.at(-1));

// let arr=["A","B","C"];
// console.log(arr.join("-"));

// let arr =[1,2,3];
// arr.pop();
// console.log(arr);

// let arr =[1,2,3];
// arr.shift();
// console.log(arr);

// let arr=[2,3];
// arr.unshift(1);
// console.log(arr);

// let arr=[1,2];
// console.log(Array.isArray(arr));

// let arr=[1,2,3];
// delete arr[1];
// console.log(arr);

// let a=[1,2];
// let b=[3,4];
// console.log(a.concat(b));

// let arr=[1,2,3,4];
// arr.copyWithin(0,2);
// console.log(arr);

// let arr=[1,[1,2],[4]];
// console.log(arr.flat());

// let arr =[1,2,3];
// let newArr =arr.toSpliced(1,1);
// console.log(newArr);

// let arr=[10,20,30,20];
// console.log(arr.indexOf(20));

// let arr = [10,20,30,20];
// console.log(arr.lastIndexOf(20));

// let arr=[10,20,30];
// console.log(arr.includes(20));

// let arr=[10,20,30];
// let result=arr.findLast(x=>x>20);
// console.log(result);

// let arr =[10,20,30];
// let result=arr.findLastIndex(x=>x>20);
// console.log(result);

// let arr=["banana","apple","cherry"];
// arr.sort();
// console.log(arr);

// let arr=["a","b","c"];
// arr.reverse();
// console.log(arr);

// let arr=["banana","apple","cherry"];
// let newArr = arr.toSorted();
// console.log(newArr);
// console.log(arr);


// let arr=["a","b","c"];
// let newArr = arr.toReversed();
// console.log(newArr);

// let arr=[10,2,5,1];
// arr.sort((a,b)=>a-b);
// console.log(arr);
// arr.sort((a,b)=>b-a);
// console.log(arr);

// console.log(Math.min(10,5,20));
// let arr=[10,5,20];
// console.log(Math.min(...arr));

// let arr=[10,5,20];
// console.log(Math.max(...arr));

// function myMin(arr){
//     let min=arr[0];
//     for(let i = 1;i<arr.length;i++){
//         if(arr[i]<min){
//             min=arr[i];
//         }
//     }
//     return min;
// }
// console.log(myMin([10,5,20]));

// let arr=[1,2,3];
// arr.forEach(x=>console.log(x*2));

 
// function useSelectors(){
//     let box = document.getElementById("box");
//     box.style.border="2px solid black";
//     let firstPara=document.querySelector(".text");
//     firstPara.style.color="blue";
//     let allPara=document.querySelectorAll(".text");
//     allPara.forEach(function(p){
//         p.style.backgroundColor="yellow";
//     });}

// let name = prompt("Enter your name:");
// let isSure = confirm("Is your name"+ name +"?");
// if(isSure){
//     alert ("Welcome ,"+name+"!");
// }else {
//     alert("Please try again");
// }

// Function using default parameters 

// function greet(name = "Guest", message = "Welcome to JavaScript!") { 

//     console.log("Hello " + name + ". " + message); 

// } 

 

// greet();   

// greet("Shoryaa");   

// greet("Shoryaa", "Hope you are learning well!"); 

 

 

// // Function using rest parameters 

// function sumNumbers(...numbers) { 

//     let sum = 0; 

 

//     for (let num of numbers) { 

//         sum += num; 

//     } 

 

//     console.log("Sum of numbers:", sum); 

// } 

 

// sumNumbers(10, 20);             

// sumNumbers(5, 10, 15, 20);     

// sumNumbers(1, 2, 3, 4, 5, 6);
 

// Call by Value (Primitive Type) 

// function modifyValue(x) { 

//     x = x + 10; 

//     console.log("Inside function (primitive):", x); 

// } 

 

// let a = 20; 

// modifyValue(a); 

// console.log("Outside function (primitive):", a); 

 

 

// // Call by Reference (Non-Primitive Type - Object) 

// function modifyObject(obj) { 

//     obj.value = obj.value + 10; 

//     console.log("Inside function (object):", obj.value); 

// } 

 

// let myObj = { value: 20 }; 

// modifyObject(myObj); 

// console.log("Outside function (object):", myObj.value);

// Recursive function to find factorial 

// function factorial(n) { 

//     if (n === 0 || n === 1) { 

//         return 1; 

//     } 

//     return n * factorial(n - 1); 

// } 

 

// let num = 10; 

// console.log("Factorial using recursion:", factorial(num)); 

 

 

// // Lambda-style (arrow) function 

// const square = (x) => x * x; 

 

// console.log("Square using lambda-style function:", square(10)); 


// Closure to create a private counter 

// function createCounter() { 

//     let count = 0; // private variable 

 

//     return function () { 

//         count++; 

//         return count; 

//     }; 

// } 

 

// const counter = createCounter(); 

 

// console.log("Counter:", counter()); 

// console.log("Counter:", counter()); 

// console.log("Counter:", counter()); 

// / / Array for demonstration 

// const numbers = [1, 2, 3, 4, 5, 6]; 

 

// // map() – square each number 

// const squares = numbers.map(num => num * num); 

// console.log("Squares:", squares); 

 

// // filter() – get even numbers 

// const evens = numbers.filter(num => num % 2 === 0); 

// console.log("Even Numbers:", evens); 

 

// // reduce() – sum of all numbers 

// const sum = numbers.reduce((total, num) => total + num, 0); 

// console.log("Sum:", sum); 

 

// // setTimeout() – delayed execution 

// setTimeout(() => { 

//     console.log("This message is shown after 2 seconds"); 

// }, 2000); 

 // Array methods 

const numbers = [10, 20, 30, 40]; 

 

numbers.push(50);           // add element 

numbers.pop();              // remove last element 

 

const doubled = numbers.map(n => n * 2); 

console.log("Doubled Array:", doubled); 

 

 

// Object methods 

const student = { 

    name: "Shoryaa Jain", 

    age: 18, 

    course: "BE" 

}; 

 

console.log("Object Keys:", Object.keys(student)); 

console.log("Object Values:", Object.values(student)); 

 

 

// Destructuring 

const { name, age } = student; 

console.log("Destructured Values:", name, age); 

 

 

// JSON stringify and parse 

const jsonData = JSON.stringify(student); 

console.log("JSON String:", jsonData); 

 

const parsedData = JSON.parse(jsonData); 

console.log("Parsed Object:", parsedData); 