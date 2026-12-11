class Warrior {
  constructor() {
    this.totalExperience = 100;
    this.completedTrainings = [];
    this.ranks = ["Pushover", "Novice", "Fighter", "Warrior", "Veteran", "Sage", "Elite", "Conqueror", "Champion", "Master", "Greatest"];
  }

  level() {
    return Math.floor(this.totalExperience / 100);
  }

  rank() {
    return this.ranks[this.rankTier(this.level())];
  }

  experience() {
    return this.totalExperience;
  }

  achievements() {
    return this.completedTrainings;
  }

  rankTier(level) {
    return Math.floor(level / 10);
  }

  addExperience(points) {
    this.totalExperience = Math.min(this.totalExperience + points, 10000);
  }

  training([description, points, minimumLevel]) {
    if (this.level() < minimumLevel) {
      return "Not strong enough";
    }
    this.addExperience(points);
    this.completedTrainings.push(description);
    return description;
  }

  battle(enemyLevel) {
    if (enemyLevel < 1 || enemyLevel > 100) {
      return "Invalid level";
    }

    const ownLevel = this.level();
    const difference = enemyLevel - ownLevel;
    const enemyIsHigherRank = this.rankTier(enemyLevel) > this.rankTier(ownLevel);

    if (enemyIsHigherRank && difference >= 5) {
      return "You've been defeated";
    }

    if (difference > 0) {
      this.addExperience(20 * difference * difference);
      return "An intense fight";
    }
    if (difference === 0) {
      this.addExperience(10);
      return "A good fight";
    }
    if (difference === -1) {
      this.addExperience(5);
      return "A good fight";
    }
    return "Easy fight";
  }
}
