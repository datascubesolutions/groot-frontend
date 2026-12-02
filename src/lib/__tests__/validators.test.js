import {
  combineValidators,
  createValidator,
  validateEmail,
  validateMaxLength,
  validateMinLength,
  validateRequired,
} from "../validators/rules";

describe("form validators", () => {
  it("validates email addresses", () => {
    expect(validateEmail("person@example.com")).toBeUndefined();
    expect(validateEmail("not-an-email")).toMatch(/valid email/);
    expect(validateEmail("")).toBeUndefined();
  });

  it("treats blank strings as missing for required fields", () => {
    const required = validateRequired();
    expect(required("   ")).toBe("This field is required");
    expect(required(null)).toBe("This field is required");
    expect(required("x")).toBeUndefined();
  });

  it("enforces length bounds", () => {
    expect(validateMinLength(3)("ab")).toMatch(/at least 3/);
    expect(validateMaxLength(3)("abcd")).toMatch(/no more than 3/);
    expect(validateMinLength(3)("abc")).toBeUndefined();
  });

  it("reports the first failing rule per field", () => {
    const validate = createValidator({
      email: [validateRequired("Email is required"), validateEmail],
      name: [validateRequired()],
    });
    expect(validate({ email: "", name: "Sam" })).toEqual({
      email: "Email is required",
    });
    expect(validate({ email: "bad", name: "" })).toEqual({
      email: "Please enter a valid email address",
      name: "This field is required",
    });
  });

  it("combines validators in order", () => {
    const v = combineValidators(validateRequired(), validateMinLength(2));
    expect(v("")).toBe("This field is required");
    expect(v("a")).toMatch(/at least 2/);
    expect(v("ab")).toBeUndefined();
  });
});
