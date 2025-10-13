import { MovieType } from "./Movie.js";

const MAX_DAYS = 1000;
const TRANSFER_DAYS = 3;
const DOCUMENTARY_BASE_AMOUNT = 2.5;
const DOCUMENTARY_TRANSFER_AMOUNT = 2;

class RentalCalculatorRelease {
  calculateAmount(days) {
    return days * 3;
  }

  calculatePoints(days) {
    let points = 1;

    if (days >= 2) {
      points++;
    }

    return points;
  }
}

class RentalCalculatorDocumentary {
  calculateAmount(days) {
    let amount = 2.5;

    if (days > 3) {
      amount += (days - 3) * 2;
    }

    return amount;
  }

  calculatePoints() {
    return 1
  }
}

const calculatorMap = {
  [MovieType.NEW_RELEASE]: new RentalCalculatorRelease(),
  [MovieType.DOCUMENTARY]: new RentalCalculatorDocumentary()
}


export class RentalCalculator {
  // static instance = null;

  // static setInstance(instance) {
  //   this.instance = instance;
  // }

  static calculateAmount(rental) {
    return calculatorMap[rental.movie.type].calculateAmount(rental.daysRented)


    // if (rental.daysRented < 0) {
    //   throw new Error()
    // }

    // let amount = 0;

    // switch (rental.movie.type) {
    //   case MovieType.REGULAR:
    //     amount = 2;
    //     if (rental.daysRented > 2) {
    //       amount += (rental.daysRented - 2) * 1.5;
    //     }
    //     break;

    //   case MovieType.NEW_RELEASE:
    //     amount = rental.daysRented * 3;
    //     break;

    //   case MovieType.CHILDREN:
    //     amount = 1.5;
    //     if (rental.daysRented > 3) {
    //       amount += (rental.daysRented - 3) * 1.5;
    //     }
    //     break;

    //   case MovieType.DOCUMENTARY:
    //     amount = 2.5;
    //     // TODO: Implement documentary pricing
    //     if (rental.daysRented > 3) {
    //       amount += (rental.daysRented - 3) * 2;
    //     }

    //     break;
    // }

    // return amount;
  }

  static calculatePoints(rental) {
    return calculatorMap[rental.movie.type].calculatePoints(rental.daysRented);
    // if (this.instance) {
    //   return this.instance.calculatePoints(rental);
    // }
    // let points = 1;

    // if (
    //   rental.movie.type === MovieType.NEW_RELEASE &&
    //   rental.daysRented >= 2
    // ) {
    //   points++;
    // }

    // if (rental.movie.type === MovieType.DOCUMENTARY) {
    //   // TODO: Implement (always 1 point)
    //   points = 1;
    // }

    // return points;
  }
}
