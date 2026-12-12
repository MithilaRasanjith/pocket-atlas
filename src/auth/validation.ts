export type Fields = {
  firstName: string;
  email: string;
  username: string;
  password: string;
};
export function validate(fields: Fields, register: boolean) {
  const { firstName, email, username, password } = fields;
  if (register && firstName.trim().length < 2)
    return "Enter a name with at least two characters.";
  if (register && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    return "Enter a valid email address.";
  if (!/^[\w.-]{3,30}$/.test(username.trim()))
    return "Use 3–30 letters, digits, dots, underscores or hyphens for your username.";
  if (password.trim().length < 6)
    return "Your password must have at least six characters.";
  return "";
}
