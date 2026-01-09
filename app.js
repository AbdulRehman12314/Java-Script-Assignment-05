// Central Output Selector
const outputEl = document.getElementById("output");

// Q1: Empty Multidimensional Array
function q1() {
    let arr = [[], []];
    outputEl.innerHTML = "<strong>Result:</strong> Empty multidimensional array declared successfully.";
}

// Q2: Matrix
function q2() {
    let matrix = [[0, 1, 2, 3], [1, 0, 1, 2], [2, 1, 0, 1]];
    let display = "<strong>Matrix:</strong><br><br>";
    matrix.forEach(row => {
        display += row.join(" &nbsp; ") + "<br>";
    });
    outputEl.innerHTML = display;
}

// Q3: Counting 1 to 10
function q3() {
    let res = "";
    for (let i = 1; i <= 10; i++) res += i + (i < 10 ? ", " : "");
    outputEl.innerHTML = "<strong>Counting 1-10:</strong><br>" + res;
}

// Q4: Multiplication Table
function q4() {
    let num = +prompt("Enter table number:");
    let len = +prompt("Enter table length:");
    if(!num || !len) return;
    
    let res = `<strong>Table of ${num} (Length: ${len}):</strong><br><br>`;
    for (let i = 1; i <= len; i++) {
        res += `${num} x ${i} = ${num * i}<br>`;
    }
    outputEl.innerHTML = res;
}

// Q5: Fruits Array
function q5() {
    let fruits = ["apple", "banana", "mango", "orange", "strawberry"];
    let res = "<strong>Fruits List:</strong><br><ol>";
    fruits.forEach(f => res += `<li>${f}</li>`);
    res += "</ol>";
    outputEl.innerHTML = res;
}

// Q6: Series Generation
function q6() {
    let c = "", r = "", e = "", o = "", s = "";
    for(let i=1; i<=15; i++) c += i + " ";
    for(let i=10; i>=1; i--) r += i + " ";
    for(let i=0; i<=20; i+=2) e += i + " ";
    for(let i=1; i<=19; i+=2) o += i + " ";
    for(let i=2; i<=20; i+=2) s += i + "k ";

    outputEl.innerHTML = `
        <strong>Counting:</strong> ${c}<br>
        <strong>Reverse:</strong> ${r}<br>
        <strong>Even:</strong> ${e}<br>
        <strong>Odd:</strong> ${o}<br>
        <strong>Series:</strong> ${s}
    `;
}

// Q7: Search
function q7() {
    let items = ["cake", "apple pie", "cookie", "chips", "patties"];
    let search = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase();
    let found = items.includes(search);
    outputEl.innerHTML = found ? 
        `Yes! <strong>${search}</strong> is available at index ${items.indexOf(search)} in our bakery.` : 
        `We are sorry. <strong>${search}</strong> is not available in our bakery.`;
}

// Q8: Largest Number
function q8() {
    let A = [24, 53, 78, 91, 12];
    outputEl.innerHTML = `Array: [${A}]<br><strong>Largest Number:</strong> ${Math.max(...A)}`;
}

// Q9: Smallest Number
function q9() {
    let A = [24, 53, 78, 91, 12];
    outputEl.innerHTML = `Array: [${A}]<br><strong>Smallest Number:</strong> ${Math.min(...A)}`;
}

// Q10: Multiples of 5
function q10() {
    let res = "";
    for (let i = 5; i <= 100; i += 5) res += i + " ";
    outputEl.innerHTML = "<strong>Multiples of 5 (1-100):</strong><br>" + res;
}

