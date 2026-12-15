function nameInStr(str, name) {
  const lowerStr = str.toLowerCase();
  const lowerName = name.toLowerCase();
  let nameIndex = 0;

  for (const letter of lowerStr) {
    if (letter === lowerName[nameIndex]) {
      nameIndex++;
    }
  }

  return nameIndex === lowerName.length;
}
