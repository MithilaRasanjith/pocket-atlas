import AsyncStorage from "@react-native-async-storage/async-storage";

import { toggle } from "./slice";
import { createListenerMiddleware } from "@reduxjs/toolkit";
import type { Country } from "../countries/model";

let key = "";
let writes = Promise.resolve();
export async function readFavourites(id: number) {
  await writes;
  const nextKey = "atlas.favourites." + id;
  const raw = await AsyncStorage.getItem(nextKey);
  const rows: Country[] = raw ? JSON.parse(raw) : [];
  if (!Array.isArray(rows)) throw new Error("Unreadable favourites");
  key = nextKey;
  return rows;
}
export const listener = createListenerMiddleware();
listener.startListening({
  actionCreator: toggle,
  effect: (_, api) => {
    const target = key;
    const json = JSON.stringify(
      (api.getState() as { favourites: Country[] }).favourites,
    );
    writes = writes
      .then(() => AsyncStorage.setItem(target, json))
      .catch(() => alert("Unable to save favourites on this device."));
  },
});
