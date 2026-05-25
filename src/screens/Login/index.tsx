import { StyleSheet, Text, View, Pressable } from "react-native";
import React from "react";
import { useRouter, Link } from "expo-router";
import { moderateScale } from "@styles/index";

const LoginScreen = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Back button */}
      <Pressable onPress={() => router.back()}>
        <Text style={{ fontSize: 18 }}>⬅ Back</Text>
      </Pressable>

      <Text style={{ marginVertical: 20, fontSize: 20 }}>Login screen</Text>

      {/* Navigate to SignUp */}
      <Text
        style={{ fontSize: 18, color: "blue" }}
        onPress={() => router.replace("/(authRoutes)/Register")}
      >
        Go to SignUp
      </Text>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
