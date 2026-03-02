export type User = {
  id: string;
  name: string;
  email: string;
};

export function normalizeUser(user: User): User {
  return {
    id: user.id,
    name: user.name.trim(),
    email: user.email.toLowerCase(),
  };
}

export function isValidEmail(email: string): boolean {
  return email.includes("@");
}
