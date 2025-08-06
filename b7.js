"use strict";
let a = "Phan Thuan Thanh";
let value = "";
for (let char of a) {
    if (!value.includes(char)) {
        value += char;
    }
}
console.log(value);
