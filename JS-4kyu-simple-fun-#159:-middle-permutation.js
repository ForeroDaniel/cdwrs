function middlePermutation(s) {
  const sortedLetters = s.split('').sort();
  const length = sortedLetters.length;
  let prefix = '';
  if (length % 2 === 1) {
    const middleIndex = (length - 1) / 2;
    prefix = sortedLetters.splice(middleIndex, 1)[0];
  }
  const firstIndex = sortedLetters.length / 2 - 1;
  const firstLetter = sortedLetters.splice(firstIndex, 1)[0];
  const remainingDescending = sortedLetters.reverse().join('');
  return prefix + firstLetter + remainingDescending;
}
