export class Hotel {
  constructor(name, rating, regularWeekdayRate, regularWeekendRate, rewardWeekdayRate, rewardWeekendRate) {
    this.name = name;
    this.rating = rating;
    this.regularWeekdayRate = regularWeekdayRate;
    this.regularWeekendRate = regularWeekendRate;
    this.rewardWeekdayRate = rewardWeekdayRate;
    this.rewardWeekendRate = rewardWeekendRate;
  }

  // TODO: Implement methods
  // - calculateCost(customerType, dates)
  // - isWeekend(date)
  // - getRateForDate(customerType, date)
  // - getTotalCost(customerType, dates)
}