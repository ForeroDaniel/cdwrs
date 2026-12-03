function decode(code, n) {
  const keyDigits = String(n).split("").map(Number);
  return code
  .map((number, index) => number - keyDigits[index % keyDigits.length])
  .map(letterNumber => String.fromCharCode(96 + letterNumber))
  .join("");
}
