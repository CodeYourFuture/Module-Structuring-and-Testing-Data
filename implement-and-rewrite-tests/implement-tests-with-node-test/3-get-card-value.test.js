
import assert from "node:assert";
import test from "node:test";

import { getCardValue } from "../implement/3-get-card-value.js";

// Test Ace
test("Ace returns 11", () => {
  assert.equal(getCardValue("A♠"), 11);
});

// Test number cards
test("Number cards return their numerical value", () => {
  assert.equal(getCardValue("2♥"), 2);
  assert.equal(getCardValue("5♦"), 5);
  assert.equal(getCardValue("9♠"), 9);
  assert.equal(getCardValue("10♥"), 10);
});

// Test face cards
test("Jack, Queen and King return 10", () => {
  assert.equal(getCardValue("J♣"), 10);
  assert.equal(getCardValue("Q♦"), 10);
  assert.equal(getCardValue("K♦"), 10);
});

// Test all four suits
test("All four suits are valid", () => {
  assert.equal(getCardValue("5♠"), 5);
  assert.equal(getCardValue("5♥"), 5);
  assert.equal(getCardValue("5♦"), 5);
  assert.equal(getCardValue("5♣"), 5);
});

// Test invalid suit
test("Invalid suit throws an error", () => {
  assert.throws(() => getCardValue("9X"), /Invalid card/);
});

// Test invalid rank
test("Invalid rank throws an error", () => {
  assert.throws(() => getCardValue("15♠"), /Invalid card/);
});

// Test empty string
test("Empty string throws an error", () => {
  assert.throws(() => getCardValue(""), /Invalid card/);
});

// Test missing suit
test("Missing suit throws an error", () => {
  assert.throws(() => getCardValue("9"), /Invalid card/);
});

// Test missing rank
test("Missing rank throws an error", () => {
  assert.throws(() => getCardValue("♠"), /Invalid card/);
});

// Test arbitrary invalid string
test("Invalid string throws an error", () => {
  assert.throws(() => getCardValue("invalid"), /Invalid card/);
});
