function mostMoney(students) {
  const totals = students.map(student => ({
    name: student.name,
    total: student.fives * 5 + student.tens * 10 + student.twenties * 20
  }));
  const allTotalsEqual = totals.every(entry => entry.total === totals[0].total);
  if (allTotalsEqual && totals.length > 1) {
    return "all";
  }
  const richest = totals.reduce((best, current) => current.total > best.total ? current : best);
  return richest.name;
}
