import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { Country, Details, summary } from "./model";
export const countriesApi = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: "https://countries.dev/",
    timeout: 20000,
  }),
  endpoints: (build) => ({
    countries: build.query<Country[], void>({
      query: () => "countries",
      transformResponse: (rows: Country[]) =>
        rows.map(summary).sort((a, b) => a.name.localeCompare(b.name)),
    }),
    details: build.query<Details, string>({
      transformResponse: (item: Details) => ({ ...item, ...summary(item) }),
      query: (id) => "alpha/" + encodeURIComponent(id),
    }),
  }),
});
export const { useCountriesQuery, useDetailsQuery } = countriesApi;
