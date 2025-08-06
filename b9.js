"use strict";
function parseNumber(value) {
    let n = Number(value);
    return Number.isNaN(n) ? null : n;
}
function add(a, b) {
    return a + b;
}
function subtract(a, b) {
    return a - b;
}
function multiply(a, b) {
    return a * b;
}
function divide(a, b) {
    if (b === 0)
        return "Khong the chia cho 0";
    return a / b;
}
function power(base, exponent) {
    return Math.pow(base, exponent);
}
function sqrt(base, root) {
    return Math.pow(base, 1 / root);
}
function factorial(n) {
    if (n < 0)
        return "Khong the tinh giai thua so am";
    if (!Number.isInteger(n))
        return "Giai thua chi tinh cho so nguyen";
    let result = 1;
    for (let i = 1; i <= n; i++)
        result *= i;
    return result;
}
function getInputs() {
    let val1 = document.getElementById("input1").value;
    let val2 = document.getElementById("input2").value;
    return [parseNumber(val1), parseNumber(val2)];
}
function showResult(res) {
    document.getElementById("result").innerText = `Ket qua: ${res}`;
}
document.getElementById("btnAdd").onclick = () => {
    let [a, b] = getInputs();
    if (a === null || b === null)
        return showResult("Khong hop le");
    showResult(add(a, b));
};
document.getElementById("btnSub").onclick = () => {
    let [a, b] = getInputs();
    if (a === null || b === null)
        return showResult("Khong hop le");
    showResult(subtract(a, b));
};
document.getElementById("btnMul").onclick = () => {
    let [a, b] = getInputs();
    if (a === null || b === null)
        return showResult("Khong hop le");
    showResult(multiply(a, b));
};
document.getElementById("btnDiv").onclick = () => {
    let [a, b] = getInputs();
    if (a === null || b === null)
        return showResult("Khong hop le");
    showResult(divide(a, b));
};
document.getElementById("btnPow").onclick = () => {
    let [a, b] = getInputs();
    if (a === null || b === null)
        return showResult("Khong hop le");
    showResult(power(a, b));
};
document.getElementById("btnSqrt").onclick = () => {
    let [a, b] = getInputs();
    if (a === null || b === null)
        return showResult("Khong hop le");
    showResult(sqrt(a, b));
};
document.getElementById("btnFact").onclick = () => {
    let val1 = document.getElementById("input1").value;
    let a = parseNumber(val1);
    if (a === null)
        return showResult("Khong hop le");
    showResult(factorial(a));
};
