import { useEffect, useState } from "react";
import { ActivityIndicator, StatusBar, Text, View } from "react-native";
import { Provider } from "react-redux";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
} from "@react-navigation/native";
import {
  createNativeStackNavigator,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Feather from "@expo/vector-icons/Feather";
import { load } from "./src/favourites/slice";
import { store } from "./src/store";
import { AuthScreen } from "./src/auth/AuthScreen";
import { restore, logout, User } from "./src/auth/session";
import { Browse, CountryDetails } from "./src/countries/Screens";
import { readFavourites } from "./src/favourites/persistence";
import { Theme, light, dark, s, gap, IconButton, Message } from "./src/ui";

type Routes = { Auth: undefined; Explore: undefined; Details: { id: string } };
type Tabs = { Home: undefined; Favourites: undefined };
const Stack = createNativeStackNavigator<Routes>();
const Tab = createBottomTabNavigator<Tabs>();

function Main({
  navigation,
  user,
  toggleMode,
  signOut,
  night,
}: NativeStackScreenProps<Routes, "Explore"> & {
  user: User;
  toggleMode: () => void;
  signOut: () => void;
  night: boolean;
}) {
  const c = night ? dark : light;
  const open = (id: string) => navigation.navigate("Details", { id });
  return (
    <>
      <View
        style={[
          s.row,
          {
            paddingHorizontal: gap.l,
            paddingVertical: gap.s,
            backgroundColor: c.brand,
          },
        ]}
      >
        <Feather name="compass" size={26} color={c.gold} />
        <Text
          numberOfLines={1}
          style={[s.body, { flex: 1, color: c.white, fontWeight: "700" }]}
        >
          Hi, {user.firstName}
        </Text>
        <IconButton
          label="Toggle dark mode"
          name={night ? "sun" : "moon"}
          onPress={toggleMode}
          color={c.white}
        />
        <IconButton
          label="Sign out"
          name="log-out"
          onPress={signOut}
          color={c.white}
        />
      </View>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: { height: 64, paddingBottom: gap.s, paddingTop: gap.xs },
          tabBarLabelStyle: s.label,
          tabBarActiveTintColor: c.accent,
          tabBarInactiveTintColor: c.muted,
          tabBarIcon: ({ color }) => (
            <Feather
              name={route.name === "Home" ? "home" : "heart"}
              size={21}
              color={color}
            />
          ),
        })}
      >
        <Tab.Screen name="Home">{() => <Browse open={open} />}</Tab.Screen>
        <Tab.Screen name="Favourites">
          {() => <Browse saved open={open} />}
        </Tab.Screen>
      </Tab.Navigator>
    </>
  );
}

function Atlas() {
  const [user, setUser] = useState<User | null>(null);
  const [night, setNight] = useState(false);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const c = night ? dark : light;
  const [request, setRequest] = useState<{ account?: User }>({});
  useEffect(() => {
    let active = true;
    async function readAccount() {
      const theme = await AsyncStorage.getItem("atlas.dark");
      const current = request.account ?? (await restore());
      const rows = current ? await readFavourites(current.id) : [];
      return { theme, current, rows };
    }
    readAccount()
      .then(({ theme, current, rows }) => {
        if (!active) return;
        store.dispatch(load(rows));
        setNight(theme === "true");
        setUser(current);
      })
      .catch(() => {
        if (active) setFailed(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [request]);
  function enter(account?: User) {
    setLoading(true);
    setFailed(false);
    setRequest({ account });
  }
  async function signOut() {
    try {
      await logout();
      store.dispatch(load([]));
      setUser(null);
    } catch {
      alert("Could not clear your session. Please try again.");
    }
  }
  function toggleMode() {
    setNight(!night);
    AsyncStorage.setItem("atlas.dark", String(!night)).catch(() =>
      alert("Theme could not be saved."),
    );
  }
  const base = night ? DarkTheme : DefaultTheme;
  return (
    <Theme.Provider value={c}>
      <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }}>
        <StatusBar barStyle={night ? "light-content" : "dark-content"} />
        {loading ? (
          <ActivityIndicator style={s.center} color={c.accent} />
        ) : failed ? (
          <Message
            title="Storage unavailable"
            text="Could not open your saved data."
            action={() => enter()}
          />
        ) : (
          <NavigationContainer
            theme={{
              ...base,
              colors: {
                ...base.colors,
                background: c.bg,
                card: c.paper,
                text: c.ink,
                primary: c.accent,
                border: c.line,
              },
            }}
          >
            <Stack.Navigator screenOptions={{ headerShown: false }}>
              {user ? (
                <>
                  <Stack.Screen name="Explore">
                    {(props) => (
                      <Main
                        {...props}
                        user={user}
                        night={night}
                        toggleMode={toggleMode}
                        signOut={signOut}
                      />
                    )}
                  </Stack.Screen>
                  <Stack.Screen
                    name="Details"
                    options={({ navigation }) => ({
                      headerShown: true,
                      title: "Country guide",
                      headerBackVisible: false,
                      headerLeft: () => (
                        <IconButton
                          label="Go back"
                          name="arrow-left"
                          onPress={() => navigation.goBack()}
                        />
                      ),
                    })}
                  >
                    {({ route }) => <CountryDetails id={route.params.id} />}
                  </Stack.Screen>
                </>
              ) : (
                <Stack.Screen name="Auth">
                  {() => <AuthScreen onLogin={enter} />}
                </Stack.Screen>
              )}
            </Stack.Navigator>
          </NavigationContainer>
        )}
      </SafeAreaView>
    </Theme.Provider>
  );
}
export default function App() {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <Atlas />
      </Provider>
    </SafeAreaProvider>
  );
}
