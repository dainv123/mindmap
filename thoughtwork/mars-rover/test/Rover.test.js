import { Rover } from '../src/Rover.js';
import { Direction } from '../src/Direction.js';

describe('Mars Rover', () => {
  test('should initialize with position and direction', () => {
    const rover = new Rover(0, 0, Direction.N);
    const position = rover.getPosition();

    expect(position.x).toBe(0);
    expect(position.y).toBe(0);
    expect(position.direction).toBe(Direction.N);
  });

  describe('Movement', () => {
    test('should move North', () => {
      const rover = new Rover(0, 0, Direction.N);
      rover.execute('M');
      
      const position = rover.getPosition();
      expect(position.x).toBe(0);
      expect(position.y).toBe(1);
      expect(position.direction).toBe(Direction.N);
    });

    // TODO: Add tests for moving E, S, W
  });

  describe('Rotation', () => {
    test('should turn left from North to West', () => {
      const rover = new Rover(0, 0, Direction.N);
      rover.execute('L');
      
      const position = rover.getPosition();
      expect(position.direction).toBe(Direction.W);
    });

    test('should turn right from North to East', () => {
      const rover = new Rover(0, 0, Direction.N);
      rover.execute('R');
      
      const position = rover.getPosition();
      expect(position.direction).toBe(Direction.E);
    });

    // TODO: Add tests for all rotation combinations
  });

  describe('Complex commands', () => {
    test('should execute LMLMLMLMM', () => {
      const rover = new Rover(1, 2, Direction.N);
      rover.execute('LMLMLMLMM');
      
      const position = rover.getPosition();
      expect(position.x).toBe(1);
      expect(position.y).toBe(3);
      expect(position.direction).toBe(Direction.N);
    });

    // TODO: Add more complex test cases
  });

  describe('Edge cases', () => {
    test('should throw error for empty command string', () => {
      const rover = new Rover(0, 0, Direction.N);
      expect(() => rover.execute('')).toThrow(new Error('empty command string'))
    })

    test('should throw error for invalid command string', () => {
      const rover = new Rover(0, 0, Direction.N);
      expect(() => rover.execute('X')).toThrow(new Error('invalid command string'))
    })

    test('should throw error for negative coordinates', () => {
      const rover = new Rover(-10, 0, Direction.N);
      expect(() => rover.execute('R')).toThrow(new Error('negative coordinates'))
    })
  })

  // TODO: Add edge case tests
  // - Empty command string
  // - Unknown command character
  // - Negative coordinates
});
