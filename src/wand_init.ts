import { addAlwaysCast, guessWandLevel, numberOfAlwaysCasts } from "./lib";

const wand = GetUpdatedEntityID();

if (numberOfAlwaysCasts(wand) == 0) {
  const [x, y] = EntityGetTransform(wand);
  const level = guessWandLevel(wand);
  addAlwaysCast(wand, x, y, level);
}
