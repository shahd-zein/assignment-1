q1{

forEach: is an method calls a function for each element in an array and it's not executed for empty elelmnts

Cannot use break or return to exit early

Use it when you just need to run a function on every array element

ex:
const fruits = ["apple", "orange", "cherry"];
fruits.forEach(myFunction);

for...of: is a loop statement that iterates over the values of an iterable object

Works with arrays, strings, maps, sets, and other iterable structures

Supports break, continue, and return

Use it when you need to loop over any iterable or might need to break/return early

ex:
const cars = ["BMW", "Volvo", "Mini"];

let text = "";
for (let x of cars) {
  text += x;
}
}

q2{
Hoisting: JavaScript moves variable and function declarations to the top of their scope before executing the code

ex:
console.log(a);  (undefind)
var a = 5;

TDZ (Temporal Dead Zone): The period between the start of a scope and the declaration of a let or const variable where accessing it causes an error

ex: 
console.log(b); (refrence error)
let/const b = 10;
}

q3{
Equality (==): 
Compares values only

Performs type coercion if types are different


Triple Equal (===):
Compares both value and type

No type coercion is performed
}

q4{
Try-Catch: is used to handle errors without stopping the program

The code inside try is executed if an error occurs it jumps to the catch block

important in async operations (like fetch or promises) to handle errors safely without crashing the program
}


q5{
Type Conversion: manually change the type of a value using functions like Number(), String(), Boolean()

ex:
let a = "5";
let num = Number(a); 
let str = String(10);

Type Coercio: JavaScript automatically changes the type when performing operations

ex:
let result = "5" - 2; 
let text = "5" + 2;  
}