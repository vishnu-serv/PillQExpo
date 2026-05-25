import { customFontsToLoad } from "@config/fonts";
import { navigationStrings } from "@constants/navigationStrings";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import React from "react";
import { Provider } from "react-redux";
import store, { persistor } from "@redux/store";
import { PersistGate } from "redux-persist/integration/react";

export default function RootLayout() {
  const [fontsLoaded] = useFonts(customFontsToLoad);

  if (!fontsLoaded) {
    return null; // Or a splash/loading component
  }
  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name={navigationStrings.APP_ROUTES} />
            <Stack.Screen name={navigationStrings.AUTH_ROUTES} />
          </Stack>
        </PersistGate>
      </Provider>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "red" },
});
