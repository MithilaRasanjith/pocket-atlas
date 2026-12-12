import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { Button, IconButton, gap, s, useColors } from "../ui";
import { validate, Fields } from "./validation";
import { authenticate, User } from "./session";
const empty = { firstName: "", email: "", username: "", password: "" };
const labels = {
  firstName: "First name",
  email: "Email",
  username: "Username",
  password: "Password",
};
export function AuthScreen({ onLogin }: { onLogin: (user: User) => void }) {
  const c = useColors();
  const [register, setRegister] = useState(false);
  const [fields, setFields] = useState(empty);
  const [visible, show] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState(false);
  function switchMode(success = false) {
    setRegister(!register);
    setFields(empty);
    show(false);
    setError("");
    setCreated(success);
  }
  async function submit() {
    const message = validate(fields, register);
    if (message) {
      setError(message);
      return;
    }
    setBusy(true);
    setError("");
    try {
      const user = await authenticate(fields, register);
      if (user) onLogin(user);
      else switchMode(true);
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Unable to connect. Try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1 }}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          s.page,
          { maxWidth: 510, flexGrow: 1, justifyContent: "center" },
        ]}
      >
        <View
          style={[
            s.panel,
            { backgroundColor: c.brand, padding: gap.xl, overflow: "hidden" },
          ]}
        >
          <View
            style={{
              position: "absolute",
              right: -48,
              top: -28,
              opacity: 0.15,
            }}
          >
            <Feather name="globe" size={214} color={c.white} />
          </View>
          <Feather name="compass" size={38} color={c.gold} />
          <Text style={[s.title, { color: c.white }]}>Pocket Atlas</Text>
          <Text style={[s.body, { color: c.white }]}>
            Explore countries. Save your next trip.
          </Text>
        </View>
        <Text style={[s.heading, { color: c.ink }]}>
          {register ? "Create an account" : "Sign in to explore"}
        </Text>
        {created && (
          <Text style={[s.body, { color: c.accent }]}>
            Demo registration complete. Use the sample account below to sign in.
          </Text>
        )}
        {(Object.keys(labels) as (keyof Fields)[])
          .filter((k) => register || k === "username" || k === "password")
          .map((k) => (
            <View key={k} style={{ gap: gap.s }}>
              <Text style={[s.label, { color: c.ink }]}>{labels[k]}</Text>
              <View
                style={[
                  s.row,
                  s.field,
                  { borderColor: c.line, backgroundColor: c.paper },
                ]}
              >
                <TextInput
                  accessibilityLabel={labels[k]}
                  editable={!busy}
                  autoCapitalize="none"
                  autoCorrect={false}
                  keyboardType={k === "email" ? "email-address" : "default"}
                  secureTextEntry={k === "password" && !visible}
                  value={fields[k]}
                  onChangeText={(value) =>
                    setFields((prev) => ({ ...prev, [k]: value }))
                  }
                  style={[s.body, { color: c.ink, flex: 1, minHeight: 50 }]}
                />
                {k === "password" && (
                  <IconButton
                    label={visible ? "Hide password" : "Show password"}
                    name={visible ? "eye-off" : "eye"}
                    onPress={() => show(!visible)}
                  />
                )}
              </View>
            </View>
          ))}
        {!!error && (
          <Text accessibilityRole="alert" style={[s.body, { color: c.heart }]}>
            {error}
          </Text>
        )}
        <View style={{ gap: gap.xs }}>
          <Button
            disabled={busy}
            onPress={submit}
            title={busy ? "Please wait…" : register ? "Register" : "Sign in"}
          />
          <Button
            plain
            disabled={busy}
            onPress={() => switchMode()}
            title={register ? "Back to sign in" : "Create an account"}
          />
        </View>
        <Text style={[s.body, { textAlign: "center", color: c.muted }]}>
          {register
            ? "DummyJSON simulates registration. Use sample details only."
            : "Demo login  ·  emilys  /  emilyspass"}
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
