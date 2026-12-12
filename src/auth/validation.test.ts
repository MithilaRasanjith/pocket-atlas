import { validate } from "./validation";
const login = {
  firstName: "",
  email: "",
  username: "emilys",
  password: "emilyspass",
};
test("login requires only credentials", () =>
  expect(validate(login, false)).toBe(""));
test("registration rejects invalid email", () =>
  expect(validate({ ...login, firstName: "Ana", email: "a@" }, true)).toMatch(
    /email/,
  ));
test("blank passwords fail even with sufficient length", () =>
  expect(validate({ ...login, password: "        " }, false)).toMatch(
    /password/,
  ));
