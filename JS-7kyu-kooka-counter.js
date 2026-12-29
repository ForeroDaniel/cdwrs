var kookaCounter = function(laughing) {
  const sameGenderLaughs = /(Ha)+|(ha)+/g
  const kookaburras = laughing.match(sameGenderLaughs) || []
  return kookaburras.length
}
