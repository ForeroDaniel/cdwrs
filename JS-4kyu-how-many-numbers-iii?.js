function findAll(sum, count) {
  const waysCache = new Map()

  function countWays(remainingSum, remainingCount, minDigit) {
    if (remainingCount === 0) return remainingSum === 0 ? 1 : 0
    const cacheKey = remainingSum + ',' + remainingCount + ',' + minDigit
    if (waysCache.has(cacheKey)) return waysCache.get(cacheKey)
    let total = 0
    for (let digit = minDigit; digit <= 9 && digit <= remainingSum; digit++) {
      total += countWays(remainingSum - digit, remainingCount - 1, digit)
    }
    waysCache.set(cacheKey, total)
    return total
  }

  function buildNumber(preferLargestDigit) {
    let result = ''
    let remainingSum = sum
    let minDigit = 1
    for (let position = 0; position < count; position++) {
      const remainingCount = count - position - 1
      const candidates = []
      for (let digit = minDigit; digit <= 9; digit++) candidates.push(digit)
      if (preferLargestDigit) candidates.reverse()
      for (const digit of candidates) {
        if (digit > remainingSum) continue
        if (countWays(remainingSum - digit, remainingCount, digit) > 0) {
          result += digit
          remainingSum -= digit
          minDigit = digit
          break
        }
      }
    }
    return result
  }

  const totalNumbers = countWays(sum, count, 1)
  if (totalNumbers === 0) return []
  return [totalNumbers, buildNumber(false), buildNumber(true)]
}
