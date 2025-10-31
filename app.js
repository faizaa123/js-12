// 1
let num = +prompt("Enter a positive integer:");
document.write(`<h3>Positive Integer</h3>
Number: ${num}<br>
Round off value: ${Math.round(num)}<br>
Floor value: ${Math.floor(num)}<br>
Ceil value: ${Math.ceil(num)}<br><br>`);

// 2
let negNum = +prompt("Enter a negative floating number:");
document.write(`<h3>Negative Floating Number</h3>
Number: ${negNum}<br>
Round off value: ${Math.round(negNum)}<br>
Floor value: ${Math.floor(negNum)}<br>
Ceil value: ${Math.ceil(negNum)}<br><br>`);

// 3
let absNum = +prompt("Enter a number to find its absolute value:");
document.write(`<h3>Absolute Value</h3>
The absolute value of ${absNum} is ${Math.abs(absNum)}<br><br>`);

// 4
let dice = Math.floor(Math.random() * 6) + 1;
document.write(`<h3>Dice Simulation</h3>
Random dice value: ${dice}<br><br>`);
