// app/otp-demo.tsx  (if using expo-router)
import React, { useState } from "react";
import { View, Text, Alert, StyleSheet } from "react-native";
import { OtpInput } from "react-native-otp-entry";
import { Button } from "react-native";

export default function OTPInputComponent() {
  const [otp, setOtp] = useState("");

  const handleSubmit = () => {
    if (otp.length === 6) {
      Alert.alert("OTP Submitted", `Your OTP is: ${otp}`);
    } else {
      Alert.alert("Invalid", "Please enter 6 digits OTP");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter OTP</Text>

      <OtpInput
        type="numeric"
        numberOfDigits={6}
        onTextChange={(text) => setOtp(text)}
        textInputProps={{
          keyboardType: "number-pad",
        }}
        onFilled={(text) => {
          setOtp(text);
          setTimeout(() => {
            Alert.alert("Auto Submitted", `OTP Entered: ${text}`);
          }, 100);
        }}
        theme={{
          containerStyle: styles.otpContainer,
          pinCodeContainerStyle: styles.pinBox,
          pinCodeTextStyle: styles.pinText,
        }}
      />

      <Button title="Submit OTP" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 20,
  },
  otpContainer: {
    marginBottom: 30,
  },
  pinBox: {
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 8,
  },
  pinText: {
    fontSize: 20,
    fontWeight: "500",
    color: "#000",
  },
});
