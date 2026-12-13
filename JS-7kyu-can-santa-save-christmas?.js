function determineTime(durations) {
  const secondsInADay = 24 * 60 * 60;

  const totalSeconds = durations.reduce((total, duration) => {
    const [hours, minutes, seconds] = duration.split(":").map(Number);
    return total + hours * 3600 + minutes * 60 + seconds;
  }, 0);

  return totalSeconds <= secondsInADay;
}
