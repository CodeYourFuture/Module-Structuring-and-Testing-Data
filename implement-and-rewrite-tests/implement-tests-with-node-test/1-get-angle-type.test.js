import assert from "node:assert";
import test from "node:test";

import { getAngleType } from "../implement/1-get-angle-type.js";

// TODO: Write tests to cover all cases, including boundary and invalid cases.
// Example: Identify Right Angles

test("Classifies right angles", () => {
  const right = getAngleType(90);
  assert.equal(right, "Right angle");
});

test(`should return "Right angle" when angle is 90`, () => {
 assert.equal(getAngleType(90)).toEqual("Right angle");
 assert.equal()
});
// Case 1: Acute angles
test(`should return "Acute angle" when (0 < angle < 90)`, () => {
  // Test various acute angles, including boundary cases
  expect(getAngleType(1)).toEqual("Acute angle");
  expect(getAngleType(45)).toEqual("Acute angle");
  expect(getAngleType(89)).toEqual("Acute angle");
});

// Case 2: Right angle

// Case 3: Obtuse angles
test(`should return "Obtuse angle" when angel is >90 & <180`, () => {
  expect(getAngleType(100)).toEqual("Obtuse angle");
  expect(getAngleType(95)).toEqual("Obtuse angle");
});
// Case 4: Straight angle
test(`should return "Straight angle" when angle === 180`, () => {
  expect(getAngleType(180)).toEqual("Straight angle");
});
// Case 5: Reflex angles
test('should return "Reflex angle" when 180 < angle < 360', () => {
  expect(getAngleType(181)).toEqual("Reflex angle");
  expect(getAngleType(260)).toEqual("Reflex angle");
  expect(getAngleType(359)).toEqual("Reflex angle");
});

// Case 6: Invalid angles
test('should return "Invalid angle" for angles outside the valid range', () => {
  expect(getAngleType(0)).toEqual("Invalid angle");
  expect(getAngleType(-10)).toEqual("Invalid angle");
  expect(getAngleType(360)).toEqual("Invalid angle");
  expect(getAngleType(500)).toEqual("Invalid angle");
});
