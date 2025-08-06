function parseNumber(value: string): number | null {
  let n = Number(value);
  return Number.isNaN(n) ? null : n;
}

function add(a: number, b: number): number {
  return a + b;
}
function subtract(a: number, b: number): number {
  return a - b;
}
function multiply(a: number, b: number): number {
  return a * b;
}
function divide(a: number, b: number): number | string {
  if (b === 0)
    return "Khong the chia cho 0";
  return a / b;
}

function power(base: number, exponent: number): number {
  return Math.pow(base, exponent);
}
function sqrt(base: number, root: number): number {
  return Math.pow(base, 1 / root);
}
function factorial(n: number): number | string {
  if (n < 0) 
    return "Khong the tinh giai thua so am";
  if (!Number.isInteger(n)) 
    return "Giai thua chi tinh cho so nguyen";
  let result = 1;
  for (let i = 1; i <= n; i++) result *= i;
  return result;
}

function getInputs(): [number | null, number | null] {
  let val1 = (document.getElementById("input1") as HTMLInputElement).value;
  let val2 = (document.getElementById("input2") as HTMLInputElement).value;
  return [parseNumber(val1), parseNumber(val2)];
}

function showResult(res: number | string) {
  (document.getElementById("result") as HTMLElement).innerText = `Ket qua: ${res}`;
}

(document.getElementById("btnAdd") as HTMLElement).onclick = () => {
  let [a, b] = getInputs();
  if (a === null || b === null) return showResult("Khong hop le");
  showResult(add(a, b));
};

(document.getElementById("btnSub") as HTMLElement).onclick = () => {
  let [a, b] = getInputs();
  if (a === null || b === null) return showResult("Khong hop le");
  showResult(subtract(a, b));
};

(document.getElementById("btnMul") as HTMLElement).onclick = () => {
  let [a, b] = getInputs();
  if (a === null || b === null) return showResult("Khong hop le");
  showResult(multiply(a, b));
};

(document.getElementById("btnDiv") as HTMLElement).onclick = () => {
  let [a, b] = getInputs();
  if (a === null || b === null) return showResult("Khong hop le");
  showResult(divide(a, b));
};

(document.getElementById("btnPow") as HTMLElement).onclick = () => {
  let [a, b] = getInputs();
  if (a === null || b === null) return showResult("Khong hop le");
  showResult(power(a, b));
};

(document.getElementById("btnSqrt") as HTMLElement).onclick = () => {
  let [a, b] = getInputs();
  if (a === null || b === null) return showResult("Khong hop le");
  showResult(sqrt(a, b));
};

(document.getElementById("btnFact") as HTMLElement).onclick = () => {
  let val1 = (document.getElementById("input1") as HTMLInputElement).value;
  let a = parseNumber(val1);
  if (a === null) return showResult("Khong hop le");
  showResult(factorial(a));
};
