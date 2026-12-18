import { normalizePhone } from "../phone";

describe("normalizePhone", () => {
  it.each([
    ["+1 (555) 000-0000", "+15550000000"],
    ["555.123.4567", "5551234567"],
    ["098765 43210", "9876543210"],
    ["0091 98765 43210", "+919876543210"],
    ["+44 (0)20 7946 0958", "+442079460958"],
  ])("accepts %s", (input, expected) => {
    expect(normalizePhone(input)).toBe(expected);
  });

  it.each(["", "12345", "0000000000", "call me maybe", "1".repeat(17)])(
    "rejects %s",
    (input) => {
      expect(normalizePhone(input)).toBeNull();
    }
  );

  it("rejects a missing value", () => {
    expect(normalizePhone(undefined)).toBeNull();
  });
});
