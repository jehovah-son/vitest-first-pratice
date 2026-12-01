export default function CreateCards({ suits, values }) {
  let cards = [];
  for (const suit in suits) {
    for (const value in values) {
      cards.push(`${value} of ${suit}`);
    }
  }
  return cards;
}
