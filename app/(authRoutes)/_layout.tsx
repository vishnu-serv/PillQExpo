import { navigationStrings } from "@src/constants/navigationStrings";
import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack>
      <Stack.Screen
        name={navigationStrings?.WELCOME}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings?.LOGIN}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings?.REGISTER}
        options={{ headerShown: false }}
      />
    </Stack>
  );
}
