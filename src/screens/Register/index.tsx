import { StyleSheet, Text, View, Pressable } from "react-native";
import React from "react";
import { useRouter } from "expo-router";

const RegisterScreen = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()}>
        <Text style={{ fontSize: 18 }}>⬅ Back</Text>
      </Pressable>

      <Text style={{ marginVertical: 20, fontSize: 20 }}>Register screen</Text>

      <Text
        style={{ fontSize: 18, color: "blue" }}
        onPress={() => router.replace("/(authRoutes)/LogIn")}
      >
        Go to SignIn
      </Text>
    </View>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
