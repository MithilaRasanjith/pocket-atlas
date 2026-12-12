import { listener } from "./favourites/persistence";
import { configureStore } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import { countriesApi } from "./countries/api";
import favourites from "./favourites/slice";
export const store = configureStore({
  reducer: { favourites, [countriesApi.reducerPath]: countriesApi.reducer },
  middleware: (defaults) =>
    defaults().prepend(listener.middleware).concat(countriesApi.middleware),
});
export const useAtlas =
  useSelector.withTypes<ReturnType<typeof store.getState>>();
