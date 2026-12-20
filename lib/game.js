import { config } from '@/config';

export const getMode = (key) => config.modes[key] ?? config.modes[config.defaultMode];
export const randInt = (n) => Math.floor(Math.random() * n);
export const hueFor = (n) => (n * 47 + 200) % 360;

export const numbersFor = (key) => {
  const { min, max } = getMode(key);
  return Array.from({ length: max - min + 1 }, (_, i) => min + i);
};

export const pickTarget = (key) => {
  const nums = numbersFor(key);
  return nums[randInt(nums.length)] * nums[randInt(nums.length)];
};

// Every pair [a, b] (a <= b) in the mode's range whose product is the target.
export const waysToMake = (target, key) => {
  const nums = numbersFor(key);
  return nums.flatMap((a) => nums.filter((b) => b >= a && a * b === target).map((b) => [a, b]));
};
