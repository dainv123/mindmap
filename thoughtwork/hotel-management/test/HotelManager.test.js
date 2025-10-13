import { HotelManager } from '../src/HotelManager.js';
import { Hotel } from '../src/Hotel.js';

describe('Hotel Management System', () => {
  let hotelManager;

  beforeEach(() => {
    hotelManager = new HotelManager();
  });

  describe('Hotel Creation', () => {
    test('should create a hotel with all properties', () => {
      // TODO: Implement test
      // const hotel = new Hotel("Lakewood", 3, 110, 90, 80, 80);
      // expect(hotel.name).toBe("Lakewood");
      // expect(hotel.rating).toBe(3);
      // expect(hotel.regularWeekdayRate).toBe(110);
    });
  });

  describe('Date Parsing', () => {
    test('should parse date string correctly', () => {
      // TODO: Implement test
      // const dates = hotelManager.parseDates("16Mar2009(mon), 17Mar2009(tues), 18Mar2009(wed)");
      // expect(dates).toHaveLength(3);
      // expect(dates[0].getDay()).toBe(1); // Monday
    });

    test('should identify weekends correctly', () => {
      // TODO: Implement test
      // const hotel = new Hotel("Test", 3, 100, 150, 80, 120);
      // const monday = new Date("2009-03-16");
      // const saturday = new Date("2009-03-21");
      // expect(hotel.isWeekend(monday)).toBe(false);
      // expect(hotel.isWeekend(saturday)).toBe(true);
    });
  });

  describe('Cost Calculation', () => {
    test('should calculate cost for regular customer on weekdays', () => {
      // TODO: Implement test
      // const hotel = new Hotel("Lakewood", 3, 110, 90, 80, 80);
      // const dates = [new Date("2009-03-16"), new Date("2009-03-17")];
      // const cost = hotel.getTotalCost("Regular", dates);
      // expect(cost).toBe(220); // 110 * 2
    });

    test('should calculate cost for reward customer on weekends', () => {
      // TODO: Implement test
      // const hotel = new Hotel("Lakewood", 3, 110, 90, 80, 80);
      // const dates = [new Date("2009-03-21"), new Date("2009-03-22")];
      // const cost = hotel.getTotalCost("Reward", dates);
      // expect(cost).toBe(160); // 80 * 2
    });
  });

  describe('Hotel Recommendation', () => {
    test('should recommend Lakewood for regular customer on weekdays', () => {
      // TODO: Implement test
      // const recommendation = hotelManager.findBestHotel("Regular", "16Mar2009(mon), 17Mar2009(tues), 18Mar2009(wed)");
      // expect(recommendation).toBe("Lakewood");
    });

    test('should recommend Ridgewood for reward customer on weekends', () => {
      // TODO: Implement test
      // const recommendation = hotelManager.findBestHotel("Reward", "26Mar2009(thur), 27Mar2009(fri), 28Mar2009(sat)");
      // expect(recommendation).toBe("Ridgewood");
    });

    test('should break tie by hotel rating when costs are equal', () => {
      // TODO: Implement test
      // Test scenario where two hotels have same cost
      // Higher rated hotel should be recommended
    });
  });
});