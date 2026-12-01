import CreateCards from "../src/createCards";
import { describe, it, expect } from "vitest";

describe("example.CreateCards", () => {
  const suits = ["Hearts", "Diamonds", "Clubs", "Spades"];
  const values = [
    "Ace",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "Jack",
    "King",
    "Queen",
  ];

  it("should return an array", () => {
    const cardsResult = CreateCards({ suits, values });
    expect(Array.isArray(cardsResult)).toBe(true);
  });
  it("should create a deck of 52 cards", () => {
    const cardsResult = CreateCards({ suits, values });
    expect(cardsResult).toHaveLength(52);
  });
  it("should throw an error if suits or values are not standard lenght", () => {
    const cardsResult = () =>
      CreateCards({
        suits: ["Hearts", "Diamonds", "Clubs"],
        values: ["Ace", "2", "3"],
      });
    expect(cardsResult).toThrow();
  });
  it("should throw an error if suits or values are not array", () => {
    const cardsResult = () =>
      CreateCards({
        suits: ["Hearts, Diamonds, Clubs, Spades"],
        values: "Ace, 2, 3, 4, 5, 6, 7, 8, 9, 10, Jack, King, Queen",
      });
    expect(cardsResult).toThrow();
  });

  it("should create card objects with {suit, value} properties", () => {
    const cardsResult = CreateCards({ suits, values });
    const card = cardsResult[0];
    expect(card).toBeTypeOf("object");
    expect(card).toHaveProperty("suit");
    expect(card).toHaveProperty("value");
  });

  it("should create combination of suits and values", () => {
    const cardsResult = CreateCards({ suits, values });
    const tenOfHearts = cardsResult.find(
      (card) => card.suit === "Hearts" && card.value === "10",
    );
    const aceOfSpades = cardsResult.find(
      (card) => card.suit === "Spades" && card.value === "Ace",
    );
    expect(aceOfSpades).toBeDefined();
    expect(tenOfHearts).toBeDefined();
  });
});
