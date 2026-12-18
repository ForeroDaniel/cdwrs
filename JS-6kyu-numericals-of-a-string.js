function numericals(s){
  const timesSeenBySymbol = new Map();
  let result = "";
  for (const symbol of s) {
    const timesSeen = (timesSeenBySymbol.get(symbol) || 0) + 1;
    timesSeenBySymbol.set(symbol, timesSeen);
    result += timesSeen;
  }
  return result;
}
