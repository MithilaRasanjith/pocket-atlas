export type Country = {
  alpha2Code: string;
  name: string;
  region: string;
  capital?: string;
  flags?: { png: string };
};
export type Details = Country & {
  population?: number;
  subregion?: string;
  languages?: { name: string }[];
  currencies?: { name: string }[];
  timezones?: string[];
  area?: number;
};
const normalize = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
export function search(list: Country[], query: string, region: string) {
  const q = normalize(query);
  return list.filter(
    (item) =>
      (region === "All" || item.region === region) &&
      [item.name, item.capital ?? "", item.alpha2Code].some((value) =>
        normalize(value).includes(q),
      ),
  );
}
export function summary({
  alpha2Code,
  name,
  region,
  capital,
}: Country): Country {
  return {
    alpha2Code,
    name,
    region: region?.startsWith("Antarctic") ? "Polar" : region || "Other",
    capital,
    flags: {
      png: "https://flagcdn.com/w320/" + alpha2Code.toLowerCase() + ".png",
    },
  };
}
