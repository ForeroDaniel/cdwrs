function hamming(firstString, secondString) {
  let distance = 0;
  for (let position = 0; position < firstString.length; position++) {
    if (firstString[position] !== secondString[position]) {
      distance++;
    }
  }
  return distance;
}
