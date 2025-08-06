"use strict";
function parseNumber(value) {
    let n = Number(value);
    return Number.isNaN(n) ? null : n;
}
function cong(a, b) {
    let numA = parseNumber(a);
    let numB = parseNumber(b);
    if (numA === null || numB === null)
        return "Khong hop le";
    return numA + numB;
}
function tru(a, b) {
    let numA = parseNumber(a);
    let numB = parseNumber(b);
    if (numA === null || numB === null)
        return "Khong hop le";
    return numA - numB;
}
function nhan(a, b) {
    let numA = parseNumber(a);
    let numB = parseNumber(b);
    if (numA === null || numB === null)
        return "Khong hop le";
    return numA * numB;
}
function chia(a, b) {
    let numA = parseNumber(a);
    let numB = parseNumber(b);
    if (numA === null || numB === null)
        return "Khong hop le";
    if (numB === 0)
        return "Khong chia duoc cho 0";
    return numA / numB;
}
console.log(cong(5, "3")); // 8
console.log(tru("10", 4)); // 6
console.log(nhan("2", "5")); // 10
console.log(chia("20", "4")); // 5
console.log(cong("abc", 5)); // Giá trị không hợp lệ
