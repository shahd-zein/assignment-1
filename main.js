// PART 1 
// --------------------------
// Q1:
let string = "123";
let num = Number(string);
let result = num + 7;

console.log(result);
// --------------------------
// q2:
let x = 0;

if (Boolean(x) === false) {
    console.log("invalide");
} else {
    console.log("nalide");
}
// --------------------------
// Q3:
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        continue;
    }
    console.log(i);
}
//or:
for (let i = 1; i <= 10; i += 2) {
    console.log(i);
}
// --------------------------
//Q4:
const numbs = [1, 2, 3, 4, 5];
const evenNumbs = numbs.filter(num => num % 2 === 0);
console.log(evenNumbs);
// --------------------------
//Q5:
function mergeArrays(arr1, arr2) {
    const mergedArray = [...arr1, ...arr2];
    return mergedArray;
}
const numbers = mergeArrays([1, 2, 3], [4, 5, 6]);
console.log(numbers);
// --------------------------
//6:
function dayOfWeek(num) {
    switch (num) {
        case 1:
            return "Sunday";

        case 2:
            return "Monday";

        case 3:
            return "Tuesday";

        case 4:
            return "Wednesday";

        case 5:
            return "Thursday";

        case 6:
            return "Friday";

        case 7:
            return "Saturday";

        default:
            return " Invalid Number";
    }
}
console.log(dayOfWeek(10));
// --------------------------
// Q7:
const strings = ["a", "ab", "abc"]
const lengths = strings.map(str => str.length);
console.log(lengths);
// --------------------------
// Q8:
function check(num) {
    if (num % 3 === 0 && num % 5 === 0) {
        return "Divisible by both";
    } else if (num % 3 === 0) {
        return "Divisible by 3";
    } else if (num % 5 === 0) {
        return "Divisible by 5";
    } else {
        return "Not divisible by both"
    }
}
console.log(check(21));
// --------------------------
//Q9:
const square = (num) => num * num;

console.log(square(5));
// --------------------------
// Q10:
function person({name, age}){
    return `${name} is ${age} years old`;
}
const personinfo = person({name: "Shahd", age: 21});
console.log(personinfo);
// --------------------------
//Q11:
function sum(...numbers){
let total = 0;
for (let num of numbers){
    total += num;
}
return total;
}
console.log(sum(1,2,3,4,5));
// --------------------------
//Q12:
function success (){
    return new Promise((resolve, rejected)=>{
        setTimeout(()=>{
            resolve("success");
        }, 3000)
    })
}
success().then(message => {
    console.log(message);
})
// --------------------------
//Q13:
function largeernumber(arr){
    return Math.max(...arr);
}

const largest = largeernumber([1,2,3,4,5,6,7]);
console.log(largest);
// --------------------------
//Q14:
function key(obj){
    return Object.keys(obj);
} 

const user = {name: "Shahd", age: 21};
console.log(key(user));
// --------------------------
//Q15:
function split(str){
    return str.split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1)); 
}

const change = "the quick brown fox";
console.log(split(change));
