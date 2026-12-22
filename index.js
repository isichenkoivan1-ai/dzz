let num1 = Number(prompt('Enter a first number: '))
let num2 = Number(prompt('Enter a second number: '))
let sum = 0;
let dobutok = 1;
for (let i = num1; i <= num2; i++) {
    alert("diapazon: " + i)
    sum += i;
    dobutok *= i;
}
if (num1 > num2) {
    for (let i = num2; i <= num1; i++) {
        alert("diapazon: " + i)
        sum += i;
        dobutok *= i;
    }
}
alert("Sum: " + sum + " dobutok: " + dobutok);
console.log("Sum: " + sum + " dobutok: " + dobutok);