function testit(firstList, secondList) {
  const uniqueFromFirst = [...new Set(firstList)];
  const uniqueFromSecond = [...new Set(secondList)];
  const combinedValues = [...uniqueFromFirst, ...uniqueFromSecond];
  return combinedValues.sort((left, right) => left - right);
}
