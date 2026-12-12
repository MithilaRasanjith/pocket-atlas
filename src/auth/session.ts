import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import type { Fields } from "./validation";

export type User = { id: number; firstName: string };
type Session = User & { accessToken: string; expires: number };
const key = "atlas.session";
const native = Platform.OS !== "web";
export async function logout() {
  if (native) await SecureStore.deleteItemAsync(key);
}
export async function restore(): Promise<User | null> {
  const raw = native && (await SecureStore.getItemAsync(key));
  if (!raw) return null;
  const data: Session = JSON.parse(raw);
  if (!data.accessToken || data.expires <= Date.now()) {
    await logout();
    return null;
  }
  return { id: data.id, firstName: data.firstName };
}
export async function authenticate(
  fields: Fields,
  register: boolean,
): Promise<User | null> {
  const { firstName, email, password, username } = fields;
  const credentials = { username: username.trim(), password };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(
      "https://dummyjson.com/" + (register ? "users/add" : "auth/login"),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify(
          register
            ? {
                ...credentials,
                firstName: firstName.trim(),
                email: email.trim(),
              }
            : { ...credentials, expiresInMins: 60 },
        ),
      },
    );
    if (!response.ok)
      throw new Error(
        response.status === 400
          ? "Check your username and password."
          : "Service unavailable. Please try again.",
      );
    const data = await response.json();
    if (!data.id) throw new Error("Please try again.");
    if (register) return null;
    if (!data.accessToken) throw new Error("Sign-in failed. Please try again.");
    const user = { id: data.id, firstName: data.firstName };
    if (native)
      await SecureStore.setItemAsync(
        key,
        JSON.stringify({
          ...user,
          accessToken: data.accessToken,
          expires: Date.now() + 3600000,
        }),
      );
    return user;
  } finally {
    clearTimeout(timer);
  }
}
