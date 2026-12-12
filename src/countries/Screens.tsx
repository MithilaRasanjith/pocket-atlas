import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { useDispatch } from "react-redux";
import { useAtlas } from "../store";
import { toggle } from "../favourites/slice";
import { s, gap, useColors, IconButton, Message, IconName } from "../ui";
import { Country, search } from "./model";
import { useCountriesQuery, useDetailsQuery } from "./api";

function Flag({ item, large = false }: { item: Country; large?: boolean }) {
  const [failed, setFailed] = useState(false);
  const c = useColors();
  return (
    <View
      style={{
        width: large ? 164 : 66,
        height: large ? 106 : 46,
        borderRadius: 8,
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: c.soft,
      }}
    >
      {failed || !item.flags?.png ? (
        <Text style={[s.heading, { color: c.ink }]}>{item.alpha2Code}</Text>
      ) : (
        <Image
          source={{ uri: item.flags.png }}
          resizeMode={large ? "contain" : "cover"}
          onError={() => setFailed(true)}
          style={{ width: "100%", height: "100%" }}
        />
      )}
    </View>
  );
}
function Save({ item, full = false }: { item: Country; full?: boolean }) {
  const c = useColors();
  const dispatch = useDispatch();
  const saved = useAtlas((state) =>
    state.favourites.some((x) => x.alpha2Code === item.alpha2Code),
  );
  const label = saved ? "Remove from favourites" : "Add to favourites";
  const color = saved ? c.heart : full ? c.bg : c.muted;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label + " • " + item.name}
      accessibilityState={{ selected: saved }}
      onPress={() => dispatch(toggle(item))}
      style={({ pressed }) => [
        s.row,
        s.tap,
        {
          backgroundColor: full
            ? saved
              ? c.paper
              : c.accent
            : saved
              ? c.bg
              : "transparent",
          opacity: pressed ? 0.6 : 1,
        },
      ]}
    >
      <Feather
        name={saved ? "check-circle" : "heart"}
        color={color}
        size={22}
      />
      {full && <Text style={[s.label, { color }]}>{label}</Text>}
    </Pressable>
  );
}
const empty: Country[] = [];
export function Browse({
  saved = false,
  open,
}: {
  saved?: boolean;
  open: (id: string) => void;
}) {
  const c = useColors();
  const {
    data = empty,
    isLoading,
    isError,
    refetch,
  } = useCountriesQuery(undefined, { skip: saved });
  const favourites = useAtlas((state) => state.favourites);
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All");
  useEffect(() => {
    const timer = setTimeout(() => setQuery(input), 350);
    return () => clearTimeout(timer);
  }, [input]);
  const regions = useMemo(
    () => ["All", ...Array.from(new Set(data.map((x) => x.region))).sort()],
    [data],
  );
  const rows = useMemo(
    () => (saved ? favourites : search(data, query, region)),
    [saved, data, favourites, query, region],
  );
  function clear() {
    setInput("");
    setQuery("");
    setRegion("All");
  }
  return (
    <FlatList
      style={{ flex: 1 }}
      contentContainerStyle={[s.page, { gap: gap.m, flexGrow: 1 }]}
      keyboardShouldPersistTaps="handled"
      data={rows}
      keyExtractor={(item) => item.alpha2Code}
      ListHeaderComponent={
        <View style={{ gap: gap.m }}>
          <Text style={[s.title, { color: c.ink }]}>
            {saved ? "Favourites" : "Explore the world"}
          </Text>
          {!saved && (
            <>
              <View
                style={[
                  s.row,
                  s.field,
                  { backgroundColor: c.paper, borderColor: c.line },
                ]}
              >
                <Feather name="search" color={c.muted} size={20} />
                <TextInput
                  style={[s.body, { flex: 1, color: c.ink, minHeight: 50 }]}
                  value={input}
                  accessibilityLabel="Search countries"
                  placeholder="Country, capital or code"
                  placeholderTextColor={c.muted}
                  onChangeText={setInput}
                  autoCorrect={false}
                />
                {!!input && (
                  <IconButton
                    label="Clear search"
                    name="x"
                    onPress={() => {
                      setInput("");
                      setQuery("");
                    }}
                  />
                )}
              </View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={{ gap: gap.s }}
              >
                {regions.map((r) => (
                  <Pressable
                    key={r}
                    accessibilityRole="button"
                    accessibilityState={{ selected: region === r }}
                    onPress={() => setRegion(r)}
                    style={[
                      s.tap,
                      {
                        paddingHorizontal: 16,
                        borderRadius: 24,
                        backgroundColor: region === r ? c.accent : c.soft,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        s.label,
                        { color: region === r ? c.bg : c.accent },
                      ]}
                    >
                      {r}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>
            </>
          )}
          <Text style={[s.tiny, { color: c.muted }]}>
            {rows.length} {rows.length === 1 ? "destination" : "destinations"}
          </Text>
        </View>
      }
      ListEmptyComponent={
        saved ? (
          <Message
            title="Your list is empty"
            text="Tap the heart on a country to save it here."
          />
        ) : isLoading ? (
          <ActivityIndicator size="large" color={c.accent} />
        ) : isError ? (
          <Message
            title="Couldn’t load countries"
            text="Check your connection and try again."
            action={refetch}
          />
        ) : !data.length ? (
          <Message
            title="No countries available"
            text="The directory is empty."
            action={refetch}
          />
        ) : (
          <Message
            title="No matches"
            text="Try another country or region."
            action={clear}
            label="Clear filters"
          />
        )
      }
      renderItem={({ item }) => (
        <View
          style={[
            s.row,
            {
              borderRadius: 18,
              backgroundColor: c.paper,
              padding: gap.m,
              borderColor: c.line,
              borderWidth: 1,
            },
          ]}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={"Explore " + item.name}
            onPress={() => open(item.alpha2Code)}
            style={({ pressed }) => [
              s.row,
              {
                flex: 1,
                minHeight: 72,
                gap: gap.m,
                opacity: pressed ? 0.6 : 1,
              },
            ]}
          >
            <Flag item={item} />
            <View style={{ flex: 1, gap: gap.xs }}>
              <Text style={[s.tiny, { color: c.accent }]}>{item.region}</Text>
              <Text style={[s.heading, { color: c.ink }]}>{item.name}</Text>
              <Text style={[s.label, { color: c.muted }]}>
                {item.capital || "No capital listed"}
              </Text>
            </View>
          </Pressable>
          <Save item={item} />
        </View>
      )}
    />
  );
}

export function CountryDetails({ id }: { id: string }) {
  const c = useColors();
  const { data: item, isLoading, refetch } = useDetailsQuery(id);
  if (isLoading) return <ActivityIndicator style={s.center} color={c.accent} />;
  if (!item?.name)
    return (
      <Message
        title="Details unavailable"
        text="Check your connection and try again."
        action={refetch}
      />
    );
  const facts: [IconName, string, string | undefined][] = [
    ["map-pin", "Capital", item.capital],
    ["globe", "Region", item.subregion || item.region],
    ["users", "Population", item.population?.toLocaleString()],
    [
      "message-circle",
      "Languages",
      item.languages?.map((l) => l.name).join(", "),
    ],
    ["credit-card", "Currency", item.currencies?.map((l) => l.name).join(", ")],
    [
      "map",
      "Area",
      item.area ? item.area.toLocaleString() + " km²" : undefined,
    ],
    ["clock", "Time zones", item.timezones?.join(", ")],
  ];
  return (
    <ScrollView contentContainerStyle={s.page}>
      <View
        style={[s.panel, { alignItems: "center", backgroundColor: c.brand }]}
      >
        <Flag item={item} large />
        <Text style={[s.tiny, { color: c.gold }]}>
          {item.region} · {id}
        </Text>
        <Text style={[s.title, { color: c.white, textAlign: "center" }]}>
          {item.name}
        </Text>
      </View>
      <Save item={item} full />
      <View style={[s.panel, { backgroundColor: c.paper }]}>
        {facts.map(([icon, label, value]) => (
          <View key={label} style={[s.row, { minHeight: 38 }]}>
            <Feather name={icon} color={c.accent} size={18} />
            <Text style={[s.label, { color: c.muted, flex: 1 }]}>{label}</Text>
            <Text
              style={[s.body, { flex: 1.5, textAlign: "right", color: c.ink }]}
            >
              {value || "Unavailable"}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
