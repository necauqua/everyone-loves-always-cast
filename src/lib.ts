import { AddGunActionPermanent } from "data/scripts/gun/procedural/gun_action_utils.lua";

const ACTION_TYPE_PROJECTILE = 0;
const ACTION_TYPE_STATIC_PROJECTILE = 1;
const ACTION_TYPE_MODIFIER = 2;

// translated from gun_procedural.lua
export const addAlwaysCast = (
  endity: EntityID,
  x: number,
  y: number,
  level: number,
) => {
  const p = Random(0, 100);
  let card: string;
  if (p < 77) {
    card = GetRandomActionWithType(x, y, level + 1, ACTION_TYPE_MODIFIER, 666);
  } else if (p < 85) {
    card = GetRandomActionWithType(x, y, level + 1, ACTION_TYPE_MODIFIER, 666);
  } else if (p < 93) {
    card = GetRandomActionWithType(
      x,
      y,
      level + 1,
      ACTION_TYPE_STATIC_PROJECTILE,
      666,
    );
  } else {
    card = GetRandomActionWithType(
      x,
      y,
      level + 1,
      ACTION_TYPE_PROJECTILE,
      666,
    );
  }
  AddGunActionPermanent(endity, card);
};

export const numberOfAlwaysCasts = (wand: EntityID) => {
  const comp = EntityGetFirstComponentIncludingDisabled(
    wand,
    "AbilityComponent",
  );

  if (comp == null) {
    return 0;
  }
  const deck_capacity = ComponentObjectGetValue(
    comp,
    "gun_config",
    "deck_capacity",
  ) as any as number; // meh

  // gun_config.deck_capacity actually counts always casts,
  // and EntityGetWandCapacity does not
  // (actually counts and subtracts them from deck_capacity in -engine aka fast)
  return deck_capacity - EntityGetWandCapacity(wand);
};

export const guessWandLevel = (wand: EntityID) =>
  tonumber(string.match(EntityGetFilename(wand), "/wand_.-_(%d+).-%.xml")) ?? 3;
