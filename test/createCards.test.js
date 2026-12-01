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
});
