// //ex01: while loop from 1 to 100
// let sum = 0;
// let i = 1;
// while(i <= 5) {
//     sum += i;
//     i++;
// }
// console.log(sum);


// //ex03: factorial
// let factorial = 1;
// for (let i = 1; i <= 5; i++) {
//     factorial *= i;
// }
// console.log(`factorial = ${factorial}`);
// console.log('factorial = ', factorial);


// // ex04: for loop log multiplication table from 2 - 9
// for(let i = 2; i <= 9; i++) {
//     console.log("multiplication table " + i);

//     for(let j = 1; j <= 10; j++) {
//         console.log(`${i}  x  ${j}  =  ${i * j}`);
//     }
// }


//ex05 int to bin
// let num = 35;
// let bin = " "
// while(num > 0) {
//     let i = num % 2;
//     num = Math.floor(num/2);
//     bin = i + bin;
// }
// console.log(bin);

// ex06 using loop calculate square root
let num = 3;
let sum = 0;
for (i = 1; i < num; i++) {

    console.log(i)
    console.log('before', sum);
    sum = Math.sqrt(sum + i);
    console.log('after', sum);
    console.log('---');
}
console.log(sum);