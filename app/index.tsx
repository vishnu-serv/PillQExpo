import CustomImage from "@components/customImage";
import BaseColor from "@config/theme";
import { imagePaths } from "@constants/imagePath";
import { RootState } from "@redux/store";
import { horizontalScale } from "@styles/index";
import { Redirect } from "expo-router";
import React from "react";
import { useEffect, useState } from "react";
import { Platform, StatusBar, StyleSheet, View } from "react-native";
import { useSelector } from "react-redux";
export default function Index() {
  const accessToken = useSelector((state: RootState) => state.auth.accessToken);
  console.log("🚀 ~ Index ~ accessToken:", accessToken);

  const [showSplash, setShowSplash] = useState(true);
  const path = accessToken
    ? "/(appRoutes)/(tabs)/Home"
    : "/(authRoutes)/Welcome";

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 1650);

    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    // Render Splash first
    return (
      <View style={styles.container}>
        <StatusBar
          backgroundColor={BaseColor.primary}
          barStyle="light-content"
        />
        <CustomImage
          source={imagePaths?.splashImage}
          ContainerStyle={styles.gif}
          loadingIndicator={false}
        />
      </View>
    );
  }

  // After splash → redirect based on accessToken
  return (
    <Redirect
      href={accessToken ? "/(appRoutes)/(tabs)/Home" : "/(authRoutes)/Welcome"}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: BaseColor.primary,
  },
  gif: {
    width: horizontalScale(300),
    height: undefined,
    aspectRatio: 1,
  },
});
