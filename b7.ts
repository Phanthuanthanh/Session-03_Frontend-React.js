let a: string = "Phan Thuan Thanh";
let value: string = "";

for (let char of a) {
  if (!value.includes(char)) {
    value += char;
  }
}
console.log(value); 
