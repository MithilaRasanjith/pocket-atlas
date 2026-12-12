import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Country, summary } from "../countries/model";
const favourites = createSlice({
  name: "favourites",
  initialState: [] as Country[],
  reducers: {
    toggle(state, { payload }: PayloadAction<Country>) {
      const index = state.findIndex((x) => x.alpha2Code === payload.alpha2Code);
      if (index < 0) state.unshift(summary(payload));
      else state.splice(index, 1);
    },
    load: (_state, { payload }: PayloadAction<Country[]>) => payload,
  },
});
export const { toggle, load } = favourites.actions;
export default favourites.reducer;
