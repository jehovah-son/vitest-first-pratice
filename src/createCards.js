export default function CreateCards({ suits, values }) {
  let cards = [];
  for (const suit in suits) {
    for (const value in values) {
      cards.push(`${value} of ${suit}`);
    }
  }
  if (suits.length !== 4 || values.length !== 13) {
    throw new Error("Invalid suits or values length");
  }

  if (!Array.isArray(suits) || !Array.isArray(values)) {
    throw new Error("Must be an array");
  }

  return cards;
}
