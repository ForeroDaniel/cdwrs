function isAValidMessage(message){
  const sections = message.match(/\d+|\D+/g) || [];

  for (let index = 0; index < sections.length; index += 2) {
    const expectedLength = Number(sections[index]);
    const word = sections[index + 1] || "";

    if (word.length !== expectedLength) {
      return false;
    }
  }

  return true;
}
