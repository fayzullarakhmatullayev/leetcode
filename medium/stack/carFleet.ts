function carFleet(target: number, position: number[], speed: number[]): number {
  const cars = Object.entries(position).sort((a, b) => b[1] - a[1]);

  let fleets = 0;
  let lastFleetTime = 0;

  for (const [index, pos] of cars) {
    const time = (target - Number(pos)) / speed[Number(index)];

    if (time > lastFleetTime) {
      fleets++;
      lastFleetTime = time;
    }
  }

  return fleets;
}

// THE BEST SOLUTION
function carFleet2(target: number, position: number[], speed: number[]): number {
  const times = new Array(target).fill(0);

  for (let i = 0; i < position.length; i++) {
    times[position[i]] = (target - position[i]) / speed[i];
  }

  let time = 0;
  let fleet = 0;

  for (let i = target - 1; i >= 0; i--) {
    if (times[i] > time) {
      fleet++;
      time = times[i];
    }
  }

  return fleet;
}

const target = 12;
const position = [10, 8, 0, 5, 3];
const speed = [2, 4, 1, 1, 3];

console.log(carFleet(target, position, speed)); // 3
