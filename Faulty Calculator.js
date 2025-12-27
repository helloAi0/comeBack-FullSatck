let random = Math.random()
let a = Number(prompt("Enter the first number"))
let c = prompt("Enter an operator (+, -, *, /)")
let b = Number(prompt("Enter the first number"))

let obj = {
    "+" : "-",
    "*" : "+",
    "-" : "/",
    "/" : "**",
}

if (random > 0.1) {
    let result = eval(`${a} ${c} ${b}`);
    console.log(`The result is ${result}`); // Fixed: Logs the actual result
    alert(`The result is ${result}`);
}
// 10% chance of performing the wrong calculation
else {
    c = obj[c]; // Get the "wrong" operator
    let faultyResult = eval(`${a} ${c} ${b}`);
    alert(`The result is ${faultyResult}`);
}