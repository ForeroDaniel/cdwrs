function driver(data) {
  const [firstName, middleName, surname, birthDate, gender] = data
  const [day, monthName, year] = birthDate.split('-')
  const monthNames = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
  const monthNumber = monthNames.indexOf(monthName.slice(0, 3).toLowerCase()) + 1
  const genderOffset = gender === 'F' ? 50 : 0
  const surnamePart = surname.slice(0, 5).padEnd(5, '9')
  const decadeDigit = year[2]
  const monthPart = String(monthNumber + genderOffset).padStart(2, '0')
  const dayPart = day.padStart(2, '0')
  const yearDigit = year[3]
  const firstInitial = firstName[0]
  const middleInitial = middleName ? middleName[0] : '9'
  return (surnamePart + decadeDigit + monthPart + dayPart + yearDigit + firstInitial + middleInitial + '9AA').toUpperCase()
}
