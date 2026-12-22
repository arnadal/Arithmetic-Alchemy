export const randInt = (n) => Math.floor(Math.random() * n);
export const hueFor = (n) => (n * 47 + 200) % 360;

export const numbersFor = ({ min, max }) => Array.from({ length: max - min + 1 }, (_, i) => min + i);

export const pickTarget = (cls) => {
  const nums = numbersFor(cls);
  return nums[randInt(nums.length)] * nums[randInt(nums.length)];
};

// Every pair [a, b] (a <= b) in the class's range whose product is the target.
export const waysToMake = (target, cls) => {
  const nums = numbersFor(cls);
  return nums.flatMap((a) => nums.filter((b) => b >= a && a * b === target).map((b) => [a, b]));
};
