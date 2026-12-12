import { createContext, useContext, ComponentProps } from "react";
import { Text, Pressable, StyleSheet, View } from "react-native";
import Feather from "@expo/vector-icons/Feather";
export const light = {
  bg: "#F5F6F0",
  paper: "#FFFFFF",
  ink: "#102E30",
  muted: "#536C69",
  line: "#DBE4DD",
  accent: "#006A59",
  soft: "#DBF1E6",
  heart: "#BD3553",
  white: "#FFFFFF",
  brand: "#073F3C",
  gold: "#FFCF76",
};
export const dark = {
  ...light,
  bg: "#0D2123",
  paper: "#183235",
  ink: "#F5FAF5",
  muted: "#AEC5C0",
  line: "#345052",
  accent: "#83E1C3",
  soft: "#254C45",
  heart: "#FF92A7",
};
export const Theme = createContext(light);
export const useColors = () => useContext(Theme);
export const gap = { xs: 4, s: 8, m: 12, l: 20, xl: 32 };
export const s = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: gap.s },
  page: {
    padding: gap.l,
    gap: gap.l,
    width: "100%",
    maxWidth: 800,
    alignSelf: "center",
  },
  title: { fontWeight: "800", fontSize: 32, letterSpacing: -1 },
  heading: { fontSize: 19, fontWeight: "700" },
  body: { fontSize: 16, lineHeight: 23 },
  label: { fontSize: 13, fontWeight: "700", letterSpacing: 0.4 },
  tiny: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.6,
    textTransform: "uppercase",
  },
  panel: { borderRadius: 20, padding: gap.l, gap: gap.m },
  field: {
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: gap.m,
    minHeight: 54,
  },
  tap: {
    minHeight: 48,
    minWidth: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: gap.l,
    gap: gap.m,
  },
});
export type IconName = ComponentProps<typeof Feather>["name"];
export function IconButton({
  name,
  label,
  onPress,
  color,
}: {
  name: IconName;
  label: string;
  onPress: () => void;
  color?: string;
}) {
  const c = useColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        s.tap,
        { backgroundColor: pressed ? c.soft : "transparent" },
      ]}
    >
      <Feather name={name} size={22} color={color ?? c.ink} />
    </Pressable>
  );
}
export function Button({
  title,
  onPress,
  disabled = false,
  plain = false,
}: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  plain?: boolean;
}) {
  const c = useColors();
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        s.tap,
        {
          paddingHorizontal: gap.l,
          backgroundColor: plain ? "transparent" : c.accent,
          opacity: pressed || disabled ? 0.7 : 1,
        },
      ]}
    >
      <Text
        style={[s.body, { fontWeight: "700", color: plain ? c.accent : c.bg }]}
      >
        {title}
      </Text>
    </Pressable>
  );
}
export function Message({
  title,
  text,
  action,
  label = "Retry",
}: {
  title: string;
  text: string;
  action?: () => void;
  label?: string;
}) {
  const c = useColors();
  return (
    <View style={s.center}>
      <Feather name="compass" size={36} color={c.accent} />
      <Text style={[s.heading, { color: c.ink }]}>{title}</Text>
      <Text style={[s.body, { color: c.muted, textAlign: "center" }]}>
        {text}
      </Text>
      {action && <Button title={label} onPress={action} />}
    </View>
  );
}
