const DIRECTIONS = {
  N: {
    L: 'W',
    R: 'E',
    run: (_this) => _this.y++
  },
  E: {
    L: 'N',
    R: 'S',
    run: (_this) => _this.x++
  },
  S: {
    L: 'E',
    R: 'W',
    run: (_this) => _this.y--
  },
  W: {
    L: 'S',
    R: 'N',
    run: (_this) => _this.x--
  }
}

export class Rover {
  constructor(x, y, direction) {
    this.x = x;
    this.y = y;
    this.direction = direction;
  }

  execute(commands) {
    // TODO: Implement command execution
    // Loop through each command character
    // - 'L' = turn left
    // - 'R' = turn right
    // - 'M' = move forward
    const commandMap = {
      L: () => this.turnLeft(),
      R: () => this.turnRight(),
      M: () => this.move()
    };

    if (!commands) {
      throw new Error('empty command string');
    }

    [...commands].forEach(command => {
      if (!commandMap[command]) {
        throw new Error('invalid command string');
      } else if (this.x < 0 || this.y < 0) {
        throw new Error('negative coordinates');
      } else {
        commandMap[command]();
      }

      // if (command === 'L') {
      //   this.turnLeft()
      // } else if (command === 'R') {
      //   this.turnRight()
      // } else if (command === 'M') {
      //   this.move()
      // }
    })
  }

  turnLeft() {
    // TODO: Rotate direction 90° left
    // N → W → S → E → N
    this.direction = DIRECTIONS[this.direction].L
  }

  turnRight() {
    // TODO: Rotate direction 90° right
    // N → E → S → W → N
    this.direction = DIRECTIONS[this.direction].R
  }

  move() {
    // TODO: Move 1 step in current direction
    // N: y+1, S: y-1, E: x+1, W: x-1
    DIRECTIONS[this.direction].run(this)
  }

  getPosition() {
    return {
      x: this.x,
      y: this.y,
      direction: this.direction
    };
  }
}
