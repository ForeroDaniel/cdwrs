function countOnBits(number) {
  let onBits = 0;
  while (number > 0) {
    onBits += number & 1;
    number = number >>> 1;
  }
  return onBits;
}

function sortByBit(arr) {
  arr.sort((first, second) => {
    const bitsDifference = countOnBits(first) - countOnBits(second);
    return bitsDifference !== 0 ? bitsDifference : first - second;
  });
}
