function onlyDuplicates(str) {
  const characters = [...str]
  const duplicatedCharacters = characters.filter(
    (character) => str.indexOf(character) !== str.lastIndexOf(character)
  )
  return duplicatedCharacters.join('')
}
