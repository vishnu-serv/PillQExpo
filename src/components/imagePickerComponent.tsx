import React, { useState } from "react";
import { View, Text, StyleSheet, Button, Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Image } from "expo-image";

const ImagePickerComponent = () => {
  const [image, setImage] = useState<string | null>(null);

  // 📁 pick from gallery
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images", "videos"], // ✅ new API
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // 📷 take photo from camera
  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission required",
        "Camera access is needed to take photos."
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ["images", "videos"], // ✅ new API
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };
  return (
    <View>
      <Button title="📁 Pick from Gallery" onPress={pickImage} />
      <View style={{ height: 12 }} />
      <Button title="📷 Take a Photo" onPress={takePhoto} />

      {image && <Image source={{ uri: image }} style={styles.image} />}
    </View>
  );
};

export default ImagePickerComponent;

const styles = StyleSheet.create({
  image: {
    marginTop: 20,
    width: 200,
    height: 200,
    borderRadius: 10,
  },
});
