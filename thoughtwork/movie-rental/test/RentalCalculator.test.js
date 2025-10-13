import { Movie, MovieType } from "../src/Movie.js";
import { Rental } from "../src/Rental.js";
import { RentalCalculator } from "../src/RentalCalculator.js";

describe("RentalCalculator", () => {
  // test("Regular movie less than 2 days", () => {
  //   const movie = new Movie("Inception", MovieType.REGULAR);
  //   const rental = new Rental(movie, 2);

  //   const amount = RentalCalculator.calculateAmount(rental);
  //   const points = RentalCalculator.calculatePoints(rental);

  //   expect(amount).toBe(2);
  //   expect(points).toBe(1);
  // });

  test("New release for 3 days", () => {
    const movie = new Movie("Avengers", MovieType.NEW_RELEASE);
    const rental = new Rental(movie, 3);

    const amount = RentalCalculator.calculateAmount(rental);
    const points = RentalCalculator.calculatePoints(rental);

    expect(amount).toBe(9);
    expect(points).toBe(2);
  });

  // TODO: Write tests for Documentary movie
  test("new documentary movie for 2 days ", () => {
    const movie = new Movie("Documentary 1", MovieType.DOCUMENTARY);
    const rental = new Rental(movie, 2);

    const amount = RentalCalculator.calculateAmount(rental);
    const points = RentalCalculator.calculatePoints(rental);

    expect(amount).toBe(2.5);
    expect(points).toBe(1);
  })

  test("new documentary movie for 5 days ", () => {
    const movie = new Movie("Documentary 1", MovieType.DOCUMENTARY);
    const rental = new Rental(movie, 5);

    const amount = RentalCalculator.calculateAmount(rental);
    const points = RentalCalculator.calculatePoints(rental);

    expect(amount).toBe(6.5); // 2.5 + 2*2
    expect(points).toBe(1);
  })

  // test("new documentary movie for negative days ", () => {
  //   const movie = new Movie("Documentary 1", MovieType.DOCUMENTARY);
  //   const rental = new Rental(movie, -5);

  //   expect(() => RentalCalculator.calculateAmount(rental)).toThrow(Error);
  // })

  test("new documentary movie for maximum days ", () => {
    const movie = new Movie("Documentary 1", MovieType.DOCUMENTARY);
    const rental = new Rental(movie, 1000);

    const amount = RentalCalculator.calculateAmount(rental);
    const points = RentalCalculator.calculatePoints(rental);

    expect(amount).toBe(2.5 + 2 * (1000 - 3));
    expect(points).toBe(1);
  })

  test("new documentary movie for transfer days ", () => {
    const movie = new Movie("Documentary 1", MovieType.DOCUMENTARY);
    const rental = new Rental(movie, 3);

    const amount = RentalCalculator.calculateAmount(rental);
    const points = RentalCalculator.calculatePoints(rental);

    expect(amount).toBe(2.5);
    expect(points).toBe(1);
  })
});
